import React from 'react';

const TeamColorCreation: React.FC = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-3/5 bg-[#FAFAFA] px-[26px] py-[30px]">
            <h2 className="text-2xl font-bold mb-4">Create color styles</h2>
            <p className="text-sm text-gray-600 mb-6">
              To create new styles, select a layer and fill it with the color
              you want as a style. Then click on{' '}
              <span className="font-mono bg-gray-100 px-1 rounded">🎨</span> in
              the color styles menu.
            </p>

            <div className="mb-4">
              <img
                src="/image/mm8s6lm9-9fn89yn.png"
                alt="Create color styles"
                className="h-full mx-auto object-cover"
              />
            </div>

            <div className="bg-[#edf5fa] border border-gray-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <img
                  src="/image/mm8s6lm8-ozark4i.svg"
                  alt="Tip icon"
                  className="w-4 h-4 mt-0.5"
                />
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Tip:&nbsp;</span>
                  <span>
                    You can group styles together using the naming
                    convention&nbsp;
                  </span>
                  <span className="font-semibold">Group/Color</span>
                  <span>. For example:&nbsp;</span>
                  <span className="font-semibold">Fuchsia/100</span>
                </p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-2/5 flex flex-col items-center justify-start pt-32">
            <div className="text-center">
              <p className="opacity-80 text-blue-500 text-xs font-bold text-center w-[175px] leading-4">
                Color and create some more styles out of us!
              </p>
              <div className="mt-4">
                <img
                  src="/image/screenshot_1_19.png"
                  alt="Arrow"
                  className="h-[42px] mx-auto"
                />
              </div>

              <div className="grid grid-cols-3 gap-8 mt-[36px]">
                <div className="flex flex-col items-center">
                  <div className="w-[40px] h-[40px] rounded-md bg-[#d8d8d8]"></div>
                  <span className="text-xs text-gray-600 mt-2">Color</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-[40px] h-[40px] rounded-md bg-[#d8d8d8]"></div>
                  <span className="text-xs text-gray-600 mt-2">Color</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-[40px] h-[40px] rounded-md bg-[#d8d8d8]"></div>
                  <span className="text-xs text-gray-600 mt-2">Color</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-[40px] h-[40px] rounded-md bg-[#d8d8d8]"></div>
                  <span className="text-xs text-gray-600 mt-2">Color</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-[40px] h-[40px] rounded-md bg-[#d8d8d8]"></div>
                  <span className="text-xs text-gray-600 mt-2">Color</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-[40px] h-[40px] rounded-md bg-[#d8d8d8]"></div>
                  <span className="text-xs text-gray-600 mt-2">Color</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamColorCreation;
