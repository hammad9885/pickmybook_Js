import React from 'react';

const BookSecond = () => {
  const bookings = [
    {
      image: '/holi.jpg',
      title: 'Iceland Scandinavia Northern Lights With Icebreaker Cruise',
      subtitle: '',
      type: 'Holidays Application',
      ref: 'HYR254790014',
      date: '15-12-2025',
      status: 'Approved',
    },
    {
      image: '/Group2.jpg',
      title: 'Europe Insurance 15 days',
      subtitle: 'From 7 JULY 2025',
      type: 'Insurance Application',
      ref: 'HYR254790014',
      date: '15-12-2025',
      status: 'Approved',
    },
    {
      image: '/Group1.jpg',
      title: 'India E-Visa 30 days',
      subtitle: 'From 7 JULY 2025',
      type: 'Visa Application',
      ref: 'HYR254790014',
      date: '15-12-2025',
      status: 'Approved',
    }
  ];

  return (
    <>
    <div></div>
      {bookings.length === 0 ? (
        <div className='flex justify-center items-center flex-col my-[100px]'>
          <img src="/booking.jpg" alt="No bookings" />
          <h1 className='mt-[20px] text-[26px] font-semibold text-[#242525]'>No Bookings Yet</h1>
          <p className='text-[15px] text-[#242525]'>Start your journey by browsing our top destinations.</p>
          <button className='text-[14px] mt-[30px] bg-[#106999] h-[32px] w-[305px] rounded-[4px] text-white flex justify-center items-center'>
            Explore Holiday Packages
          </button>
        </div>
      ) : (
          bookings.map((booking, index) => (
        <div key={index} className="bg-[#FCFCFC] md:mx-[150px] flex flex-col md:flex-row p-4 md:p-[10px] rounded-[14px] relative mb-5">
          {/* Image */}
          <div className="bg-white w-[109px] h-[109px] flex justify-center items-center rounded-[12px] mb-4 md:mb-0 md:mr-6">
            <img
              src={booking.image}
              className="h-[109px] w-[109px] rounded-[14px] object-cover"
              alt="booking"
            />
          </div>

          {/* Content */}
          <div className="flex-1">
            <h1 className="text-[#106999] font-semibold text-[16px] mb-1">Booking Details</h1>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
              <p className="text-[14px] text-[#32383A] mb-2 sm:mb-0">{booking.title}</p>
              <button className="bg-[#106999] text-white px-4 py-1 rounded-md text-sm w-max">
                View Booking
              </button>
            </div>

            {/* Booking Info */}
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
      ))
      )}
    </>
  );
};

export default BookSecond;
