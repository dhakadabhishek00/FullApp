import React from "react";

export default function SearchBar() {
  const handleChange = (e) => {
    console.log("Searching:", e.target.value);
  };
  return (
    <div className="">
      <label
        htmlFor="search"
        className="flex items-center gap-2 border-2 border-gray-300 rounded-full px-4 py-2 focus-within:border-blue-500"
      >
        {/* Search Icon */}
        <span className="text-gray-400">🔍</span>

        {/* Input */}
        <input
          id="search"
          type="text"
          name="search"
          onChange={handleChange}
          placeholder="Search items"
          className="flex-1 bg-transparent outline-none placeholder-gray-400"
        />
      </label>
    </div>
  );
}