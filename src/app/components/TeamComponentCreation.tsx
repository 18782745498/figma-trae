import React from 'react';

const TeamComponentCreation: React.FC = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-3/5 bg-[#FAFAFA] px-[26px] py-[30px]">
            <h2 className="text-2xl font-bold mb-4">Create components</h2>
            <p className="text-sm text-gray-600 mb-6">
              Create components out of commonly used objects such as buttons and
              icons to reuse them across your designs.
              <br />
              <br />
              Select an element and click{' '}
              <span className="font-semibold">Create Component</span> in the top
              bar or the right-click menu.
            </p>

            <div className="mb-4">
              <img
                src="/image/mm8u6s2a-cc4v9uq.png"
                alt="Create components"
                className="h-full mx-auto object-cover"
              />
            </div>

            <div className="bg-[#edf5fa] border border-gray-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <img
                  src="/image/mm8u6s29-05wxm91.svg"
                  alt="Tip icon"
                  className="w-4 h-4 mt-0.5"
                />
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Tip:</span>
                  <span>
                    &nbsp;The keyboard shortcut to create a component is&nbsp;
                  </span>
                  <span className="font-semibold">Ctrl Alt K&nbsp;</span>
                  <span>on Windows, or&nbsp;</span>
                  <span className="font-semibold">⌘⌥K&nbsp;</span>
                  <span>on a Mac.</span>
                </p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-2/5 flex flex-col items-center justify-start pt-32">
            <div className="text-center">
              <p className="opacity-80 text-blue-500 text-xs font-bold text-center w-[210px] leading-4">
                Make us into components to show hover states across your designs
              </p>
              <div className="mt-4">
                <img
                  src="/image/screenshot_1_19.png"
                  alt="Arrow"
                  className="h-[42px] mx-auto"
                />
              </div>

              <div className="mt-[36px] flex items-center gap-6">
                <div className="flex flex-col items-center">
                  <img
                    src="/image/mm8u6s1z-eaze20a.svg"
                    alt="Cursor Pointer"
                    className="w-8 h-8 mb-2"
                  />
                  <span className="text-xs text-gray-600">Cursor/Pointer</span>
                </div>

                <div className="flex flex-col items-center">
                  <img
                    src="/image/mm8u6s23-g0aq55g.svg"
                    alt="Cursor Default"
                    className="w-8 h-8 mb-2"
                  />
                  <span className="text-xs text-gray-600">Cursor/Default</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamComponentCreation;
