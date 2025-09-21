import Globe from '../components/Globe';
import TopicList from '../components/TopicList';
import { useState } from 'react';

export default function Home() {
  const [selectedCountry, setSelectedCountry] = useState(null);

  return (
    <div style={{ display: 'flex' }}>
      <Globe onCountrySelect={setSelectedCountry} />
      {selectedCountry && <TopicList country={selectedCountry} />}
    </div>
  );
}
