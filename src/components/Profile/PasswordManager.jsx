import React, { useState } from 'react';

const PasswordManager = () => {
  const [activeTab, setActiveTab] = useState('change');

  const renderOTPInputs = () => {
    return (
      <div className="flex space-x-2 mb-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <input
            key={i}
            type="text"
            maxLength={1}
            className="w-10 h-10 border border-gray-300 rounded-md text-center text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        ))}
        <button className="text-blue-600 text-sm ml-2 hover:underline">Send Code</button>
      </div>
    );
  };

  return (
    <div className="max-w-xl md:mx-[150px] p-4">
      {/* Tabs */}
      <div className="flex space-x-2 mb-6">
        <button
          onClick={() => setActiveTab('change')}
          className={`px-4 py-2 rounded-md text-white text-sm ${
            activeTab === 'change' ? 'bg-[#166295]' : 'bg-gray-200 text-black'
          }`}
        >
          Change Password
        </button>
        <button
          onClick={() => setActiveTab('reset')}
          className={`px-4 py-2 rounded-md text-white text-sm ${
            activeTab === 'reset' ? 'bg-[#166295]' : 'bg-[#F7F7F7] text-black'
          }`}
        >
          Reset Password
        </button>
      </div>

      {/* Change Password */}
      {activeTab === 'change' && (
        <div>
          <h2 className="text-lg font-semibold mb-4">Change Password</h2>

          <div className="mb-4">
            <label className="block text-sm mb-1">Current Password</label>
            <input
              type="password"
              placeholder="Enter Company Legal Name"
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm mb-1">New Password</label>
            <input
              type="password"
              placeholder="Enter Country"
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm mb-1">Confirm Password</label>
            <input
              type="password"
              placeholder="Enter Trade License No."
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>

          <div className="flex space-x-4">
            <button className="bg-gray-300 text-black px-4 py-2 rounded-md text-sm">
              Change Password
            </button>
            <button className="bg-[#166295] text-white px-4 py-2 rounded-md text-sm">
              Reset Password
            </button>
          </div>
        </div>
      )}

      {/* Reset Password */}
      {activeTab === 'reset' && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-4">Reset Password</h2>
          <p className="text-sm mb-2 text-gray-600">
            We've sent a verification code to your registered number. Please enter the OTP below to
            reset your password.
          </p>

          {renderOTPInputs()}

          <div className="mb-4">
            <label className="block text-sm mb-1">New Password</label>
            <input
              type="password"
              placeholder="Enter Country"
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm mb-1">Confirm Password</label>
            <input
              type="password"
              placeholder="Enter Trade License No."
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PasswordManager;
