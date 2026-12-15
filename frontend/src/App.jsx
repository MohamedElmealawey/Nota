import React, { useContext } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import NavBar from "./components/NavBar";
import SideBar from "./components/SideBar";
import Completed from "./pages/Completed";
import AllTasks from "./pages/AllTasks";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import { AuthContext } from "./context/AuthContext";
import ForgetPass from "./pages/ForgetPass";
import ResetPassword from "./pages/ResetPassword";

const App = () => {
  const { token } = useContext(AuthContext);

  return (
    <div className="w-full h-screen overflow-hidden">
      <div className="w-full h-full flex bg-[#E5E7EB]">
        {token && <SideBar />}
        <div className={`flex flex-col h-full ${token ? "w-[calc(100%-255px)]" : "w-full"}`}>
          {token && <NavBar />}
          <main className="flex-1 overflow-y-auto p-4">
            <Routes>
              <Route element={<PublicRoute />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forget-password" element={<ForgetPass/>}/>                
                <Route path="/reset-password" element={<ResetPassword/>}/>
              </Route>

              <Route element={<ProtectedRoute />}>
                <Route path="/" element={<Home />} />
                <Route path="/all-tasks" element={<AllTasks />} />
                <Route path="/completed" element={<Completed />} />
              </Route>
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;