
function initializeConnectlyChat() {
    const socket = window.meetingSocket;

    const messages = document.getElementById("chatMessages");
    const input = document.getElementById("chatInput");
    const sendButton = document.getElementById("sendChatButton");

    if (!socket || !messages || !input || !sendButton) {
        console.error("Chat setup incomplete.");
        return;
    }

    function displayMessage(data) {
        const messageBox = document.createElement("div");
        messageBox.className = "chat-message";

        const sender = document.createElement("strong");
        sender.textContent = (data.name || "Guest") + ": ";

        const content = document.createElement("span");
        content.textContent = data.message || "";

        messageBox.append(sender, content);
        messages.appendChild(messageBox);
        messages.scrollTop = messages.scrollHeight;
    }

    function sendMessage() {
        const message = input.value.trim();

        if (!message) return;

        socket.emit("chat-message", { message });
        input.value = "";
        input.focus();
    }

    sendButton.addEventListener("click", sendMessage);

    input.addEventListener("keydown", event => {
        if (event.key === "Enter") sendMessage();
    });

    socket.on("chat-message", displayMessage);

    console.log("Connectly live chat initialized.");
}

document.addEventListener("DOMContentLoaded", () => {
    if (window.meetingSocket) {
        initializeConnectlyChat();
    } else {
        window.addEventListener(
            "connectly-socket-ready",
            initializeConnectlyChat,
            { once: true }
        );
    }
});
