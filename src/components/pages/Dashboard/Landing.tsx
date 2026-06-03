import React from "react";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import Topbar from "./Topbar";
import { useAuth } from "../../auth/AuthProvider";



const Landing = () => {
  // const {currentUser} = useAuth();
  return (
  
    <div className="min-h-screen w-full bg-gray-100 pl-64">
      {/* Sidebar */}
      {/* Hello {currentUser ? currentUser.email : "Guest"}! */}
      <Sidebar />

      {/* Main content */}
      <div className="min-h-screen w-full bg-gray-100 pl-10">

        {/* <h1 className="text-2xl font-bold mb-2">Easy Us Supermarket</h1>
        <p className="mb-6">
          Welcome to your dashboard.
        </p> */}

        {/* Fake content to test scroll */}
        <div className="h-[440vh] bg-white rounded shadow p-4">
          <Topbar/>
          {/* <Grid/> */}
          {/* <Settings/> */}
          <div className="p-4">
          <Outlet />  {/* Page content changes here */}
        </div>
        </div>
        
      </div>
    </div>
  );
};

export default Landing;
