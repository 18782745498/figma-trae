import React from 'react';

const TeamLibraryUsage: React.FC = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAFAFA] px-[26px] py-[30px]">
          <h2 className="text-2xl font-bold mb-6">Using your Team Library</h2>
          <p className="text-sm text-gray-600 mb-6">
            To use styles and components from Team Libraries, click on{' '}
            <span className="font-mono bg-white px-1 rounded">📚</span> in the
            Assets panel in any of your files. Toggle on the ones you want to
            use in your design.
          </p>
          <img
            src="/image/mm8v12fr-bkgzcbj.png"
            alt="Using team library"
            className="w-full mx-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default TeamLibraryUsage;
