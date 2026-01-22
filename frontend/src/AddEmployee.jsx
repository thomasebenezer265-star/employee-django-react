import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://127.0.0.1:8000/api/employee/";

function AddEmployee() {
  const [name, setName] = useState("");
  const [companyname, setCompanyname] = useState("");
  const [department, setDepartment] = useState("");
  const [yearsofexperience, setYearsofexperience] = useState("");
  const [position, setPosition] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API_URL, { name, companyname, department, yearsofexperience, position });
    navigate("/");
  };

  return (
    <form className="card p-4" onSubmit={handleSubmit}>
      <h4>Add Employee</h4>

      <input className="form-control mb-2"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input className="form-control mb-2"
        placeholder="Company Name"
        value={companyname}
        onChange={e => setCompanyname(e.target.value)}
      />
      <input className="form-control mb-2"
        placeholder="Department"
        value={department}
        onChange={e => setDepartment(e.target.value)}
      />
      <input className="form-control mb-2"
        placeholder="Years of Experience"
        value={yearsofexperience}
        onChange={e => setYearsofexperience(e.target.value)}
      />
       <textarea className="form-control mb-2"
        placeholder="Position"
        value={position}
        onChange={e => setPosition(e.target.value)}
      />


      <button className="btn btn-success">Save</button>
    </form>
  );
}

export default AddEmployee
