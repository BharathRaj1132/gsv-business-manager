import { NavLink } from "react-router-dom";
import menuItems from "../../utils/menuItems";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>GSV Ledger</h2>
        <p>Business ERP</p>
      </div>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "active" : ""
              }
            >
              <Icon />

              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;