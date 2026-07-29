import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Payments from "./pages/Payments";
import Reports from "./pages/Reports";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Batches from "./pages/Batches";
import Expenses from "./pages/Expenses";
import Invoices from "./pages/Invoices";
import BusinessLoadDetails from "./pages/BusinessLoadDetails";
import CustomerLedger from "./pages/CustomerLedger";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Login />} />

      <Route element={<MainLayout />}>

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/trading-cycles" element={<Batches />} />

        <Route path="/customers" element={<Customers />} />

        <Route path="/payments" element={<Payments />} />

        <Route path="/reports" element={<Reports />} />

        <Route path="/analytics" element={<Analytics />} />

        <Route path="/settings" element={<Settings />} />

        <Route path="/expenses" element={<Expenses />} />

        <Route path="/invoices" element={<Invoices />} />

        <Route path="/business-load/:id" element={<BusinessLoadDetails />}/>
        
        <Route path="/ledger/:id" element={<CustomerLedger />}
/>

      </Route>

    </Routes>
  );
}

export default App;