import React from 'react';

const bil = [
  {
    id: 1,
    image: '/div.png',
    name: 'Dubai booking confirmed',
    text: 'Your booking for Dubai has been confirmed. Check your email for details.',
    span: 'Booking Reference : HYR254790014',
    p: '2 hours ago',
  },
  {
    id: 2,
    image: '/div (1).png',
    name: 'Visa application update',
    text: 'Your UAE visa application is being processed. Expected completion: Dec 10.',
    span: 'Booking Reference : HYR254790014',
    p: '1 day ago',
  },
  {
    id: 3,
    image: '/div (2).png',
    name: 'Insurance renewal reminder',
    text: 'Your travel insurance expires in 90 days. Renew now for continuous coverage.',
    span: 'Booking Reference : HYR254790014',
    p: '3 days ago',
  },
];

function DBFive() {
  return (
    <div className="px-4 md:px-[149px] my-[40px]">
      <h1 className="font-medium text-[18px] md:text-[20px] text-[#111827] mb-6">
        Recent Notifications
      </h1>

      <div className="bg-white shadow-md rounded-md overflow-hidden p-4 md:p-[40px]">
        {bil.map((i) => (
          <div
            key={i.id}
            className="flex gap-3 items-start py-[20px] border-b border-gray-100 last:border-none"
          >
            <img src={i.image} alt="notification" className="h-8 w-8 object-cover" />

            <div className="flex flex-col">
              <h2 className="text-[14px] text-[#111827] font-[Helvetica Neue] font-normal">
                {i.name}
              </h2>
              <p className="text-[12px] text-[#6B7280] font-[Helvetica Neue]">{i.text}</p>
              <span className="text-[9px] text-[#9CA3AF] mt-1">{i.p}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DBFive;
