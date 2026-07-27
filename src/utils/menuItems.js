import {
  FiHome,
  FiPackage,
  FiUsers,
  FiFileText,
  FiDollarSign,
  FiPieChart,
  FiBarChart2,
  FiSettings,
} from "react-icons/fi";

const menuItems = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: FiHome,
  },
  {
    title: "Trading Cycles",
    path: "/trading-cycles",
    icon: FiPackage,
  },
  {
    title: "Customers",
    path: "/customers",
    icon: FiUsers,
  },
  {
    title: "Invoices",
    path: "/invoices",
    icon: FiFileText,
  },
  {
    title: "Payments",
    path: "/payments",
    icon: FiDollarSign,
  },
  {
    title: "Reports",
    path: "/reports",
    icon: FiPieChart,
  },
  {
    title: "Analytics",
    path: "/analytics",
    icon: FiBarChart2,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: FiSettings,
  },
];

export default menuItems;