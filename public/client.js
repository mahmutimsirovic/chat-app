const socket = io();

const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  if (input.value) {
    socket.emit('chat message', input.value);
    input.value = '';
  }
});

socket.on('chat message', function(msg) {
  const item = document.createElement('li');
  item.textContent = msg;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
});

let users = [];

io.on('connection', (socket) => {
  socket.on('new user', (username) => {
    users.push(username);
    io.emit('chat message', `🤖 Bot: ${username} joined the chat.`);
    io.emit('user list', users);
  });

  socket.on('disconnect', () => {
    // remove user logic here
  });
});
