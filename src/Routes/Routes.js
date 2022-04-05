import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Experience from "../Container/Experience/Experience";
import LandingPage from "../Container/LandingPage/LandingPage";
import LoginPage from "../Container/LoginPage/LoginPage";
import "../Components/Button/Button.css";
import Avatar from "../Container/Avatar/Avatar";
import LoadingScreen from "../Container/LoadingScreen/LoadingScreen";

function CustomRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />}></Route>
        <Route path="/experience" element={<Experience />}></Route>
        <Route path="/login" element={<LoginPage />}></Route>
        <Route path="/avatar" element={<Avatar />}></Route>
        <Route path="/loading" element={<LoadingScreen />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default CustomRoutes;
