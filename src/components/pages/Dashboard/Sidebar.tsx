import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { doSignOut } from "../../../firebase/Auth";
import { auth, db } from "../../../firebase/Firebase";
import { doc, getDoc } from "firebase/firestore";

interface Profile {
  supermarketname: string;
  email: string;
}

interface MenuItemProps {
  label: string;
  icon: string;
  to: string;
  active?: boolean;
  danger?: boolean;
  onClick?: () => void;
}

const Sidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<Profile>({
    supermarketname: "",
    email: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      const user = auth.currentUser;
      if (!user) return;

      try {
        const snap = await getDoc(doc(db, "supermarkets", user.uid));
        if (snap.exists()) {
          const data = snap.data();
          setProfile({
            supermarketname: data.supermarketname || "Supermarket",
            email: data.email || user.email || "",
          });
        }
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = async () => {
    try {
      await doSignOut();
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Avatar initial
  const avatar =
    profile.supermarketname?.charAt(0).toUpperCase() || "S";

  return (
  <aside className="w-72 h-screen fixed top-0 left-0 bg-white border-r border-gray-200 px-6 py-6 overflow-y-auto shadow-sm">
    
    {/* Profile Section */}
    <div className="flex items-center gap-3 mb-10">
      <div className="w-11 h-10 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center font-semibold text-lg">
        {avatar}
      </div>
      <div className="overflow-hidden">
        <p className="font-semibold text-gray-800 leading-tight truncate">
          {profile.supermarketname || "Loading..."}
        </p>
        <p className="text-sm text-gray-500 truncate">
          {profile.email || ""}
        </p>
      </div>
    </div>

      {/* Menu */}
      <nav className="space-y-2 text-gray-700">
        <MenuItem
          label="Dashboard"
          icon="🏠"
          to="/landing/grid"
          active={location.pathname === "/landing/grid"}
        />
        <MenuItem
          label="Upload Data"
          icon="💼"
          to="/landing/uploaddata"
          active={location.pathname === "/landing/uploaddata"}
        />
        <MenuItem
          label="Reports"
          icon="💳"
          to="/landing/reports"
          active={location.pathname === "/landing/reports"}
        />
        <MenuItem
          label="AI Insights"
          icon="📄"
          to="/landing/ai-insights"
          active={location.pathname === "/landing/ai-insights"}
        />
        <MenuItem
          label="History"
          icon="📊"
          to="/landing/history"
          active={location.pathname === "/landing/history"}
        />
        <MenuItem
          label="Settings"
          icon="⚙️"
          to="/landing/settings"
          active={location.pathname === "/landing/settings"}
        />

        <div className="border-t border-gray-200 my-4" />

        <MenuItem
          label="Logout"
          icon="🚪"
          to="#"
          danger
          onClick={handleLogout}
        />
      </nav>
    </aside>
  );
};

const MenuItem: React.FC<MenuItemProps> = ({
  label,
  icon,
  to,
  active = false,
  danger = false,
  onClick,
}) => {
  const baseStyle =
    "flex items-center gap-4 px-4 py-3 rounded-xl text-base transition-all duration-200";

  const activeStyle =
    "bg-violet-100 text-violet-700 font-semibold shadow-sm";

  const dangerStyle =
    "text-red-600 hover:bg-red-50";

  const defaultStyle =
    "text-gray-700 hover:bg-gray-100 hover:text-gray-900";

  const classes = `${baseStyle} ${
    active ? activeStyle : danger ? dangerStyle : defaultStyle
  }`;

  // Prevent navigation when used for logout
  if (danger && onClick) {
    return (
      <button onClick={onClick} className={`w-full text-left ${classes}`}>
        <span className="text-xl">{icon}</span>
        <span>{label}</span>
      </button>
    );
  }

  return (
    <Link to={to} className={classes}>
      <span className="text-xl">{icon}</span>
      <span>{label}</span>
    </Link>
  );
};

export default Sidebar;