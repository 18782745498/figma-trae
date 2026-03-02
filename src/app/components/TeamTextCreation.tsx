import React from 'react';

const TeamTextCreation: React.FC = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-3/5 bg-[#FAFAFA] px-[26px] py-[30px]">
            <h2 className="text-2xl font-bold mb-4">Create text styles</h2>
            <p className="text-sm text-gray-600 mb-6">
              To create new text styles, first select a text layer and format it
              with the type you want as a style. Then, click on{' '}
              <span className="font-mono bg-gray-100 px-1 rounded">🎨</span> in
              the text styles menu.
            </p>

            <div>
              <img
                src="/image/mm8tueue-mgx1a7r.png"
                alt="Create text styles"
                className="h-full mx-auto object-cover"
              />
            </div>
          </div>

          <div className="w-full md:w-2/5 flex flex-col items-center justify-start pt-32">
            <div className="text-center">
              <p className="opacity-80 text-blue-500 text-xs font-bold text-center w-[201px] leading-4">
                Edit us to be your team’s text styles and create some more
                styles
              </p>
              <div className="mt-4">
                <img
                  src="/image/screenshot_1_19.png"
                  alt="Arrow"
                  className="h-[42px] mx-auto"
                />
              </div>

              <div className="mt-[36px] flex flex-col items-center gap-6">
                <div className="flex flex-col items-center">
                  <p className="text-sm font-[Droid Sans] text-[#000000]">
                    Body small
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-sm font-[Droid Sans] text-[#000000]">
                    Button text
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-sm font-[Droid Sans] text-[#000000]">
                    Link text
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamTextCreation;
