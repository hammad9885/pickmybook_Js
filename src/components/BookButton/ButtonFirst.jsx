import React from "react";

const ButtonFirst = () => {
  return (
    <div className="max-w-6xl md:mx-[149px] p-6 space-y-6">
      {/* Top bar */}
        <button className="text-sm text-white px-3 py-1 rounded bg-[#65C5C0]">
          ← Back to dashboard
        </button>
        <div className="space-x-3 text-sm">
      <div className="flex items-center">
            <div>
                <span className="text-[#1BD951] text-[14px]">Confirmed</span>
            <h1 className="text-[20px] font-normal">Your Booking is Confirmed</h1>
            </div>
          <a href="#" className="text-blue-600 text-[13px] ml-[70px] flex gap-x-[6px] mt-[20px] hover:underline">
            <img src="/dload.png" alt="" />
            Download Confirmation
          </a>
          <a href="#" className="text-blue-600 text-[13px] ml-[22px] flex gap-x-[6px] mt-[20px] hover:underline">
            <img src="/pri.jpg" alt="" />
            Print Confirmation
          </a>
        </div>
      </div>


      {/* Booking Details */}
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-6">
          <div>
            <h2 className="text-[20px] font-semibold border-b border-gray-200 pb-[20px]">Booking Details</h2>
            <p className="text-[24px] font-medium mt-2">CAPTIVATING EUROPEAN ODYSSEY</p>
            <p className="text-sm text-gray-500 flex border-b border-gray-200 pb-[20px]">4 Days <p className="text-gary-100 px-[10px]"> | </p> Germany – Emirat – Italy</p>
          </div>
<div className="border-l border-gray-100 pl-[40px]">
  <div className="h-[53px] w-[53px] shadow-md flex justify-center items-center relative right-[65px] bg-[#FFFFFF] rounded-full">
  <img src="/Vector.jpg" alt="" />
       </div>
          {/* Starting Date */}
          <div>
            <div className="relative bottom-[40px]">
            <h3 className="font-semibold mb-1">Starting Date</h3>
            <p className="text-sm text-gray-600">05 July 2025</p>
            </div>
            <div className="mt-3 flex gap-6 text-center md:mb-[25px] text-sm">
              <div className="border-l border-gray-100 pl-[15px]">
                <span className="font-semibold flex text-[16px] text-[#32383A]">Adult <p className="text-[12px] mt-[5px] ml-[10px] text-[#969C9E]">10+ yrs</p></span>
                <p>2</p>
              </div>
              <div className="border-l border-gray-100 pl-[15px]">
                <span className="font-semibold flex text-[16px] text-[#32383A]">Child <p className="text-[12px] mt-[5px] ml-[10px] text-[#969C9E]">2-10 yrs</p></span>
                <p>2</p>
              </div>
              <div className="border-x border-gray-100 px-[15px]">
                <span className="font-semibold flex text-[16px] text-[#32383A]">Infants <p className="text-[12px] mt-[5px] ml-[10px] text-[#969C9E]">0-2 yrs</p></span>
                <p>2</p>
              </div>
            </div>
          </div>

          {/* Trip Highlights */}
          <div>
            <h3 className="font-semibold mb-2">Trip Highlights</h3>
            <p className="text-sm text-gray-700 mb-3">
              After breakfast, visit the iconic Burj Khalifa (SK), with access to the 124th floor
              non-prime slot. Subject to availability per panoramic views of Dubai. In the evening,
              experience the dinner dhow cruise (SK), complete with scenic buildings, dance shows,
              and BBQ dinner. Overnight at hotel.
            </p>
            <div className="space-y-2 relative right-[12px]">
              {["1", "2", "3", "4"].map((day) => (
                <div
                  key={day}
                  className="px-3 py-2 rounded-md text-sm flex items-center gap-2"
                >
                  <span className="bg-[#F0F0F0] flex justify-center items-center text-xs h-[28px] w-[76px] rounded-[43px] font-semibold">
                    Day {day}
                  </span>
                  <span>Admire Big Ben, Buckingham Palace and St Paul’s Cathedral</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ending Date */}
          <div className="relative top-[50px]">
            <h3 className="font-semibold mb-1">Ending Date</h3>
            <p className="text-sm text-gray-600">12 July 2025</p>
          </div>
          <div className="h-[53px] bg-[#FFFFFF] shadow-md relative right-[65px] flex justify-center items-center w-[53px] rounded-full">
  <img src="/Vector (2).jpg" alt="" />
       </div>
</div>
          {/* Basic Info */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold mb-2">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
              <p className="md:flex md:flex-col">
                <strong>Full Name:</strong> Johnson Doe
              </p>
              <p className="md:flex md:flex-col">
                <strong>Nationality:</strong> Oman
              </p>
              <p className="md:flex md:flex-col">
                <strong>Email:</strong> johnson.doe@gmail.com
              </p>
              <p className="md:flex md:flex-col">
                <strong>Phone Number:</strong> +968 2457 2578
              </p>
            </div>
          </div>
        </div>

        {/* Price Details */}
        <div className="w-[414px] h-[267px] lg:w-1/3">
          <div className=" rounded-[14px] shadow-sm">
            <div className="bg-blue-50 p-4">
            <h3 className="font-semibold text-lg mb-4">Price Detail</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Adult x2</span>
                <span>$800</span>
              </div>
              <div className="flex justify-between">
                <span>Child x1</span>
                <span>$100</span>
              </div>
              <div className="flex justify-between">
                <span>Infants x2</span>
                <span>$200</span>
              </div>
            </div>
            </div>
            <div className="flex bg-white  p-4 justify-between font-bold text-lg">
              <span>Total</span>
              <span>$1,100.00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default ButtonFirst;
