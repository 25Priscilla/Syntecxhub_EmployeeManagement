import { useEffect, useState } from "react";
import api from "../api/api";
import EmployeeTable from "../components/EmployeeTable";

function Home() {
  const [employees, setEmployees] = useState([]);

  const loadData = async () => {
    const res = await api.get("/employees");
    setEmployees(res.data);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete employee?")) return;
    await api.delete(`/employees/${id}`);
    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h2>Employee List</h2>
      <EmployeeTable employees={employees} onDelete={handleDelete} />
    </div>
  );
}

export default Home;
