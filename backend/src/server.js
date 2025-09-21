import http from 'http';
import {Server} from 'socket.io';
import app from './app.js';
import { initChat } from './config/socket.js';
import dotenv from 'dotenv';

dotenv.config();

//you create http server with express app
const server = http.createServer(app);

//then pass it into socket server
const io = new Server(server, {
    cors: {origin:"*"}
});

//our socket
initChat(io);


const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
