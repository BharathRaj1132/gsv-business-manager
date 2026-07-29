import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

import "./businessLoadDetails.css";

import BusinessLoadCustomerForm from "../../components/BusinessLoadCustomers/BusinessLoadCustomerForm";

import OverviewCards from "../../components/BusinessLoadDetails/OverviewCards";
import CustomersTab from "../../components/BusinessLoadDetails/CustomersTab";

import {
  getBusinessLoadCustomers,
  addCustomerToLoad,
  deleteCustomerFromLoad,
} from "../../services/businessLoadCustomerService";

function BusinessLoadDetails() {
  const { id } = useParams();

  const [customers, setCustomers] = useState([]);
  const [activeTab, setActiveTab] = useState("customers");
  const [openForm, setOpenForm] = useState(false);

  useEffect(() => {
    loadCustomers();
  }, [id]);

  async function loadCustomers() {
    try {
      const data = await getBusinessLoadCustomers(id);

      setCustomers(data);
    } catch (error) {
      console.error(error);
      toast.error("Unable to load customers");
    }
  }

  async function handleSave(customer) {
    try {
      await addCustomerToLoad(customer);

      toast.success("Customer Added Successfully");

      setOpenForm(false);

      loadCustomers();
    } catch (error) {
      console.error(error);
      toast.error("Unable to add customer");
    }
  }

  async function handleDeleteCustomer(customerId) {
    const ok = window.confirm(
      "Remove this customer from this Business Load?"
    );

    if (!ok) return;

    try {
      await deleteCustomerFromLoad(customerId);

      toast.success("Customer Removed");

      loadCustomers();
    } catch (error) {
      console.error(error);
      toast.error("Unable to remove customer");
    }
  }

  return (
    <div className="business-load-details">

      <div className="details-header">
        <div>
          <h1>Business Load</h1>
          <p>Manage complete business load</p>
        </div>
      </div>

      <OverviewCards customers={customers} />

      <div className="details-tabs">

        <button
          className={activeTab === "overview" ? "active" : ""}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>

        <button
          className={activeTab === "customers" ? "active" : ""}
          onClick={() => setActiveTab("customers")}
        >
          Customers
        </button>

        <button disabled>
          Payments
        </button>

        <button disabled>
          Expenses
        </button>

        <button disabled>
          Reports
        </button>

      </div>

      {activeTab === "overview" && (
        <div className="coming-card">
          <h2>Overview Dashboard Coming Next</h2>
        </div>
      )}

      {activeTab === "customers" && (
        <CustomersTab
          customers={customers}
          onAddCustomer={() => setOpenForm(true)}
          onDeleteCustomer={handleDeleteCustomer}
        />
      )}

      <BusinessLoadCustomerForm
        open={openForm}
        businessLoadId={id}
        onClose={() => setOpenForm(false)}
        onSave={handleSave}
      />

    </div>
  );
}

export default BusinessLoadDetails;