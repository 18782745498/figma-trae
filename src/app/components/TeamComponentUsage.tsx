import React from 'react';

const TeamComponentUsage: React.FC = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-3/5 bg-[#FAFAFA] px-[26px] py-[30px]">
            <h2 className="text-2xl font-bold mb-4">Use components</h2>
            <p className="text-sm text-gray-600 mb-6">
              Drag and drop components onto your canvas from the Assets panel.
              If you’re on an Education, Professional, or Organization team, you
              can publish them for team members to use across their own files.
            </p>

            <div>
              <img
                src="/image/mm8ug5ox-mczylzi.png"
                alt="Use components"
                className="h-full mx-auto object-cover"
              />
            </div>
          </div>

          <div className="w-full md:w-2/5 flex flex-col items-center justify-start pt-32">
            <div className="text-center">
              <p className="opacity-80 text-blue-500 text-xs font-bold text-center w-[252px] leading-4">
                Drag the correct cursor component over these buttons to show
                default and hover states
              </p>

              <div className="mt-4">
                <img
                  src="/image/screenshot_1_19.png"
                  alt="Arrow"
                  className="h-[42px] mx-auto"
                />
              </div>

              <div className="mt-[36px] flex justify-center items-center gap-8">
                <div className="bg-[#56ccf2] rounded-full px-4 py-3">
                  <span className="text-white text-sm font-medium">
                    Default
                  </span>
                </div>
                <div className="bg-[#359dd9] rounded-full px-4 py-3">
                  <span className="text-white text-sm font-medium">Hover</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamComponentUsage;
