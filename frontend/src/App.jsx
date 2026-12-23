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
import Profile from "./pages/Profile";

const App = () => {
  const { token } = useContext(AuthContext);

  return (
    <div className="w-full h-dvh overflow-hidden">
      <div className="w-full h-full flex bg-[#E5E7EB]">
        {token && <SideBar />}

        <div className="flex flex-col flex-1 min-w-0 h-full">
          {token && (
            // left padding keeps the menu button off the navbar content
            <div className="shrink-0 bg-white pl-14 lg:pl-0">
              <NavBar />
            </div>
          )}

          <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
            <Routes>
              <Route element={<PublicRoute />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forget-password" element={<ForgetPass />} />
                <Route path="/reset-password" element={<ResetPassword />} />
              </Route>

              <Route element={<ProtectedRoute />}>
                <Route path="/" element={<Home />} />
                <Route path="/all-tasks" element={<AllTasks />} />
                <Route path="/completed" element={<Completed />} />
                <Route path="/profile/:id" element={<Profile/>}/>
              </Route>
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
