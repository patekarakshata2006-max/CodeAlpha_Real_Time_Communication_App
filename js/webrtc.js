
let localStream = null;
let microphoneEnabled = true;
let cameraEnabled = true;

async function startLocalMedia() {
    try {
        localStream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
        });

        const video = document.getElementById("localVideo");
        const placeholder = document.getElementById("localPlaceholder");

        video.srcObject = localStream;
        placeholder.style.display = "none";

        return localStream;

    } catch (error) {
        console.error("Media access error:", error);
        alert("Camera or microphone access failed: " + error.name);
        return null;
    }
}

window.localMediaReady = new Promise(resolve => {
    document.addEventListener("DOMContentLoaded", async () => {
        resolve(await startLocalMedia());
    }, { once: true });
});

window.toggleMicrophone = function () {
    if (!localStream) return;

    microphoneEnabled = !microphoneEnabled;

    localStream.getAudioTracks().forEach(track => {
        track.enabled = microphoneEnabled;
    });

    document.getElementById("micButton").textContent =
        microphoneEnabled ? "🎙️ Mic" : "🔇 Mic Off";
};

window.toggleCamera = function () {
    if (!localStream) return;

    cameraEnabled = !cameraEnabled;

    localStream.getVideoTracks().forEach(track => {
        track.enabled = cameraEnabled;
    });

    document.getElementById("cameraButton").textContent =
        cameraEnabled ? "📹 Camera" : "📷 Camera Off";
};

window.stopMeeting = function () {
    if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
        localStream = null;
    }
};
