function EmployeeForm({ data, setData, submitText, handleSubmit }) {
  return (
    <form className="form-box" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Employee Name"
        name="name"
        required
        value={data.name || ""}
        onChange={(e) => setData({ ...data, name: e.target.value })}
      />

      <input
        type="email"
        placeholder="Email"
        name="email"
        required
        value={data.email || ""}
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />

      <input
        type="text"
        placeholder="Role"
        name="role"
        required
        value={data.role || ""}
        onChange={(e) => setData({ ...data, role: e.target.value })}
      />

      <input
        type="text"
        placeholder="Department"
        name="department"
        required
        value={data.department || ""}
        onChange={(e) => setData({ ...data, department: e.target.value })}
      />

      <input
        type="number"
        placeholder="Salary"
        name="salary"
        required
        value={data.salary || ""}
        onChange={(e) => setData({ ...data, salary: e.target.value })}
      />

      <button className="btn-primary">{submitText}</button>
    </form>
  );
}

export default EmployeeForm;
