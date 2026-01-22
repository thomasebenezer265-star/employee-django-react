import { Routes, Route } from "react-router-dom";

import EmployeeList from "./EmployeeList";
import EditEmployee from "./EditEmployee";
import AddEmployee from "./AddEmployee";
import Navbar from "./Navbar";

function App() {
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/add" element={<AddEmployee />} />
          <Route path="/edit/:id" element={<EditEmployee />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
