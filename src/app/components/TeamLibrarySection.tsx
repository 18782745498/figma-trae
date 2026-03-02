import React from 'react';
import Image from 'next/image';

const TeamLibrarySection: React.FC = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between bg-white rounded-lg overflow-hidden">
          <div className="w-full md:w-1/2 pr-8">
            <Image
              src="/image/mm8hcs5g-ebdy8hy.png"
              alt="Team library illustration"
              width={343}
              height={492}
              className="w-full h-auto"
            />
          </div>
          <div className="w-full md:w-1/2 flex flex-col items-start">
            <h2 className="w-full text-4xl font-bold leading-[44px] tracking-[-0.72px] text-black font-[Inter]">
              Build your own team library
            </h2>
            <p className="mt-5 w-full text-sm leading-[24px] tracking-[-0.08px] text-[#000000cc] font-[Inter]">
              Don&apos;t reinvent the wheel with every design. Team libraries
              let you share styles and components across files, with everyone on
              your team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamLibrarySection;
