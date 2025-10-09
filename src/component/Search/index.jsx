import React from 'react';
import '../Search/style.css';
import { IoSearch } from 'react-icons/io5'; // Make sure you have installed react-icons

const Search = () => {
  return (
    <div className="searchBox w-[200%] h-[50px] bg-[#f7f7f7] border border-orange-400 rounded-[10px] relative">
      <input
        type="text"
        placeholder="Find your product here"
        className="w-full h-full px-4 py-2 rounded-[10px] outline-none placeholder-orange-500 focus:outline-none bg-inherit p-2 text-[15px]"
      />
      <button className="searchbutton !absolute top-[5px] right-[5px] z-50 text-black-500 text-xl min-w[35px] h-[35px] rounded-full">
        <IoSearch />
      </button>
    </div>
  );
};

export default Search;
