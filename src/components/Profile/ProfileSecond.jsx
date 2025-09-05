import React from 'react';

function ProfileSecond() {
  return (
    <div className="px-4 sm:px-8 md:px-[150px] my-6">
      <h1 className="text-xl sm:text-2xl font-semibold text-[#242525] mb-6">
        Personal Information
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Enter Full Name"
            className="w-full border border-gray-300 rounded-[23px] px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter Email Address"
            className="w-full border border-gray-300 rounded-[23px] px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <input
            id="phone"
            type="text"
            placeholder="Enter Phone Number"
            className="w-full border border-gray-300 rounded-[23px] px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
            City
          </label>
          <input
            id="city"
            type="text"
            placeholder="Enter City"
            className="w-full border border-gray-300 rounded-[23px] px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
            Country
          </label>
          <input
            id="country"
            type="text"
            placeholder="Enter Country"
            className="w-full border border-gray-300 rounded-[23px] px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label htmlFor="zip" className="block text-sm font-medium text-gray-700 mb-1">
            ZIP Code
          </label>
          <input
            id="zip"
            type="text"
            placeholder="Enter ZIP Code"
            className="w-full border border-gray-300 rounded-[23px] px-3 py-2 text-sm"
          />
        </div>
      </div>

      <button className='text-[18px] h-[55px] w-[254px] rounded-[43px] flex justify-center items-center font-mediun text-[#7C7C7C] mt-[55px] bg-[#D1D1D1]'>Update Profile</button>
    </div>
  );
}

export default ProfileSecond;
