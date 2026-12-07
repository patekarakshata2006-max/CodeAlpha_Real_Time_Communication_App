# Connectly – Real-Time Communication App
#codealpha

A Python-based Real-Time Communication App developed as part of the CodeAlpha Web Development Internship. The application allows users to create and join meeting rooms, communicate through audio and video calls, exchange live messages, and collaborate using a shared whiteboard.

The platform provides a centralized real-time communication experience with multi-participant meetings, camera and microphone controls, screen sharing, live chat, and collaborative drawing features.

## GitHub Repository

CodeAlpha_Real_Time_Communication_App

## Features

### 1. Meeting Management
- Create meeting rooms
- Join existing meeting rooms
- Room-based participant management
- Generate and share meeting room links
- Join and leave meetings

### 2. Multi-Participant Video Calling
- Real-time video communication
- Multiple participants in the same meeting
- Display participant video tiles
- Dynamically add and remove participant tiles
- Display participant names

### 3. Audio Communication
- Real-time microphone communication
- Enable and disable microphone
- Audio track management during meetings

### 4. Camera Controls
- Enable and disable camera
- Display local video preview
- Display remote participant video streams
- Camera permission handling

### 5. Screen Sharing
- Share screen during meetings
- Display shared screen content
- Start and stop screen sharing

### 6. Live Chat
- Send messages during meetings
- Receive messages in real time
- Display sender names
- Exchange messages between meeting participants

### 7. Collaborative Whiteboard
- Shared drawing canvas
- Draw using mouse or touch input
- Synchronize drawing updates between participants
- Clear the whiteboard
- Real-time collaborative interaction

### 8. Participant Management
- Join and leave notifications
- Rename participants
- Display participant names
- Manage participant connections dynamically

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend Programming |
| Flask | Backend Web Framework |
| Flask-SocketIO | Real-Time Backend Communication |
| Socket.IO | Real-Time Event Communication |
| JavaScript | Frontend Functionality |
| WebRTC | Real-Time Audio and Video Communication |
| HTML5 | Webpage Structure |
| CSS3 | Styling and UI Design |
| Git | Version Control |
| GitHub | Source Code Hosting |

## Technology Documentation Links

- Python Documentation: https://docs.python.org/3/
- Flask Documentation: https://flask.palletsprojects.com/
- Flask-SocketIO Documentation: https://flask-socketio.readthedocs.io/
- Socket.IO Documentation: https://socket.io/docs/v4/
- WebRTC Documentation: https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API
- HTML Documentation: https://developer.mozilla.org/en-US/docs/Web/HTML
- CSS Documentation: https://developer.mozilla.org/en-US/docs/Web/CSS
- JavaScript Documentation: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- Git Documentation: https://git-scm.com/doc
- GitHub Documentation: https://docs.github.com/

## Project Structure

```text
CodeAlpha_Real_Time_Communication_App/
│
├── index.html
├── login.html
├── register.html
├── dashboard.html
├── meeting.html
│
├── css/
│   ├── style.css
│   ├── auth.css
│   ├── dashboard.css
│   └── meeting.css
│
├── js/
│   ├── auth.js
│   ├── dashboard.js
│   ├── meeting.js
│   ├── webrtc.js
│   ├── screen-share.js
│   ├── chat.js
│   ├── whiteboard.js
│   └── file-sharing.js
│
├── assets/
│
├── backend/
│   └── app.py
│
└── README.md
```

## Backend Components

The application uses Flask and Flask-SocketIO for backend operations and real-time communication.

The main backend components include:

**Flask:** Handles the application backend and server operations.

**Socket.IO:** Manages real-time events between meeting participants.

**Meeting Room Management:** Maintains meeting rooms and participant connections.

**WebRTC Signalling:** Exchanges connection offers, answers, and ICE candidates between participants.

**Live Chat Events:** Handles real-time message transmission within meeting rooms.

**Whiteboard Events:** Synchronizes drawing and clearing events between participants.

## Installation and Setup

Follow these steps to run the project locally.

### Step 1: Clone the Repository

```bash
git clone https://github.com/patekarakshata2006-max/CodeAlpha_Real_Time_Communication_App.git
```

### Step 2: Navigate to the Project Directory

```bash
cd CodeAlpha_Real_Time_Communication_App
```

### Step 3: Create a Virtual Environment

```bash
python -m venv venv
```

### Step 4: Activate the Virtual Environment

For Windows:

```bash
venv\Scripts\activate
```

### Step 5: Install Required Dependencies

```bash
pip install Flask Flask-SocketIO
```

### Step 6: Start the Backend Server

```bash
python backend/app.py
```

The Flask backend will run at:

`http://127.0.0.1:5000/`

### Step 7: Launch the Frontend

Open the project in Visual Studio Code and launch `index.html` or `dashboard.html` using the Live Server extension.

### Step 8: Open the Application

The frontend will typically be available at:

`http://127.0.0.1:5500/`

### Step 9: Create or Join a Meeting

Open the dashboard, create a meeting room, and share the meeting link with other participants.

Participants can join the same room to use the communication features.

## How the Application Works

1. Open the Connectly application.
2. Register a new account or log in.
3. Access the meeting dashboard.
4. Create a new meeting room.
5. Share the meeting room link with other participants.
6. Join the meeting using the same room ID.
7. Enable camera and microphone permissions.
8. Communicate through real-time audio and video.
9. Share the screen with other participants.
10. Exchange messages using the live chat.
11. Collaborate using the shared whiteboard.
12. Rename participants or leave the meeting.

## Backend and Real-Time Communication

The project uses Flask-SocketIO for real-time signalling and event communication.

WebRTC establishes peer-to-peer audio and video connections between meeting participants.

Socket.IO manages meeting events, participant updates, live chat messages, and collaborative whiteboard drawing events.

The application uses a mesh-based peer-to-peer connection approach. Actual meeting capacity depends on participant devices and network resources.

## Running the Project Locally

**Backend Server:**

```bash
python backend/app.py
```

**Backend URL:**

`http://127.0.0.1:5000/`

**Frontend:** Launch `dashboard.html` using Visual Studio Code Live Server.

**Local Frontend URL:**

`http://127.0.0.1:5500/dashboard.html`

## Project Information

**Project Name:** Real-Time Communication App (Connectly)

**Internship Organization:** CodeAlpha

**Domain:** Web Development

**Project Type:** Full-Stack Web Application

## Author

Akshata Patekar

Developed as part of the CodeAlpha Web Development Internship.

## License

This project is developed for educational and internship purposes.
