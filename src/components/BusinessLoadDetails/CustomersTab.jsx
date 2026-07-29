import { FiPlus } from "react-icons/fi";
import BusinessLoadCustomersTable from "../BusinessLoadCustomers/BusinessLoadCustomersTable";
import "./customersTab.css";

function CustomersTab({
  customers,
  onAddCustomer,
  onDeleteCustomer,
}) {
  return (
    <div className="customers-tab">

      <div className="customers-toolbar">

        <div>
          <h2>Customers</h2>
          <p>
            Manage all customers in this Business Load
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={onAddCustomer}
        >
          <FiPlus />
          Add Customer
        </button>

      </div>

      <BusinessLoadCustomersTable
        customers={customers}
        onDeleteCustomer={onDeleteCustomer}
      />

    </div>
  );
}

export default CustomersTab;