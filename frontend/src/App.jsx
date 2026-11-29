import { useState } from 'react';
import { TabBar } from './components/TabBar';
import { Home } from './pages/Home';
import { Discover } from './pages/Discover';
import { Matches } from './pages/Matches';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pb-20">
        {activeTab === 'home' && <Home />}
        {activeTab === 'discover' && <Discover />}
        {activeTab === 'matches' && <Matches />}
      </div>
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;