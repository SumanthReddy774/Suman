import React, { useState } from "react";

const LibraryFee = () => {
  const [isPaid, setIsPaid] = useState(false);

  const handlePayment = () => {
    setIsPaid(true);
  };

  return (
    <div className="bg-white p-6 rounded shadow-md max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-800 mb-4">📚 Library Fee Payment</h2>

      <div className="space-y-4 text-gray-700">
        <p>
          <strong>Amount:</strong> ₹500
        </p>
        <p>
          <strong>Due Date:</strong> July 10, 2025
        </p>
        <p>
          <strong>Status:</strong>{" "}
          <span className={isPaid ? "text-green-600 font-semibold" : "text-red-500 font-semibold"}>
            {isPaid ? "Paid" : "Unpaid"}
          </span>
        </p>

        {!isPaid ? (
          <button
            onClick={handlePayment}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
          >
            Pay Now
          </button>
        ) : (
          <p className="text-green-700 font-semibold">✅ Library Fee Paid Successfully!</p>
        )}
      </div>
    </div>
  );
};

export default LibraryFee;
