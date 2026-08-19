import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./containers/Home";
import Users from "./containers/Users";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/users" element={<Users />}></Route>
    </Routes>
  );
}

export default AppRoutes;