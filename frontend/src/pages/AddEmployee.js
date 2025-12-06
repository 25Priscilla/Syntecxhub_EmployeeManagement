import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import EmployeeForm from "../components/EmployeeForm";

function AddEmployee() {
  const [data, setData] = useState({});
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/employees", data);
    navigate("/");
  };

  return (
    <div>
      <h2>Add Employee</h2>
      <EmployeeForm
        data={data}
        setData={setData}
        handleSubmit={handleSubmit}
        submitText="Add Employee"
      />
    </div>
  );
}

export default AddEmployee;
