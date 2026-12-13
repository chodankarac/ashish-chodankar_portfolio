import React from "react";

const Navbar = () => {
  return (
    <header className="text-white border-b p-4 position-sticky">
      <div className="flex justify-between items-center">
        <span className="flex items-center justify-center gap-3 font-bold">
          <span className="w-9 h-9 border-r-10 flex items-center justify-center font-bold border bg-[#7DD3FC]">
            AC
          </span>
        </span>
        <div className="flex gap-2 items-center">
          <div className="text-white">Work</div>
          <div className="text-white">Skills</div>
          <div className="text-white">Experience</div>
          <div className="text-white">Education</div>
          <button className="text-white border p-1">Contact</button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
