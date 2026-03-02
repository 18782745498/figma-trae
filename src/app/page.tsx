import React from 'react';
import TeamLibrarySection from './components/TeamLibrarySection';
import TeamColorStyles from './components/TeamColorStyles';
import TeamColorCreation from './components/TeamColorCreation';
import TeamColorUsage from './components/TeamColorUsage';
import TeamTextStyles from './components/TeamTextStyles';
import TeamTextCreation from './components/TeamTextCreation';
import TeamTextUsage from './components/TeamTextUsage';
import TeamComponentCreation from './components/TeamComponentCreation';
import TeamComponentUsage from './components/TeamComponentUsage';
import TeamLibraryPublish from './components/TeamLibraryPublish';
import TeamLibraryUsage from './components/TeamLibraryUsage';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <TeamLibrarySection />
      <TeamColorStyles />
      <TeamColorCreation />
      <TeamColorUsage />
      <TeamTextStyles />
      <TeamTextCreation />
      <TeamTextUsage />
      <TeamComponentCreation />
      <TeamComponentUsage />
      <TeamLibraryPublish />
      <TeamLibraryUsage />
    </div>
  );
};

export default Home;
