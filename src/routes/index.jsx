import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/lab-tests" element={<div>Lab Tests Page</div>} />
    </Routes>
  );
};

export default AppRoutes;
