import React from "react";

const Dashboard = () => {
  return (
    <div className="flex flex-col items-center mt-10 space-y-6">
      <div className="flex space-x-4">
        <button className="bg-orange-500 text-white px-4 py-2 rounded shadow hover:bg-orange-600 hover:scale-105 hover:shadow-lg transition transform duration-200">
          Add New Demands
        </button>
        <button className="bg-orange-500 text-white px-4 py-2 rounded shadow hover:bg-orange-600 hover:scale-105 hover:shadow-lg transition transform duration-200">
          Demand Sheet
        </button>
        <button className="bg-orange-500 text-white px-4 py-2 rounded shadow hover:bg-orange-600 hover:scale-105 hover:shadow-lg transition transform duration-200">
          Profile Tracker
        </button>
        <button className="bg-orange-500 text-white px-4 py-2 rounded shadow hover:bg-orange-600 hover:scale-105 hover:shadow-lg transition transform duration-200">
          Onboarding Tracker
        </button>
      </div>


      <div className="flex space-x-4 mt-4">
        <button className="bg-orange-500 text-white px-4 py-2 rounded shadow hover:bg-orange-600 hover:scale-105 hover:shadow-lg transition transform duration-200">
          RDG Team <br /> (Demand View & Pool Resource)
        </button>
        <button className="bg-orange-500 text-white px-4 py-2 rounded shadow hover:bg-orange-600 hover:scale-105 hover:shadow-lg transition transform duration-200">
          TA Team <br /> (Demand View and L1 selects)
        </button>
      </div>

      <div className="mt-4">
        <button className="bg-orange-500 text-white px-4 py-2 rounded shadow hover:bg-orange-600 hover:scale-105 hover:shadow-lg transition transform duration-200">
          Reports
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
