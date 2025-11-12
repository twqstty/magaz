import React, { useState } from "react";
import "./Header.css";

const Header = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  return (
    <header className="header">
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Найти товары" 
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>
    </header>
  );
};

export default Header;