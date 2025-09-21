import styled from 'styled-components';
import { theme } from '../styles/theme';

const Bubble = styled.div`
  background: ${({ isAI }) => (isAI ? theme.colors.ai : theme.colors.surface)};
  color: white;
  padding: 10px 15px;
  border-radius: 15px;
  max-width: 70%;
  margin: 5px 0;
  align-self: ${({ isOwn }) => (isOwn ? 'flex-end' : 'flex-start')};
`;

export default function MessageBubble({ text, isAI, isOwn }) {
  return <Bubble isAI={isAI} isOwn={isOwn}>{text}</Bubble>;
}
