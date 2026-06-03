import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../../../firebase/Firebase";

const Topbar = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("there");

  useEffect(() => {
    const fetchName = async () => {
      const user = auth.currentUser;
      if (!user) return;
      try {
        const snap = await getDoc(doc(db, "supermarkets", user.uid));
        if (snap.exists()) {
          const data = snap.data();
          // Use first word of supermarket name as greeting name
          const firstName = (data.supermarketname || "").split(" ")[0];
          setName(firstName || "there");
        }
      } catch (err) {
        console.error("Failed to fetch name:", err);
      }
    };
    fetchName();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const getFormattedDate = () => {
    return new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month:   "short",
      day:     "numeric",
      year:    "numeric",
    });
  };

  return (
    <div className="border-b border-gray-200 px-6 py-4 mb-6 bg-white">
      <div className="flex items-center justify-between">

        {/* Greeting */}
        <div>
          <p className="text-sm font-semibold text-gray-800">
            {getGreeting()}, {name} 👋
          </p>
          <p className="text-xs text-gray-500 mt-0.5">
            {getFormattedDate()}
          </p>
        </div>

        {/* Upload button */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate("/landing/uploaddata")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-500 hover:bg-violet-600 text-white text-sm font-medium transition shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
          >
            <span className="w-5 h-5 flex items-center justify-center rounded-full bg-white/20 text-white text-lg leading-none">
              +
            </span>
            Upload
          </button>
        </div>

      </div>
    </div>
  );
};

export default Topbar;