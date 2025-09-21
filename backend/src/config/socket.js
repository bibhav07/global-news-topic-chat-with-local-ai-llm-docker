import { moderateMessage } from '../services/moderation.service.js';
import { aiRespond } from '../services/ai.service.js';

export function initChat(io) {
    io.on('connection', (socket) => {

        socket.on('joinRoom', (room) => {

            socket.join(room);

            io.to(room).emit('message', { text: `User joined ${room}`, isAI: true });

        });

        socket.on("chatMessage", async ({ topicId, text }) => {
            if (moderateMessage(text)) {
                socket.emit('message', { text: 'Warning: Offensive language', isAI: true });
                socket.disconnect();
                return;
            };

            io.to(topicId).emit('message', { text, isOwn: false });
            const aiReply = await aiRespond(text, topicId);
            console.log("-- ai reply --");
            console.log(aiReply);
            
            
            if (aiReply) {
                io.to(topicId).emit('message', { text: aiReply, isAI: true });
            }

        })

        socket.on('leaveRoom', (room) => {
            socket.leave(room);
            io.to(room).emit('message', { text: `User left ${room}`, isAI: true });
        });


    })
}