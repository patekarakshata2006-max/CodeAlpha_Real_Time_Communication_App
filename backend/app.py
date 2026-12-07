
from flask import Flask, request
from flask_socketio import SocketIO, join_room, leave_room

app = Flask(__name__)
app.config["SECRET_KEY"] = "connectly-demo-key"

socketio = SocketIO(app, cors_allowed_origins="*")

rooms = {}
participants = {}


@app.route("/")
def home():
    return "Connectly backend is running!"


def get_user_room(sid):
    for room, users in rooms.items():
        if sid in users:
            return room
    return None


@socketio.on("join-room")
def handle_join(data):
    room = data.get("room")
    name = data.get("name", "").strip()

    if not room or not name:
        return

    sid = request.sid

    existing_users = [
        {"sid": user_id, "name": participants.get(user_id, "Guest")}
        for user_id in rooms.get(room, [])
    ]

    participants[sid] = name

    join_room(room)
    rooms.setdefault(room, []).append(sid)

    socketio.emit(
        "existing-users",
        {"users": existing_users},
        to=sid
    )

    socketio.emit(
        "user-joined",
        {"sid": sid, "name": name},
        to=room,
        include_self=False
    )

    print(f"{name} joined room {room}")


@socketio.on("rename-user")
def handle_rename(data):
    sid = request.sid
    new_name = data.get("name", "").strip()

    if not new_name:
        return

    participants[sid] = new_name

    room = get_user_room(sid)

    if room:
        socketio.emit(
            "user-renamed",
            {"sid": sid, "name": new_name},
            to=room
        )
        print(f"{sid} changed name to {new_name}")


@socketio.on("offer")
def handle_offer(data):
    socketio.emit(
        "offer",
        {"offer": data["offer"], "from": request.sid},
        to=data["target"]
    )


@socketio.on("answer")
def handle_answer(data):
    socketio.emit(
        "answer",
        {"answer": data["answer"], "from": request.sid},
        to=data["target"]
    )


@socketio.on("ice-candidate")
def handle_ice_candidate(data):
    socketio.emit(
        "ice-candidate",
        {"candidate": data["candidate"], "from": request.sid},
        to=data["target"]
    )


# LIVE CHAT
@socketio.on("chat-message")
def handle_chat_message(data):
    sid = request.sid
    room = get_user_room(sid)

    if not room:
        return

    message = str(data.get("message", "")).strip()

    if not message or len(message) > 2000:
        return

    socketio.emit(
        "chat-message",
        {
            "name": participants.get(sid, "Guest"),
            "message": message
        },
        to=room
    )


# WHITEBOARD DRAWING
@socketio.on("whiteboard-draw")
def handle_whiteboard_draw(data):
    room = get_user_room(request.sid)

    if not room:
        return

    socketio.emit(
        "whiteboard-draw",
        data,
        to=room,
        include_self=False
    )


# WHITEBOARD CLEAR
@socketio.on("whiteboard-clear")
def handle_whiteboard_clear():
    room = get_user_room(request.sid)

    if not room:
        return

    socketio.emit(
        "whiteboard-clear",
        {},
        to=room,
        include_self=False
    )


@socketio.on("disconnect")
def handle_disconnect():
    sid = request.sid
    name = participants.pop(sid, "A participant")

    for room, users in list(rooms.items()):
        if sid in users:
            users.remove(sid)
            leave_room(room)

            socketio.emit(
                "user-left",
                {"sid": sid, "name": name},
                to=room
            )

            if not users:
                del rooms[room]


if __name__ == "__main__":
    socketio.run(app, host="0.0.0.0", port=5000, debug=True)
