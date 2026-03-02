import React from 'react';

const TeamTextUsage: React.FC = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-3/5 bg-[#FAFAFA] px-[26px] py-[30px]">
            <h2 className="text-2xl font-bold mb-4">Use text styles</h2>
            <p className="text-sm text-gray-600 mb-6">
              Select a text layer and click on{' '}
              <span className="font-mono bg-gray-100 px-1 rounded">🎨</span>{' '}
              next to the Text property to use text styles.
            </p>

            <div>
              <img
                src="/image/mm8tzecs-qbxqhx5.png"
                alt="Use text styles"
                className="h-full mx-auto object-cover"
              />
            </div>
          </div>

          <div className="w-full md:w-2/5 flex flex-col items-center justify-start pt-32">
            <div className="text-center">
              <p className="opacity-80 text-blue-500 text-xs font-bold text-center w-[160px] leading-4">
                Give me a text style
              </p>
              <div className="mt-4">
                <img
                  src="/image/screenshot_1_19.png"
                  alt="Arrow"
                  className="h-[42px] mx-auto"
                />
              </div>

              <div className="mt-[36px]">
                <p className="text-sm font-[Droid Sans] text-[#000000]">
                  I’m a title
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamTextUsage;
