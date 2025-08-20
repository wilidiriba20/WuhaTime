import React from "react";
import logo from "../assets/logo.png"; // your logo path

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-teal-50 p-6">
      {/* Logo */}

      {/* Card */}
      <div className="card w-full max-w-md bg-white shadow-xl p-6">
        <div className="card-body text-center">
          <h1 className="text-4xl font-bold text-teal-600 mb-4">
            {" "}
            <i class="fas fa-water">WuhaTime</i>{" "}
          </h1>
          <p className="text-lg mb-4">
            WuhaTime helps you stay updated with your community’s{" "}
            <span className="font-semibold">water supply schedules</span>.
            Quickly check when water will be available in your area.
          </p>
          <p className="text-lg mb-6">
            If water doesn’t arrive on time, you can{" "}
            <span className="font-semibold">report issues instantly</span> so
            your community and service providers are notified.
          </p>

          {/* Buttons */}
          <div className="flex justify-center gap-4">
            <button className="btn btn-primary">Login</button>
            <button className="btn btn-secondary">Register</button>
          </div>
        </div>
      </div>
    </div>
  );
}
