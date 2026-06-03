import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Register from "./components/Register";
import Features from "./components/pages/Features";
import Contact from "./components/pages/Contact";
import Work from "./components/pages/Work";
import About from "./components/pages/AboutUs";
import Landing from "./components/pages/Dashboard/Landing";
import Home from "./components/pages/Home";
import  Settings  from "./components/pages/Dashboard/Settings";
import Grid from "./components/pages/Dashboard/Grid";
import UploadTransactions from "./components/transactions/UploadTransaction";
import Reports from "./components/pages/Dashboard/Reports";
import AI_Insights from "./components/pages/Dashboard/AI_Insights";
import History from "./components/pages/Dashboard/History";
import TestCharts from "./components/transactions/TestCharts";


function AppContent() {
  const location = useLocation();

  // hide navbar on login (and register if you want)
  const showNavbar =
  location.pathname === "/login" ||
  location.pathname === "/register" ||
  location.pathname === "/features" ||
  location.pathname === "/work" ||
  location.pathname === "/about" ||
  location.pathname === "/contact"||
  location.pathname === "/" 

  return (
    <>
      {showNavbar && <Navbar />}

      <div className="min-h-screen flex items-center justify-center">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/features" element={<Features />} />
          <Route path="/work" element={<Work />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* <Route path="/landing" element={<Landing/>}/> */}
          <Route path="*" element={<h1>404 Not Found</h1>} />
          <Route path="/" element={<Home/>}/>
          {/* Dashboard pages with Sidebar */}
        <Route path="/landing" element={<Landing />}>                  {/* /dashboard */}
          <Route path="/landing/settings" element={<Settings />} />   {/* /dashboard/settings */}
          <Route path="/landing/grid" element={<Grid/>} />   {/* /dashboard/accounts */}
          <Route path="/landing/uploaddata" element={<UploadTransactions />} />   {/* /dashboard/accounts */}
          <Route path="/landing/reports" element={<Reports />} />   {/* /dashboard/reports */}
          <Route path="/landing/ai-insights" element={<AI_Insights />} />   /dashboard/ai-insights
          <Route path="/landing/history" element={<History />} />   {/* /dashboard/history */}
          <Route path="/landing/testcharts" element={<TestCharts/>} /> 
          {/* Add more pages here: /dashboard/accounts, /dashboard/cards, etc. */}
        </Route>
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return <AppContent />;
}

