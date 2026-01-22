import { useNavigate } from "react-router-dom";

function EmployeeCard({ employee, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="card shadow">
      <div className="card-body">
        <h5>{employee.name}</h5>
        <p>{employee.companyname}</p>
        <p>{employee.department}</p>
        <p>{employee.yearsofexperience}</p>
        <p>{employee.position}</p>

        <button
          className="btn btn-warning btn-sm me-2"
          onClick={() => navigate(`/edit/${employee.id}`)}
        >
          Edit
        </button>

        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(employee.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default EmployeeCard;
