import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";
import EmployeeForm from "../components/EmployeeForm";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState({});

  const loadData = async () => {
    const res = await api.get("/employees");
    const emp = res.data.find((e) => e._id === id);
    setData(emp);
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.put(`/employees/${id}`, data);
    navigate("/");
  };

  return (
    <div>
      <h2>Edit Employee</h2>
      <EmployeeForm
        data={data}
        setData={setData}
        handleSubmit={handleSubmit}
        submitText="Update Employee"
      />
    </div>
  );
}

export default EditEmployee;
