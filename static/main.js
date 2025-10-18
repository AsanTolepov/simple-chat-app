// FAYL: static/main.js

$(document).ready(function() {
    // Socket.IO serveriga ulanish
    const socket = io();

    // Sahifada foydalanuvchi ismini va xonani olish
    const username = $('#username').text();
    const room = $('#room').text();

    // Serverga 'join' hodisasi bilan qo'shilish
    socket.emit('join', { username: username, room: room });

    // Xabar yuborish formasi
    $('#form').submit(function(e) {
        e.preventDefault(); // Sahifani qayta yuklashni oldini olish
        let msg_text = $('#input').val();
        if (msg_text.trim() !== '') {
            socket.emit('message', {
                'username': username,
                'text': msg_text,
                'room': room
            });
            $('#input').val(''); // Input maydonini tozalash
        }
        return false;
    });

    // Serverdan 'message' hodisasini qabul qilish
    socket.on('message', function(msg) {
        // Agar bu status xabari bo'lsa (bizning holatda boshqa yo'l bilan keladi)
        if (msg.msg) {
            const status_html = `<li style="text-align: center; color: #888; font-style: italic; margin-bottom: 10px;">${msg.msg}</li>`;
            $('#messages').append(status_html);
        } else {
             // Hozirgi vaqtni HH:MM formatida olish
            const now = new Date();
            const timeString = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

            // Xabar mening xabarimmi yoki boshqanikimi, shuni aniqlash
            const message_side_class = msg.username === username ? 'my-message' : 'other-message';
            
            // Yangi xabar uchun HTML elementini yaratish
            const message_html = `
                <li class="message-bubble ${message_side_class}">
                    <div class="username">${msg.username}</div>
                    <div class="text">${msg.text}</div>
                    <div class="timestamp">${timeString}</div>
                </li>
            `;

            // Yangi xabarni ro'yxatga qo'shish
            $('#messages').append(message_html);
        }

        // Xabarlar oynasini pastga tushirish (scroll)
        $('#messages-container').scrollTop($('#messages-container')[0].scrollHeight);
    });

});