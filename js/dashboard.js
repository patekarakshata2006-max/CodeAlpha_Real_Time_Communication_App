
document.addEventListener("DOMContentLoaded", () => {

    const createButton = document.getElementById("createMeetingBtn");
    const joinButton = document.getElementById("joinMeetingBtn");

    if (createButton) {
        createButton.addEventListener("click", () => {
            const meetingId = Math.random().toString(36).substring(2, 10);

            window.location.href = `meeting.html?room=${meetingId}`;
        });
    }

    if (joinButton) {
        joinButton.addEventListener("click", () => {
            const meetingId = prompt("Enter your meeting ID:");

            if (meetingId && meetingId.trim()) {
                window.location.href =
                    `meeting.html?room=${encodeURIComponent(meetingId.trim())}`;
            }
        });
    }

});
