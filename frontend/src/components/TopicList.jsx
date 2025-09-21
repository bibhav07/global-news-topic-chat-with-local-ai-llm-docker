import { useEffect, useState } from 'react';
import { getTrendingTopics } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { theme } from '../styles/theme';

const Panel = styled(motion.div)`
  width: 40%;
  background: ${theme.colors.surface};
  color: white;
  padding: 20px;
  overflow-y: auto;
`;

export default function TopicList({ country }) {
  const [topics, setTopics] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getTrendingTopics(country).then(setTopics);
  }, [country]);

  return (
    <Panel
      initial={{ x: 300 }}
      animate={{ x: 0 }}
      transition={{ type: 'spring', stiffness: 50 }}
    >
      <h2>Trending in {country}</h2>
      <ul>
        {topics.map((t, i) => (
          <li
            key={i}
            style={{ cursor: 'pointer', margin: '10px 0', color: theme.colors.primary }}
            onClick={() => navigate(`/chat/${t.id}`)}
          >
            {t.title}
          </li>
        ))}
      </ul>
    </Panel>
  );
}
