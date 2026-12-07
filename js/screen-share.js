
let screenStream = null;

window.startScreenShare = async function () {
    try {
        if (screenStream) {
            screenStream.getTracks().forEach(track => track.stop());
            screenStream = null;
            document.getElementById("screenButton").textContent = "🖥️ Share Screen";
            return;
        }

        screenStream = await navigator.mediaDevices.getDisplayMedia({
            video: true,
            audio: false
        });

        const localVideo = document.getElementById("localVideo");
        localVideo.srcObject = screenStream;

        document.getElementById("localPlaceholder").style.display = "none";
        document.getElementById("screenButton").textContent = "⏹ Stop Sharing";

        screenStream.getVideoTracks()[0].addEventListener("ended", () => {
            screenStream = null;
            document.getElementById("screenButton").textContent = "🖥️ Share Screen";
        });

    } catch (error) {
        console.error("Screen sharing failed:", error);
        alert("Screen sharing was cancelled or unavailable.");
    }
};
