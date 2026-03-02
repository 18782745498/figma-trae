import React from 'react';

const TeamTextStyles: React.FC = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-3/5 bg-[#FAFAFA] px-[26px] py-[30px]">
            <h2 className="text-2xl font-bold mb-4">Edit text styles</h2>
            <p className="text-sm text-gray-600 mb-6">
              Just like published color styles, published text styles are shared
              across your team. Change text styles by selecting a text layer
              with the style and clicking on{' '}
              <span className="font-mono bg-gray-100 px-1 rounded">🎨</span> in
              the panel to the right.
            </p>

            <div>
              <img
                src="/image/mm8tl89x-e0sj80m.png"
                alt="Edit text styles"
                className="h-full mx-auto object-cover"
              />
            </div>
          </div>

          <div className="w-full md:w-2/5 flex flex-col items-center justify-start pt-32">
            <div className="text-center">
              <p className="opacity-80 text-blue-500 text-xs font-bold text-center w-[192px] leading-4">
                We’re published already!
                <br />
                Edit us to be your team’s text styles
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
                  <h1 className="text-3xl font-bold font-[Work Sans] text-[#0e0e2c]">
                    Header 1
                  </h1>
                </div>
                <div className="flex flex-col items-center">
                  <h2 className="text-2xl font-bold font-[Work Sans] text-[#0e0e2c]">
                    Header 2
                  </h2>
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-sm font-[Work Sans] text-[#0e0e2c]">
                    Body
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

export default TeamTextStyles;
