import React from 'react';

function DBFour() {
  return (
    <div className="px-4 md:mx-[149px] my-[50px]">
      <h1 className="text-[#000000] mb-[30px] font-medium text-[18px] md:text-[20px] font-[Helvetica Neue]">
        My Travel Insurance
      </h1>

      <div className="bg-[#FCFCFC] flex flex-col md:flex-row p-4 md:p-[10px] rounded-[14px]">
        {/* Image */}
        <div className="bg-white w-[109px] h-[109px] flex justify-center items-center rounded-[12px] mb-4 md:mb-0">
          <img
            src="/Group2.png"
            className="h-[58px] w-[45.79px] md:h-[58px] md:w-[45.79px] rounded-[14px] object-cover"
            alt="holiday"
          />
        </div>

        {/* Content */}
        <div className="md:ml-[25px] flex-1">
          <h1 className="text-[#106999] font-semibold text-[16px] mb-1">Booking Details</h1>

          <div className="mb-2 flex flex-col sm:flex-row sm:items-center justify-between flex-wrap">
            <div className="text-[14px] text-[#32383A] mb-2 sm:mb-0">
              Europe Insurance 15 days
              <span className="text-[11px] text-[#656869] ml-2">From 7 JULY 2025</span>
            </div>
            <button className="bg-[#106999] text-white px-4 py-1 rounded-md text-sm w-max">
              View Booking
            </button>
          </div>

          {/* Booking Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 border-t border-gray-100 pt-[13px]">
            <div className='md:flex md:w-[240px] md:gap-x-1'>
              <span className="text-[#106999] text-[15px] font-medium block">Booking Type:</span>
              <p className="text-black text-[14px]">Insurance Application</p>
            </div>

            <div className='md:flex md:gap-x-1 md:relative md:left-[50px]'>
              <span className="text-[#106999] text-[15px] font-medium block">Booking Ref:</span>
              <p className="text-black text-[14px]">HYR254790014</p>
            </div>

            <div className='md:flex md:gap-x-1 md:relative md:left-[50px]'>
              <span className="text-[#106999] text-[15px] font-medium block">Booking Date:</span>
              <p className="text-black text-[14px]">15-12-2025</p>
            </div>

            <div className='md:flex md:gap-x-1 md:ml-[80px]'>
              <span className="text-[#106999] text-[15px] font-medium block">Status:</span>
              <p className="text-[#22FE89] text-[14px] font-medium">Approved</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DBFour;
