
function initializeConnectlyWhiteboard() {
    const socket = window.meetingSocket;
    const canvas = document.getElementById("whiteboardCanvas");
    const clearButton = document.getElementById("clearWhiteboard");

    if (!socket || !canvas || !clearButton) {
        console.error("Whiteboard setup incomplete.");
        return;
    }

    const ctx = canvas.getContext("2d");

    ctx.strokeStyle = "#202020";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    let drawing = false;
    let lastPoint = null;

    function getPoint(event) {
        const rect = canvas.getBoundingClientRect();

        return {
            x: (event.clientX - rect.left) / rect.width,
            y: (event.clientY - rect.top) / rect.height
        };
    }

    function drawLine(data) {
        ctx.beginPath();
        ctx.moveTo(
            data.x0 * canvas.width,
            data.y0 * canvas.height
        );
        ctx.lineTo(
            data.x1 * canvas.width,
            data.y1 * canvas.height
        );

        ctx.strokeStyle = data.color || "#202020";
        ctx.lineWidth = data.width || 3;
        ctx.stroke();
    }

    canvas.addEventListener("pointerdown", event => {
        drawing = true;
        lastPoint = getPoint(event);
        canvas.setPointerCapture(event.pointerId);
    });

    canvas.addEventListener("pointermove", event => {
        if (!drawing || !lastPoint) return;

        const currentPoint = getPoint(event);

        const data = {
            x0: lastPoint.x,
            y0: lastPoint.y,
            x1: currentPoint.x,
            y1: currentPoint.y,
            color: "#202020",
            width: 3
        };

        drawLine(data);
        socket.emit("whiteboard-draw", data);

        lastPoint = currentPoint;
    });

    function stopDrawing() {
        drawing = false;
        lastPoint = null;
    }

    canvas.addEventListener("pointerup", stopDrawing);
    canvas.addEventListener("pointercancel", stopDrawing);
    canvas.addEventListener("lostpointercapture", stopDrawing);

    socket.on("whiteboard-draw", data => {
        drawLine(data);
    });

    clearButton.addEventListener("click", () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        socket.emit("whiteboard-clear");
    });

    socket.on("whiteboard-clear", () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    console.log("Connectly collaborative whiteboard initialized.");
}

document.addEventListener("DOMContentLoaded", () => {
    if (window.meetingSocket) {
        initializeConnectlyWhiteboard();
    } else {
        window.addEventListener(
            "connectly-socket-ready",
            initializeConnectlyWhiteboard,
            { once: true }
        );
    }
});
