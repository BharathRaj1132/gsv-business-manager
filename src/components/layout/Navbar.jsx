import {
  FiBell,
  FiMenu,
  FiSearch,
} from "react-icons/fi";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-left">

        <button className="menu-btn">
          <FiMenu />
        </button>

        <div className="search-box">

          <FiSearch />

          <input
            placeholder="Search customer..."
          />

        </div>

      </div>

      <div className="navbar-right">

        <select>

          <option>2026</option>

          <option>2025</option>

          <option>2024</option>

        </select>

        <button className="notification">

          <FiBell />

        </button>

        <div className="profile">

          BR

        </div>

      </div>
    </header>
  );
}

export default Navbar;