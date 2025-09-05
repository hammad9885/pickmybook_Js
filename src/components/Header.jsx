import React from 'react'
function Header() {

  return (
    <>
    

      {/* Cover Section */}
    <div className="relative h-auto md:h-80 bg-cover bg-center rounded-b-xl">
  <img
    src="/background.png"
    alt="cover"
    className="rounded-b-[30px] md:rounded-b-[46px] h-[250px] md:h-[392px] w-full object-cover"
  />

  {/* Text Overlay */}
  <div className="absolute inset-0 px-4 md:mx-[149px] flex items-start justify-between text-white">
    <div className="text-start mt-[20px]">
      <h1 className="text-[22px] md:text-[36px] text-white font-[Helvetica Neue] font-bold">
        Welcome Back Sarah Johnson!
      </h1>
      <p className="text-sm mt-1 md:mt-2">Here's a quick look at your travel activity.</p>
    </div>
  </div>

  {/* Upload Button */}
  <button className="absolute sm:w-[170px] md:w-[200px] left-4 md:left-auto md:mx-[149px] right-4 bottom-[-25px] md:bottom-[-50px] flex items-center gap-2 text-[13px] md:text-[15px] px-3 py-1.5 md:px-4 md:py-2 bg-[#106999] text-white rounded hover:bg-gray-200">
    <img src="/cam.png" className="h-[15px] md:h-[17px]" alt="" />
    Upload Cover Photo
  </button>
</div>



      {/* Profile Section */}
      <div className="-mt-16 relative z-[100] flex flex-col sm:flex-row items-center sm:items-start px-4 sm:px-8 lg:mx-[100px] gap-4 sm:gap-8">
  {/* Profile Image */}
  <div className="relative">
    <img
      src="/profile.png"
      alt="profile"
      className="w-[180px] h-[180px] sm:w-[257px] sm:h-[257px] object-cover rounded-full border-4 border-white shadow-md"
    />
    <div className="h-[29px] w-[29px] md:bottom-[30px] md:right-[15px] flex justify-center items-center absolute bottom-2 right-2 rounded-full bg-[#FFFFFF] shadow">
      <img src="/camr.png" alt="camera" className="h-[16px] w-[16px]" />
    </div>
  </div>

  {/* Profile Details */}
  <div className="text-center md:mt-[145px] sm:text-left mt-4 sm:mt-[112px]">
    <div className="flex justify-center sm:justify-start items-center">
      <h2 className="text-[18px] sm:text-xl font-bold">Sarah Johnson</h2>
      <img
        src="/edit.png"
        className="w-[13px] h-[13px] ml-2 sm:ml-[15px] mt-1"
        alt="edit"
      />
    </div>

    <div className="flex justify-center sm:justify-start items-center gap-2 mt-1">
      <img src="/usa.png" className="w-4 h-4 rounded-full" alt="flag" />
      <p className="text-sm text-gray-500">United States of America</p>
    </div>
  </div>
</div>

  

        </>
    )
}
export default Header;