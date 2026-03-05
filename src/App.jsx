import React from "react";

export default function Student() {
  const subjects = [
    { name: "DDCA", percent: 82 },
    { name: "MATHS FOR AI", percent: 74 },
    { name: "ENGLISH", percent: 55 },
    { name: "DSA", percent: 91 },
    { name: "REACT", percent: 63 },
  ];

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HEADER SECTION */}
      <div className="bg-green-700 p-6 rounded-b-3xl shadow-md">

        <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-center text-white">
          KL ERP PORTAL
        </h1>

        <h2 className="mt-3 text-lg md:text-xl text-center text-white">
          Attendance Dashboard
        </h2>

        <hr className="border-t-2 border-gray-300 my-4" />

        <h3 className="mt-3 text-lg md:text-xl text-left text-white">
          Name: Prakhar Mishra
        </h3>

        <h3 className="mt-3 text-lg md:text-xl text-left text-white">
          Roll No: 2500080058
        </h3>

        <h3 className="mt-3 text-lg md:text-xl text-left text-white">
          Department: Artificial Intelligence and Data Science
        </h3>

      </div>

      {/* ATTENDANCE CARDS SECTION */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {subjects.map((sub, i) => (
          <div key={i} className="p-5 rounded-lg shadow bg-white">

            <h2 className="font-bold text-lg mb-2">{sub.name}</h2>

            <p className="mb-2 font-semibold">
              {sub.percent}% Attendance
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className={`h-4 rounded-full transition-all duration-700 ${
                  sub.percent > 75
                    ? "bg-green-500"
                    : sub.percent >= 60
                    ? "bg-yellow-400"
                    : "bg-red-500"
                }`}
                style={{ width: `${sub.percent}%` }}
              ></div>
            </div>

            {/* Remarks */}
            <p
              className={`mt-3 font-semibold ${
                sub.percent > 75
                  ? "text-green-600"
                  : sub.percent >= 60
                  ? "text-yellow-600"
                  : "text-red-600"
              }`}
            >
              {sub.percent > 75
                ? "Good Standing"
                : sub.percent >= 60
                ? "Attendance Warning"
                : "Critical - Improve Attendance"}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}