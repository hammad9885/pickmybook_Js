import React from 'react';

function DBSecondSection({ onViewBooking }) {
  const bookings = [
    {
      image: '/holi.jpg',
      title: 'Iceland Scandinavia Northern Lights With Icebreaker Cruise',
      type: 'Holidays Application',
      ref: 'HYR254790014',
      date: '15-12-2025',
      status: 'Approved',
    },
    {
      image: '/holi.jpg',
      title: 'Iceland Scandinavia Northern Lights With Icebreaker Cruise',
      type: 'Holidays Application',
      ref: 'HYR254790014',
      date: '15-12-2025',
      status: 'Approved',
    },
  ];

  return (
    <div className="px-4 md:px-[149px] mt-12">
      <h1 className="text-[#000000] font-medium text-[18px] md:text-[20px] font-[Helvetica Neue] mb-4">
        My Holiday Booking
      </h1>

      {bookings.map((booking, index) => (
        <div key={index} className="bg-[#FCFCFC] flex flex-col md:flex-row p-4 md:p-[10px] rounded-[14px] relative mb-5">
          <div className="bg-white w-[109px] h-[109px] flex justify-center items-center rounded-[12px] mb-4 md:mb-0 md:mr-6">
            <img
              src={booking.image}
              className="h-[109px] w-[109px] rounded-[14px] object-cover"
              alt="booking"
            />
          </div>

          <div className="flex-1">
            <h1 className="text-[#106999] font-semibold text-[16px] mb-1">Booking Details</h1>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
              <p className="text-[14px] text-[#32383A] mb-2 sm:mb-0">{booking.title}</p>
              <button
                onClick={() => onViewBooking(booking)}
                className="bg-[#106999] text-white px-4 py-1 rounded-md text-sm w-max"
              >
                View Booking
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 border-t border-gray-100 pt-[13px]">
              <div className='md:flex md:w-[240px] md:gap-x-1'>
                <span className="text-[#106999] text-[15px] font-medium block">Booking Type:</span>
                <p className="text-black text-[14px]">{booking.type}</p>
              </div>
              <div className='md:flex md:gap-x-1 md:relative md:left-[45px]'>
                <span className="text-[#106999] text-[15px] font-medium block">Booking Ref:</span>
                <p className="text-black text-[14px]">{booking.ref}</p>
              </div>
              <div className='md:flex md:gap-x-1 md:relative md:left-[45px]'>
                <span className="text-[#106999] text-[15px] font-medium block">Booking Date:</span>
                <p className="text-black text-[14px]">{booking.date}</p>
              </div>
              <div className='md:flex md:ml-[80px] md:gap-x-1'>
                <span className="text-[#106999] text-[15px] font-medium block">Status:</span>
                <p className="text-[#22FE89] text-[14px] font-medium">{booking.status}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DBSecondSection;
