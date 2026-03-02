import React from 'react';

const TeamLibraryPublish: React.FC = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAFAFA] px-[26px] py-[30px]">
          <h2 className="text-2xl font-bold mb-8">Publish your Team Library</h2>

          <div className="flex flex-col md:flex-row gap-8 mb-8">
            <div className="w-full md:w-1/2 h-full">
              <p className="text-sm text-gray-600 mb-4">
                To share the new styles and components you created in this file
                with team members, you need to publish this file. Click on{' '}
                <span className="font-mono bg-white px-1 rounded">📚</span> in
                the Assets panel to the top left.
              </p>
              <img
                src="/image/mm8unbhu-pz6ne1s.png"
                alt="Publish library step 1"
                className="h-full mx-auto object-cover"
              />
            </div>

            <div className="w-full md:w-1/2 h-full">
              <p className="text-sm text-gray-600 mb-4">
                Then, click on <span className="font-bold">Publish</span> next
                to the current file. You’ll have a chance to review your
                components, styles, and to add a description for your updates.
              </p>
              <img
                src="/image/mm8unbhu-792bi46.png"
                alt="Publish library step 2"
                className="h-full mx-auto object-cover"
              />
            </div>
          </div>

          <div className="bg-[#fff9c4] border border-yellow-200 rounded-lg p-4 flex items-center gap-3">
            <img
              src="/image/mm8unbht-d3n3boe.svg"
              alt="Info icon"
              className="w-4 h-4 flex-shrink-0"
            />
            <p className="text-sm text-gray-600">
              <span>Only </span>
              <span className="font-semibold">
                Education, Professional, or Organization{' '}
              </span>
              <span>teams can publish components.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamLibraryPublish;
