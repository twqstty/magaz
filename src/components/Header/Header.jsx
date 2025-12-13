import React from "react";
import "./Header.css";

const Header = ({ setSearchActive, searchTerm, setSearchTerm }) => {
  const handleFocus = () => {
    setSearchActive(true);
  };

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <header className="header">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Найти товары"
          value={searchTerm}
          onFocus={handleFocus}
          onChange={handleChange}
        />
      </div>
    </header>
  );
};

export default Header;
