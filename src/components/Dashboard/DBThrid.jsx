import React from 'react';

function DBThrid() {
  return (
    <div className="px-4 md:mx-[149px] my-[50px]">
      <h1 className="text-[#000000] mb-[30px] font-medium text-[18px] md:text-[20px] font-[Helvetica Neue]">
        My Visa Applications
      </h1>

      <div className="bg-[#FCFCFC] p-4 md:p-[10px] rounded-[14px]">
        {/* Image */}
        <div className="bg-white w-[109px] h-[109px] flex justify-center items-center rounded-[12px]">
          <img
            src="/Group1.png"
            className="h-[58px] w-[45.79px] object-cover"
            alt="holiday"
          />
        </div>

        {/* Content */}
        <div className="mt-4 md:mt-0 md:ml-[25px] flex-1">
          <h1 className="text-[#106999] font-semibold text-[16px] mb-1">Booking Details</h1>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
            <div className="flex items-center text-[14px] text-[#32383A] mb-2 sm:mb-0">
              India E-Visa 30 days
              <span className="text-[11px] mt-[2px] text-[#656869] ml-2 whitespace-nowrap">
                From 7 JULY 2025
              </span>
            </div>
            <button className="bg-[#106999] text-white px-4 py-1 rounded-md text-sm w-max">
              View Booking
            </button>
          </div>

          {/* Booking Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 border-t border-gray-100 pt-[13px]">
            {/* Booking Type */}
            <div className='md:flex md:w-[240px] md:gap-x-1'>
              <span className="text-[#106999] text-[15px] font-medium">Booking Type:</span>
              <p className="text-[#000000] text-[14px]">Visa Application</p>
            </div>

            {/* Booking Reference */}
            <div className='md:flex md:gap-x-1'>
              <span className="text-[#106999] text-[15px] font-medium">Booking Ref:</span>
              <p className="text-[#000000] text-[14px]">HYR254790014</p>
            </div>

            {/* Booking Date */}
            <div className='md:flex md:ml-[0px] md:gap-x-1'>
              <span className="text-[#106999] text-[15px] font-medium">Booking Date:</span>
              <p className="text-[#000000] text-[14px]">15-12-2025</p>
            </div>

            {/* Status */}
            <div className='md:flex md:ml-[80px] md:gap-x-1'>
              <span className="text-[#106999] text-[15px] font-medium">Status:</span>
              <p className="text-[#22FE89] text-[14px] font-medium">Approved</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DBThrid;
