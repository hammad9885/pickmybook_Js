import React from 'react';

function DBFirstSection() {
  return (
    <div className="px-4 sm:px-6 md:px-[60px] lg:px-[139px] mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card No 1 */}
        <div className="bg-[#F1F7FF] rounded-[12px] p-4 h-[156px]">
          <div className="flex justify-between items-center mb-3">
            <img src="/plain.png" alt="plane" className="w-[48px] h-[48px]" />
            <h1 className="text-[#2563EB] text-[24px] font-semibold">1</h1>
          </div>
          <h1 className="text-[16px] font-medium text-[#111827]">Upcoming Trips</h1>
          <p className="text-[#6B7280] text-[14px]">Next: Dubai, Dec 15</p>
        </div>

        {/* Card No 2 */}
        <div className="bg-[#F9F4FF] rounded-[12px] p-4 h-[156px]">
          <div className="flex justify-between items-center mb-3">
            <img src="/book.png" alt="book" className="w-[48px] h-[48px]" />
            <h1 className="text-[#2563EB] text-[24px] font-semibold">2</h1>
          </div>
          <h1 className="text-[16px] font-medium text-[#111827]">Visa Applications</h1>
          <p className="text-[#6B7280] text-[14px]">In progress</p>
        </div>

        {/* Card No 3 */}
        <div className="bg-[#F4FDF7] rounded-[12px] p-4 h-[156px]">
          <div className="flex justify-between items-center mb-3">
            <img src="/cal.png" alt="calendar" className="w-[48px] h-[48px]" />
            <h1 className="text-[#2563EB] text-[24px] font-semibold">3</h1>
          </div>
          <h1 className="text-[16px] font-medium text-[#111827]">Holiday Bookings</h1>
          <p className="text-[#6B7280] text-[14px]">This year</p>
        </div>

        {/* Card No 4 */}
        <div className="bg-[#FFFBF6] rounded-[12px] p-4 h-[156px]">
          <div className="flex justify-between items-center mb-3">
            <img src="/saf.png" alt="insurance" className="w-[48px] h-[48px]" />
            <h1 className="text-[#16A34A] text-[14px] font-semibold">Active</h1>
          </div>
          <h1 className="text-[16px] font-medium text-[#111827]">Insurance Status</h1>
          <p className="text-[#6B7280] text-[14px]">Valid until Mar 2025</p>
        </div>
      </div>
    </div>
  );
}

export default DBFirstSection;
