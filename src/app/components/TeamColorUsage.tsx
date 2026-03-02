import React from 'react';

const TeamColorUsage: React.FC = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-3/5 bg-[#FAFAFA] px-[26px] py-[30px]">
            <h2 className="text-2xl font-bold mb-4">Use color styles</h2>
            <p className="text-sm text-gray-600 mb-6">
              Select a layer, then click on{' '}
              <span className="font-mono bg-gray-100 px-1 rounded">🎨</span>{' '}
              next to the Fill property in the panel to the right.
            </p>

            <div>
              <img
                src="/image/mm8ssije-c4sr000.png"
                alt="Use color styles"
                className="h-full mx-auto object-cover"
              />
            </div>
          </div>

          <div className="w-full md:w-2/5 flex flex-col items-center justify-start pt-32">
            <div className="text-center">
              <p className="opacity-80 text-blue-500 text-xs font-bold text-center w-[162px] leading-4">
                Color me with a style
              </p>
              <div className="mt-4">
                <img
                  src="/image/screenshot_1_19.png"
                  alt="Arrow"
                  className="h-[42px] mx-auto"
                />
              </div>

              <div className="mt-[36px]">
                <div className="w-[65px] h-[38px] rounded-full bg-[#afafaf] flex items-center justify-center mx-auto">
                  <span className="text-white text-sm font-medium">Button</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamColorUsage;
