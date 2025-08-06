import { useState } from "react";

const TuitionFee = () => {
  const [isPaid, setIsPaid] = useState(false);

  const handlePayment = () => {
    // Simulate payment success
    setIsPaid(true);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-blue-800 mb-4">Tuition Fee Details</h2>

      <div className="space-y-4 text-gray-700">
        <div className="flex justify-between">
          <span className="font-medium">Student Name:</span>
          <span>{localStorage.getItem("studentUsername") || "Student"}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium">Semester:</span>
          <span>6th</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium">Tuition Fee:</span>
          <span>₹ 35,000</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium">Due Date:</span>
          <span>30th June 2025</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium">Payment Status:</span>
          <span className={isPaid ? "text-green-600 font-semibold" : "text-red-500 font-semibold"}>
            {isPaid ? "Paid" : "Pending"}
          </span>
        </div>
      </div>

      <div className="mt-6">
        {!isPaid ? (
          <button
            onClick={handlePayment}
            className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded shadow"
          >
            Pay Now
          </button>
        ) : (
          <div className="text-green-700 font-semibold mt-4">
            ✅ Tuition Fee Paid Successfully!
          </div>
        )}
      </div>
    </div>
  );
};

export default TuitionFee;
