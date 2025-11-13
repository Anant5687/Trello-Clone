import React from 'react';
import Button from '../button';

const Header = () => {
  return (
    <div className="flex gap-4">
      <input
        autoFocus
        type="text"
        className="bg-[#FEFEFE] border border-solid border-black rounded-md p-1 outline-none text-black w-full"
        placeholder="Search..."
        id="input"
      />
      <Button ctaText={'Search'} id={'header-btn'} />
    </div>
  );
};

export default Header;
