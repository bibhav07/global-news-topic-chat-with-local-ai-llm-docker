import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import socket from '../services/socket';
import MessageBubble from '../components/MessageBubble';
import styled from 'styled-components';
import { theme } from '../styles/theme';

const ChatContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: ${theme.colors.background};
  color: white;
`;

const Messages = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
`;

const InputBox = styled.div`
  display: flex;
  padding: 10px;
  background: ${theme.colors.surface};
`;

export default function Chat() {
  const { topicId } = useParams();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    socket.emit('joinRoom', topicId);
    socket.on('message', msg => setMessages(prev => [...prev, msg]));
    return () => {
      socket.emit('leaveRoom', topicId);
      socket.off();
    };
  }, [topicId]);

  const sendMessage = () => {
    if (input.trim()) {
      socket.emit('chatMessage', { topicId, text: input });
      setInput('');
    }
  };

  return (
    <ChatContainer>
      <Messages>
        {messages.map((m, i) => (
          <MessageBubble
            key={i}
            text={m.text}
            isAI={m.isAI}
            isOwn={m.isOwn}
          />
        ))}
      </Messages>
      <InputBox>
        <input
          style={{ flex: 1, padding: '10px', border: 'none', outline: 'none' }}
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button
          style={{ background: theme.colors.primary, color: 'white', border: 'none', padding: '10px 15px' }}
          onClick={sendMessage}
        >
          Send
        </button>
      </InputBox>
    </ChatContainer>
  );
}
