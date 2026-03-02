import React from 'react';

const TeamColorStyles: React.FC = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-3/5 bg-[#FAFAFA] px-[26px] py-[30px]">
            <h2 className="text-2xl font-bold mb-4">Edit team color styles</h2>
            <p className="text-sm text-gray-600 mb-6">
              Published styles are shared with everyone on the team—they can be
              used by all team members in any of their files. Changing these
              styles will update them everywhere they're used.
              <br />
              <br />
              Change these default colors to your team’s colors by selecting a
              color layer and clicking on{' '}
              <span className="font-mono bg-gray-100 px-1 rounded">🎨</span> in
              the Design panel to the right.
            </p>

            <div>
              <img
                src="/image/mm8qvi5f-s9vpz4s.png"
                alt="Color styles"
                className="h-full mx-auto object-cover"
              />
            </div>
          </div>

          <div className="w-full md:w-2/5 flex flex-col items-center justify-start pt-32">
            <div className="text-center">
              <p className="opacity-80 text-blue-500 text-xs font-bold text-center w-[207px] leading-4">
                We’re published already!
                <br />
                Edit us to be your team’s colors.
              </p>
              <div className="mt-4">
                <img
                  src="/image/screenshot_1_19.png"
                  alt="Arrow"
                  className="h-[42px] mx-auto"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-8 mt-[36px]">
              <div className="flex flex-col items-center">
                <div className="w-[40px] h-[40px] rounded-md bg-[#ef5da8]"></div>
                <span className="text-xs text-gray-600 mt-2">Fuschia 100</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-[40px] h-[40px] rounded-md bg-[#f178b6]"></div>
                <span className="text-xs text-gray-600 mt-2">Fuschia 80</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-[40px] h-[40px] rounded-md bg-[#fcddec]"></div>
                <span className="text-xs text-gray-600 mt-2">Fuschi 60</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-[40px] h-[40px] rounded-md bg-[#5d5fef]"></div>
                <span className="text-xs text-gray-600 mt-2">Iris 100</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-[40px] h-[40px] rounded-md bg-[#7879f1]"></div>
                <span className="text-xs text-gray-600 mt-2">Iris 80</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-[40px] h-[40px] rounded-md bg-[#a5a6f6]"></div>
                <span className="text-xs text-gray-600 mt-2">Iris 60</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamColorStyles;
