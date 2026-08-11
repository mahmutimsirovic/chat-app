require('dotenv').config();
const express = require('express');
const app = express();

// Create HTTP server and bind Socket.io
const http = require('http').createServer(app);
const { Server } = require('socket.io');
const io = new Server(http);

app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('A user connected');

const jokes = [
  "Why don’t programmers like nature? It has too many bugs.",
  "I told my computer I needed a break, and it said 'No problem — I’ll go to sleep.'",
  "Why do Java developers wear glasses? Because they don’t C#."
];

if (text === 'joke') {
  const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
  io.emit('chat message', `🤖 Bot: ${randomJoke}`);
}


  socket.on('chat message', (msg) => {
    // Broadcast user’s message
    
    io.emit('chat message', `You: ${msg}`);

    // Bot logic
    const text = msg.toLowerCase().trim();
    if (text === 'hello') {
      io.emit('chat message', '🤖 Bot: Hi there! How are you?');
    } else if (text === 'time') {
      io.emit('chat message', `🤖 Bot: Current server time is ${new Date().toLocaleTimeString()}`);
    } else {
      io.emit('chat message', '🤖 Bot: I only respond to "hello" or "time" right now.');
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
