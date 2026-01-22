import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">
        React CRUD
      </Link>

      <div>
        <Link className="btn btn-outline-light me-2" to="/">
          Employees
        </Link>
        <Link className="btn btn-success" to="/add">
          Add Employee
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;