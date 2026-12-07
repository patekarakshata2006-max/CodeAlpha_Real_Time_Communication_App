
document.addEventListener("DOMContentLoaded", async () => {

    const meetingId = new URLSearchParams(window.location.search).get("room");

    const videoGrid = document.getElementById("videoGrid");
    const meetingIdElement = document.getElementById("meetingId");
    const localNameLabel = document.getElementById("localParticipantName");

    if (!meetingId) {
        alert("No meeting ID found.");
        return;
    }

    const participantName = prompt(
        "Enter your name to join:",
        localStorage.getItem("connectlyDisplayName") || ""
    );

    if (!participantName || !participantName.trim()) {
        alert("Please enter your name.");
        return;
    }

    let myName = participantName.trim();

    localStorage.setItem("connectlyDisplayName", myName);
    localNameLabel.textContent = myName;
    meetingIdElement.textContent = `Room ID: ${meetingId}`;

    const localStream = await window.localMediaReady;

    if (!localStream) {
        alert("Camera or microphone is unavailable.");
        return;
    }

    const socket = io("http://127.0.0.1:5000");
    window.meetingSocket = socket;
window.getMeetingDisplayName = () => myName;
window.dispatchEvent(new Event("connectly-socket-ready"));

    const peers = {};
    const participantNames = {};
    const remoteTiles = {};
    const pendingCandidates = {};

    const configuration = {
        iceServers: [
            { urls: "stun:stun.l.google.com:19302" }
        ]
    };

    // Create a video tile for each remote participant
    function createParticipantTile(sid, name) {

        if (remoteTiles[sid]) {
            participantNames[sid] = name;
            remoteTiles[sid].label.textContent = name;
            return remoteTiles[sid];
        }

        participantNames[sid] = name;

        const tile = document.createElement("div");
        tile.className = "video-tile remote-tile";
        tile.id = `participant-${sid}`;

        const video = document.createElement("video");
        video.autoplay = true;
        video.playsInline = true;

        const placeholder = document.createElement("div");
        placeholder.className = "video-placeholder";

        const avatar = document.createElement("span");
        avatar.textContent = "👤";

        const message = document.createElement("p");
        message.textContent = `${name} is connecting...`;

        placeholder.appendChild(avatar);
        placeholder.appendChild(message);

        const label = document.createElement("span");
        label.className = "participant-name";
        label.textContent = name;

        tile.appendChild(video);
        tile.appendChild(placeholder);
        tile.appendChild(label);

        videoGrid.appendChild(tile);

        remoteTiles[sid] = {
            tile,
            video,
            placeholder,
            label
        };

        return remoteTiles[sid];
    }

    // Create individual peer connection
    function createPeerConnection(targetId) {

        if (peers[targetId]) {
            return peers[targetId];
        }

        const peer = new RTCPeerConnection(configuration);

        peers[targetId] = peer;
        pendingCandidates[targetId] = [];

        localStream.getTracks().forEach(track => {
            peer.addTrack(track, localStream);
        });

        peer.ontrack = event => {

            const participant = remoteTiles[targetId];

            if (!participant) return;

            participant.video.srcObject = event.streams[0];
            participant.placeholder.style.display = "none";

            participant.video.play().catch(error => {
                console.log("Video playback:", error);
            });
        };

        peer.onicecandidate = event => {

            if (event.candidate) {
                socket.emit("ice-candidate", {
                    target: targetId,
                    candidate: event.candidate
                });
            }
        };

        peer.onconnectionstatechange = () => {
            console.log(
                `Connection with ${participantNames[targetId]}:`,
                peer.connectionState
            );
        };

        return peer;
    }

    // Process candidates received before remote description
    async function addPendingCandidates(targetId, peer) {

        const candidates = pendingCandidates[targetId] || [];

        for (const candidate of candidates) {
            try {
                await peer.addIceCandidate(candidate);
            } catch (error) {
                console.error("ICE candidate error:", error);
            }
        }

        pendingCandidates[targetId] = [];
    }

    // Join meeting
    socket.on("connect", () => {

        socket.emit("join-room", {
            room: meetingId,
            name: myName
        });

        console.log("Connected to meeting:", meetingId);
    });

    // Existing participants
    socket.on("existing-users", async data => {

        for (const user of data.users) {

            createParticipantTile(user.sid, user.name);

            try {

                const peer = createPeerConnection(user.sid);

                const offer = await peer.createOffer();

                await peer.setLocalDescription(offer);

                socket.emit("offer", {
                    target: user.sid,
                    offer
                });

            } catch (error) {
                console.error("Offer error:", error);
            }
        }
    });

    // New participant joined
    socket.on("user-joined", data => {

        createParticipantTile(data.sid, data.name);

        console.log(`${data.name} joined the meeting.`);
    });

    // Receive offer
    socket.on("offer", async data => {

        try {

            createParticipantTile(
                data.from,
                participantNames[data.from] || "Participant"
            );

            const peer = createPeerConnection(data.from);

            await peer.setRemoteDescription(data.offer);

            await addPendingCandidates(data.from, peer);

            const answer = await peer.createAnswer();

            await peer.setLocalDescription(answer);

            socket.emit("answer", {
                target: data.from,
                answer
            });

        } catch (error) {
            console.error("Offer handling error:", error);
        }
    });

    // Receive answer
    socket.on("answer", async data => {

        try {

            const peer = peers[data.from];

            if (peer) {
                await peer.setRemoteDescription(data.answer);
                await addPendingCandidates(data.from, peer);
            }

        } catch (error) {
            console.error("Answer error:", error);
        }
    });

    // Receive ICE candidates
    socket.on("ice-candidate", async data => {

        try {

            const peer = peers[data.from];

            if (peer && peer.remoteDescription) {
                await peer.addIceCandidate(data.candidate);
            } else {
                pendingCandidates[data.from] =
                    pendingCandidates[data.from] || [];

                pendingCandidates[data.from].push(data.candidate);
            }

        } catch (error) {
            console.error("ICE candidate error:", error);
        }
    });

    // Participant renamed
    socket.on("user-renamed", data => {

        participantNames[data.sid] = data.name;

        if (data.sid === socket.id) {
            myName = data.name;
            localNameLabel.textContent = myName;
        } else if (remoteTiles[data.sid]) {
            remoteTiles[data.sid].label.textContent = data.name;
        }
    });

    // Participant left
    socket.on("user-left", data => {

        if (peers[data.sid]) {
            peers[data.sid].close();
            delete peers[data.sid];
        }

        if (remoteTiles[data.sid]) {
            remoteTiles[data.sid].tile.remove();
            delete remoteTiles[data.sid];
        }

        delete participantNames[data.sid];
        delete pendingCandidates[data.sid];

        console.log(`${data.name} left the meeting.`);
    });

    // Rename button
    document.getElementById("renameButton").addEventListener("click", () => {

        const newName = prompt("Enter your new name:", myName);

        if (!newName || !newName.trim()) return;

        myName = newName.trim();

        localStorage.setItem("connectlyDisplayName", myName);
        localNameLabel.textContent = myName;

        socket.emit("rename-user", {
            name: myName
        });
    });

    // Existing controls
    document.getElementById("micButton").addEventListener("click", () => {
        window.toggleMicrophone();
    });

    document.getElementById("cameraButton").addEventListener("click", () => {
        window.toggleCamera();
    });

    document.getElementById("screenButton").addEventListener("click", () => {
        window.startScreenShare();
    });

    // Leave meeting
    document.getElementById("leaveButton").addEventListener("click", () => {

        Object.values(peers).forEach(peer => peer.close());

        socket.disconnect();

        window.stopMeeting();

        window.location.href = "dashboard.html";
    });

});
