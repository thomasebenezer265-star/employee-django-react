import { useEffect, useState } from "react";
import axios from "axios";
import EmployeeCard from "./EmployeeCard";



const API_URL = "http://127.0.0.1:8000/api/employee/";

function EmployeeList() {
  const [employee, setEmployee] = useState([]);

  const fetchEmployee = async () => {
    const res = await axios.get(API_URL);
    setEmployee(res.data);
  };

  useEffect(() => {
    fetchEmployee();
  }, []);

  const deleteEmployee = async (id) => {
    await axios.delete(`${API_URL}${id}/`);
    fetchEmployee();
  };

  return (
    <div className="row">
      {employee.map(emp => (
        <div className="col-md-4 mb-4" key={emp.id}>
          <EmployeeCard
            employee={emp}
            onDelete={deleteEmployee}
          />
        </div>
      ))}
    </div>
  );
}

export default EmployeeList;