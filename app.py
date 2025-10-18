# FAYL: app.py

from flask import Flask, render_template, request, session, redirect, url_for
from flask_socketio import SocketIO, join_room, leave_room, send

app = Flask(__name__)
app.config['SECRET_KEY'] = 'bu-juda-maxfiy-kalit'  # Iltimos, haqiqiy loyihada buni o'zgartiring
socketio = SocketIO(app)

@app.route('/', methods=['GET', 'POST'])
def index():
    if request.method == 'POST':
        username = request.form['username']
        room = request.form['room']
        
        # Foydalanuvchi ma'lumotlarini sessiyada saqlash
        session['username'] = username
        session['room'] = room
        
        return redirect(url_for('chat'))
    return render_template('index.html')

@app.route('/chat')
def chat():
    username = session.get('username')
    room = session.get('room')
    
    if not username or not room:
        return redirect(url_for('index'))
        
    return render_template('chat.html', username=username, room=room)

@socketio.on('join')
def on_join(data):
    username = data['username']
    room = data['room']
    join_room(room)
    # Xonadagilarga yangi foydalanuvchi qo'shilgani haqida xabar yuborish
    send({'msg': f'{username} xonaga qo\'shildi.'}, to=room)

@socketio.on('message')
def on_message(data):
    # Xabarni qabul qilib, o'sha xonadagi barcha foydalanuvchilarga yuborish
    send(data, to=data['room'])

if __name__ == '__main__':
    socketio.run(app, debug=True)