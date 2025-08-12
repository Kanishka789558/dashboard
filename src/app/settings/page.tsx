"use client";

import { useState } from "react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 space-y-8">
        {/* Header */}
        <div className="border-b pb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">⚙️ Settings</h1>
          <span className="text-sm text-gray-500">Last updated: 12 Aug 2025</span>
        </div>

        {/* Profile Settings */}
        <section>
          <h2 className="text-lg font-semibold mb-4">👤 Profile</h2>
          <div className="flex items-center space-x-4">
            <img
              src="https://i.pravatar.cc/100"
              alt="Profile"
              className="w-16 h-16 rounded-full border"
            />
            <div>
              <p className="font-semibold">Happy</p>
              <p className="text-sm text-gray-500">Happy013@gmail.com</p>
            </div>
          </div>
        </section>

        {/* Account Settings */}
        <section>
          <h2 className="text-lg font-semibold mb-4">🔐 Account</h2>
          <div className="space-y-3">
            <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
              Change Password
            </button>
            <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition">
              Delete Account
            </button>
          </div>
        </section>

        {/* Preferences */}
        <section>
          <h2 className="text-lg font-semibold mb-4">🎨 Preferences</h2>
          <div className="flex items-center justify-between border p-3 rounded-lg">
            <span>Dark Mode</span>
            <label className="inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only"
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
              />
              <div
                className={`w-10 h-5 rounded-full transition ${
                  darkMode ? "bg-green-500" : "bg-gray-300"
                }`}
              >
                <div
                  className={`h-5 w-5 bg-white rounded-full shadow transform transition ${
                    darkMode ? "translate-x-5" : ""
                  }`}
                ></div>
              </div>
            </label>
          </div>

          <div className="flex items-center justify-between border p-3 rounded-lg mt-3">
            <span>Email Notifications</span>
            <label className="inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only"
                checked={emailNotifications}
                onChange={() => setEmailNotifications(!emailNotifications)}
              />
              <div
                className={`w-10 h-5 rounded-full transition ${
                  emailNotifications ? "bg-green-500" : "bg-gray-300"
                }`}
              >
                <div
                  className={`h-5 w-5 bg-white rounded-full shadow transform transition ${
                    emailNotifications ? "translate-x-5" : ""
                  }`}
                ></div>
              </div>
            </label>
          </div>
        </section>

        {/* Save Button */}
        <div className="pt-4 border-t">
          <button className="w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
            💾 Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
