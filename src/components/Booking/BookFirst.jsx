import React from 'react';

function BookFirst() {
  return (
    <div className="px-4 my-[50px] sm:px-8 md:px-[149px]">
      <h1 className="text-xl md:text-2xl font-semibold mb-2">My Bookings</h1>
      <p className="text-gray-600 text-sm mb-6">
        View and manage your holiday bookings in one place.
      </p>

      {/* Filter and Search Section */}
      <div className="flex flex-wrap gap-4 sm:items-center sm:justify-between">
        {/* Date Input */}
        <input
          type="date"
          className="border border-gray-200 rounded-md px-3 py-1 text-sm w-full sm:w-auto"
        />

        {/* Status Dropdown */}
        <select
          name="status"
          className="border border-gray-200 rounded-md px-3 py-1 text-sm w-full sm:w-auto"
        >
          <option value="">All Status</option>
          <option value="approved">Approved</option>
          <option value="pending">Pending</option>
        </select>

        {/* Module Dropdown */}
        <select
          name="module"
          className="border border-gray-200 rounded-md px-3 py-1 text-sm w-full sm:w-auto"
        >
          <option value="">All Modules</option>
          <option value="holiday">Holiday</option>
          <option value="flight">Flight</option>
        </select>

        {/* Reset Button */}
        <button className="flex items-center gap-2 border border-gray-200 rounded-md px-3 py-1 text-sm w-full sm:w-auto">
          <img src="/reset.png" alt="Reset" className="h-4 w-4" />
          Reset
        </button>

        {/* Search Box */}
        <div className="flex items-center border border-gray-200 rounded-full px-3 py-1 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search Bookings"
            className="outline-none text-sm w-full bg-transparent"
          />
          <img src="/search.png" alt="Search" className="h-4 w-4 ml-2" />
        </div>
      </div>
    </div>
  );
}

export default BookFirst;
