// src/components/TutionFee.jsx
import React, { useState } from "react";

const TutionFee = () => {
  const [isPaid, setIsPaid] = useState(false);

  const tutionFeeAmount = 35000;

  const handlePayment = () => {
    setIsPaid(true);
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-blue-900 mb-4">💳 Tuition Fee Payment</h2>
      <div className="bg-white rounded-lg shadow-md p-6 max-w-xl">
        <table className="w-full mb-4 border border-gray-200">
          <thead className="bg-blue-100">
            <tr>
              <th className="text-left px-4 py-2 border border-gray-300">Description</th>
              <th className="text-right px-4 py-2 border border-gray-300">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-gray-50">
              <td className="px-4 py-2 border border-gray-200">Tuition Fee</td>
              <td className="px-4 py-2 border border-gray-200 text-right">₹{tutionFeeAmount}</td>
            </tr>
          </tbody>
        </table>

        {isPaid ? (
          <div className="text-green-600 font-semibold text-center">✅ Tuition Fee Paid!</div>
        ) : (
          <button
            onClick={handlePayment}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded w-full"
          >
            Pay Now
          </button>
        )}
      </div>
    </div>
  );
};

export default TutionFee;
