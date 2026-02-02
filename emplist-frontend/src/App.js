import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Summary from "./pages/Summary";
import EmployeeForm from "./pages/EmployeeForm";
import Empeditform from "./pages/Empeditform";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Summary />} />
        <Route path="/add" element={<EmployeeForm />} />
        {/* Route for editing a specific employee by ID */}
        <Route path="/edit/:id" element={<Empeditform />} />
      </Routes>
    </Router>
  );
}

export default App;