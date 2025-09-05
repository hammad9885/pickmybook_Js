
import React, { useState } from "react";

const bil = [
  {
    id: 1,
    image: "/div.png",
    name: "Dubai booking confirmed",
    text: "Your booking for Dubai has been confirmed. Check your email for details.",
    span: "Booking Reference : HYR254790014",
    p: "2 hours ago",
  },
   { id: 2,
    image: "/div (1).png",
    name: "Dubai booking confirmed",
    text: "Your booking for Dubai has been confirmed. Check your email for details.",
    span: "Booking Reference : HYR254790014",
    p: "2 hours ago",
  },
   { id: 3,
    image: "/div (2).png",
    name: "Dubai booking confirmed",
    text: "Your booking for Dubai has been confirmed. Check your email for details.",
    span: "Booking Reference : HYR254790014",
    p: "2 hours ago",
  },
   { id: 4,
    image: "/div (3).png",
    name: "Dubai booking confirmed",
    text: "Your booking for Dubai has been confirmed. Check your email for details.",
    span: "Booking Reference : HYR254790014",
    p: "2 hours ago",
  },
];
function TopHeader() {
    
  const [isNotificationsOpen, setNotificationsOpen] = useState(false);
  const [isUserDropdownOpen, setUserDropdownOpen] = useState(false);

    return (
        <>
              {/* Header */}
      <header className="flex items-center justify-between px-4 md:mx-[149px] md:px-6 md:py-4 bg-white h-[65px]">
  <div className="text-xl md:text-2xl font-bold bg-gradient-to-r from-[#66C6C0] to-[#005792] bg-clip-text text-transparent">
    Pickmybooking
  </div>

  <div className="relative flex gap-3 md:gap-4">
    {/* Notification Bell */}
    <button onClick={() => setNotificationsOpen(!isNotificationsOpen)}>
      <img src="/bil.png" className="relative top-[2px] h-[20px] w-[20px]" alt="Notifications" />
    </button>

    {/* Notification Dropdown */}
    {isNotificationsOpen && (
      <div className="absolute right-0 md:right-12 top-[40px] w-[90vw] max-w-[400px] h-[360px] bg-white shadow-md rounded-md overflow-hidden z-10">
        {bil.map((i) => (
          <div key={i.id} className="flex mt-[12px] mx-[17px] gap-[10px]">
            <img src={i.image} alt="" className="h-[32px] w-[32px]" />
            <div className="w-full">
              <h1 className="font-normal text-[14px] text-[#111827] font-[Helvetica Neue]">{i.name}</h1>
              <p className="text-[12px] text-[#6B7280] font-[Helvetica Neue]">{i.text}</p>
              <div className="flex justify-between text-[9px] mt-1">
                <span className="text-[#106999]">{i.span}</span>
                <span className="text-[#9CA3AF]">{i.p}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}

    {/* J Button */}
    <button
      className="w-8 h-8 rounded-full bg-[#106999] text-white flex items-center justify-center"
      onClick={() => setUserDropdownOpen(!isUserDropdownOpen)}
    >
      J
    </button>

    {/* User Dropdown */}
    {isUserDropdownOpen && (
      <div className="absolute right-0 top-[40px] w-[90vw] max-w-[259px] bg-white shadow-md rounded-md overflow-hidden z-10">
        <div className="bg-[#F5F5F5] h-[50px] w-[calc(100%-20px)] mx-auto mt-[20px] flex items-center px-3 rounded">
          <div className="w-8 h-8 rounded-full bg-[#106999] text-white flex items-center justify-center mr-2">
            J
          </div>
          <div className="text-[#106999]">
            Johnson Doe
            <br />
            <span className="text-xs text-gray-500">johnsondoe@gmail.com</span>
          </div>
        </div>
        <button className="w-full px-4 py-2 text-left flex items-center gap-2 border-t border-gray-100 text-sm hover:bg-gray-100 mt-2">
          <img src="/log_out.png" alt="logout" className="w-4 h-4" /> Log out
        </button>
      </div>
    )}
  </div>
</header>
        </>
    )
}
export default TopHeader;