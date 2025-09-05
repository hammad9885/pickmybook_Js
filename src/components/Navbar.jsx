import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'My Bookings', path: '/booking' },
    { name: 'Uploads & Reviews', path: '/upload' },
    { name: 'Profile & Settings', path: '/profile' },
  ];

  return (
    <nav className="w-full px-4 md:px-[149px] mt-6">
      <ul className="flex flex-wrap md:flex-nowrap gap-2 bg-[#F1F1F1] rounded-[6px] h-auto md:h-[40px] p-2 shadow-sm">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <li key={item.name}>
              <Link
                to={item.path}
                className={`py-2 px-6 rounded-[6px] font-[Helvetica Neue] font-semibold text-sm whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-[#106999] text-white'
                    : 'bg-[#F7F7F7] text-[#707070] hover:bg-[#106999] hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Navbar;
