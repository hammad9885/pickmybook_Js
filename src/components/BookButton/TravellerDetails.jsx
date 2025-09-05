import React from "react";

const TravellerDetails = () => {
  const travellers = [
    { category: "Adult 1 ", p: "10+ yrs", name: "Johnson Doe", nationality: "Oman", dob: "12 Sep 1994" },
    { category: "Adult 2 ", p: "10+ yrs", name: "Johnson Doe", nationality: "Oman", dob: "12 Sep 1994" },
    { category: "Child 1 ", p: "2-10 yrs", name: "Johnson Doe", nationality: "Oman", dob: "12 Sep 1994" },
    { category: "Child 1 ", p: "2-10 yrs", name: "Johnson Doe", nationality: "Oman", dob: "12 Sep 1994" },
    { category: "Infant 2", p: "0-2 yrs", name: "Johnson Doe", nationality: "Oman", dob: "12 Sep 1994" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-[#32383A] text-[22px] font-bold mb-4">Traveller Details</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full rounded shadow-sm">
          <thead className="bg-[#F8F8F8] text-left rounded-[12px] text-sm font-medium">
            <tr className="rounded-[12px]">
              <th className="px-4 py-2">Age Category</th>
              <th className="px-4 py-2">Full Name</th>
              <th className="px-4 py-2">Nationality</th>
              <th className="px-4 py-2">Date of Birth</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700">
            {travellers.map((traveller, index) => (
              <tr key={index} className="border-t border-gray-100">
                <td className="px-4 text-[#000000] text-[15px] py-2 flex">{traveller.category} <p className="text-[12px] mt-[4px] ml-[10px] text-gray-200">{traveller.p}</p></td>
                <td className="px-4 text-[#000000] text-[15px] py-2">{traveller.name}</td>
                <td className="px-4 text-[#000000] text-[15px] py-2">{traveller.nationality}</td>
                <td className="px-4 text-[#000000] text-[15px] py-2">{traveller.dob}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TravellerDetails;
