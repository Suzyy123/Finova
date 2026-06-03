import React, { useState, useEffect } from "react";

import { doc, getDoc, updateDoc } from "firebase/firestore";

import { deleteUser } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { doPasswordUpdate } from "../../../firebase/Auth";
import { auth, db } from "../../../firebase/Firebase";

const Settings = () => {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const [profile, setProfile] = useState({
    supermarketname: "",
    email: "",
    phone: "",
    address: "",
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const [emailNotifications, setEmailNotifications] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [profileMsg, setProfileMsg] = useState<string | null>(null);
  const [passwordMsg, setPasswordMsg] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // Load profile from Firestore
  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      try {
        const docRef = doc(db, "supermarkets", user.uid);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          const data = snap.data();
          setProfile({
            supermarketname: data.supermarketname || "",
            email: data.email || "",
            phone: data.phone || "",
            address: data.address || "",
          });
          setEmailNotifications(data.emailNotifications || false);
        }
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      }
    };
    fetchProfile();
  }, [user]);

  // Save profile to Firestore
  const handleProfileSave = async () => {
    if (!user) return;
    setProfileLoading(true);
    setProfileMsg(null);
    setProfileError(null);
    try {
      const docRef = doc(db, "supermarkets", user.uid);
      await updateDoc(docRef, {
        supermarketname: profile.supermarketname,
        phone: profile.phone,
        address: profile.address,
      });
      setProfileMsg("Profile updated successfully ✅");
    } catch (err: any) {
      setProfileError("Failed to update profile.");
      console.error(err);
    } finally {
      setProfileLoading(false);
    }
  };

  // Update password using Firebase
  const handlePasswordChange = async () => {
    if (!passwords.newPassword) {
      setPasswordError("Please enter a new password.");
      return;
    }
    if (passwords.newPassword.length < 6) {
      setPasswordError("Password must be at least 6 characters.");
      return;
    }
    setPasswordLoading(true);
    setPasswordMsg(null);
    setPasswordError(null);
    try {
      await doPasswordUpdate(passwords.newPassword);
      setPasswordMsg("Password updated successfully ✅");
      setPasswords({ currentPassword: "", newPassword: "" });
    } catch (err: any) {
      if (err.code === "auth/requires-recent-login") {
        setPasswordError("Please log out and log back in before changing your password.");
      } else {
        setPasswordError("Failed to update password.");
      }
      console.error(err);
    } finally {
      setPasswordLoading(false);
    }
  };

  // Save email notifications preference
  const handleNotificationToggle = async (val: boolean) => {
    setEmailNotifications(val);
    if (!user) return;
    try {
      const docRef = doc(db, "supermarkets", user.uid);
      await updateDoc(docRef, { emailNotifications: val });
    } catch (err) {
      console.error("Failed to update notification preference:", err);
    }
  };

  // Delete account
  const handleDeleteAccount = async () => {
    if (!user) return;
    const confirmed = window.confirm(
      "Are you sure you want to delete your account? This cannot be undone."
    );
    if (!confirmed) return;
    try {
      // Delete Firestore doc
      const docRef = doc(db, "supermarkets", user.uid);
      await updateDoc(docRef, { deleted: true }); // soft delete or use deleteDoc
      // Delete Firebase Auth user
      await deleteUser(user);
      navigate("/register");
    } catch (err: any) {
      if (err.code === "auth/requires-recent-login") {
        alert("Please log out and log back in before deleting your account.");
      } else {
        alert("Failed to delete account.");
      }
      console.error(err);
    }
  };

  return (
    <div className="p-4 max-w-3xl">
      <h1 className="text-lg font-bold mb-6">Settings</h1>

      {/* Profile */}
      <div className="bg-white border border-stone-300 rounded p-4 mb-4">
        <h2 className="font-semibold mb-4">Profile</h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm text-stone-500 mb-1 block">Supermarket Name</label>
            <input
              className="border border-stone-300 rounded px-3 py-2 text-sm w-full"
              placeholder="Supermarket name"
              value={profile.supermarketname}
              onChange={(e) => setProfile({ ...profile, supermarketname: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm text-stone-500 mb-1 block">Email</label>
            <input
              className="border border-stone-300 rounded px-3 py-2 text-sm w-full bg-stone-50 text-stone-400 cursor-not-allowed"
              placeholder="Email"
              value={profile.email}
              disabled
            />
          </div>
          <div>
            <label className="text-sm text-stone-500 mb-1 block">Phone</label>
            <input
              className="border border-stone-300 rounded px-3 py-2 text-sm w-full"
              placeholder="Phone"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm text-stone-500 mb-1 block">Address</label>
            <input
              className="border border-stone-300 rounded px-3 py-2 text-sm w-full"
              placeholder="Address"
              value={profile.address}
              onChange={(e) => setProfile({ ...profile, address: e.target.value })}
            />
          </div>
        </div>
        {profileMsg && <p className="text-green-600 text-sm mb-2">{profileMsg}</p>}
        {profileError && <p className="text-red-500 text-sm mb-2">{profileError}</p>}
        <button
          onClick={handleProfileSave}
          disabled={profileLoading}
          className="bg-violet-500 hover:bg-violet-600 disabled:opacity-50 text-white text-sm px-4 py-2 rounded transition"
        >
          {profileLoading ? "Saving..." : "Save Profile"}
        </button>
      </div>

      {/* Password */}
      <div className="bg-white border border-stone-300 rounded p-4 mb-4">
        <h2 className="font-semibold mb-4">Password</h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm text-stone-500 mb-1 block">Current Password</label>
            <input
              type="password"
              className="border border-stone-300 rounded px-3 py-2 text-sm w-full"
              placeholder="Current password"
              value={passwords.currentPassword}
              onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm text-stone-500 mb-1 block">New Password</label>
            <input
              type="password"
              className="border border-stone-300 rounded px-3 py-2 text-sm w-full"
              placeholder="New password"
              value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
            />
          </div>
        </div>
        {passwordMsg && <p className="text-green-600 text-sm mb-2">{passwordMsg}</p>}
        {passwordError && <p className="text-red-500 text-sm mb-2">{passwordError}</p>}
        <button
          onClick={handlePasswordChange}
          disabled={passwordLoading}
          className="bg-violet-500 hover:bg-violet-600 disabled:opacity-50 text-white text-sm px-4 py-2 rounded transition"
        >
          {passwordLoading ? "Updating..." : "Update Password"}
        </button>
      </div>

      {/* Preferences */}
      <div className="bg-white border border-stone-300 rounded p-4 mb-4 flex items-center justify-between">
        <div>
          <span className="text-sm font-medium">Email Notifications</span>
          <p className="text-xs text-stone-400 mt-0.5">Receive updates about your uploads and reports</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={emailNotifications}
            onChange={(e) => handleNotificationToggle(e.target.checked)}
          />
          <div className="w-10 h-6 bg-stone-200 peer-checked:bg-violet-500 rounded-full transition peer-focus:outline-none after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-4" />
        </label>
      </div>

      {/* Danger Zone */}
      <div className="bg-white border border-red-200 rounded p-4">
        <h2 className="font-semibold text-red-600 mb-1">Danger Zone</h2>
        <p className="text-xs text-stone-400 mb-3">
          Deleting your account is permanent and cannot be undone.
        </p>
        <button
          onClick={handleDeleteAccount}
          className="text-red-600 border border-red-300 hover:bg-red-50 text-sm font-semibold px-4 py-2 rounded transition"
        >
          Delete Account
        </button>
      </div>
    </div>
  );
};

export default Settings;