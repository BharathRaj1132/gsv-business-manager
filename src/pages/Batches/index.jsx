import { useEffect, useState } from "react";
import { FiPlus, FiSearch } from "react-icons/fi";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import "./batches.css";

import BusinessLoadForm from "../../components/BusinessLoad/BusinessLoadForm";

import {
  getBusinessLoads,
  addBusinessLoad,
} from "../../services/businessLoadService";

function Batches() {
  const [loads, setLoads] = useState([]);
  const [search, setSearch] = useState("");
  const [openForm, setOpenForm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadBusinessLoads();
  }, []);

  async function loadBusinessLoads() {
    try {
      const data = await getBusinessLoads();
      setLoads(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load Business Loads");
    }
  }

  async function handleSave(load) {
    try {
      await addBusinessLoad({
        ...load,
        investment: Number(load.investment || 0),
      });

      toast.success("Business Load Created Successfully");

      setOpenForm(false);

      await loadBusinessLoads();
    } catch (error) {
      console.error(error);
      toast.error("Unable to create Business Load");
    }
  }

  const filteredLoads = loads.filter((load) =>
    load.load_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="business-load-page">
      <div className="business-load-header">
        <div>
          <h1>Business Loads</h1>
          <p>Manage all your wholesale thinner loads</p>
        </div>

        <button
          className="create-load-btn"
          onClick={() => setOpenForm(true)}
        >
          <FiPlus />
          Create Business Load
        </button>
      </div>

      <div className="load-search">
        <FiSearch />

        <input
          type="text"
          placeholder="Search Business Load..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="load-table-card">
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Load Name</th>
              <th>Investment</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredLoads.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty">
                  No Business Loads Found
                </td>
              </tr>
            ) : (
              filteredLoads.map((load) => (
                <tr key={load.id}
                onClick={() => navigate(`/business-load/${load.id}`)}
  style={{ cursor: "pointer" }}>
                  <td>{load.load_code}</td>
                  <td>{load.load_name}</td>
                  <td>
                    ₹{" "}
                    {Number(load.investment || 0).toLocaleString("en-IN")}
                  </td>
                  <td>{load.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <BusinessLoadForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSave={handleSave}
      />
    </div>
  );
}

export default Batches;