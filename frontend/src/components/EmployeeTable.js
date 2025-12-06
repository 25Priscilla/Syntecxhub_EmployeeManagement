import { Link } from "react-router-dom";
import { FiEdit, FiTrash2 } from "react-icons/fi";

function EmployeeTable({ employees, onDelete }) {
  return (
    <table className="employee-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Department</th>
          <th>Salary</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {employees.map((emp) => (
          <tr key={emp._id}>
            <td>{emp.name}</td>
            <td>{emp.email}</td>
            <td>{emp.role}</td>
            <td>{emp.department}</td>
            <td>₹{emp.salary}</td>

            <td className="action-btns">
              <Link to={`/edit/${emp._id}`} className="btn-edit">
                <FiEdit />
              </Link>

              <button className="btn-delete" onClick={() => onDelete(emp._id)}>
                <FiTrash2 />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EmployeeTable;
