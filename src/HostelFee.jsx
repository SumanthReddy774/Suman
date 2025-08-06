import { useState } from "react";

const HostelFee = () => {
  const [isPaid, setIsPaid] = useState(false);

  const hostelFees = [
    { label: "Room Rent", amount: 15000 },
    { label: "Electricity Charges", amount: 3000 },
    { label: "Water Charges", amount: 1000 },
    { label: "Maintenance", amount: 1000 },
  ];

  const total = hostelFees.reduce((sum, item) => sum + item.amount, 0);

  const handlePayment = () => {
    setIsPaid(true);
    // Normally you'd send this to a backend or payment gateway
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-blue-900 mb-4">🏠 Hostel Fee Payment</h2>
      <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-2xl">
        <table className="w-full mb-6 border border-gray-200">
          <thead className="bg-blue-100">
            <tr>
              <th className="text-left px-4 py-2 border border-gray-300">Fee Type</th>
              <th className="text-right px-4 py-2 border border-gray-300">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            {hostelFees.map((fee, index) => (
              <tr key={index} className="even:bg-gray-50">
                <td className="px-4 py-2 border border-gray-200">{fee.label}</td>
                <td className="px-4 py-2 border border-gray-200 text-right">₹{fee.amount}</td>
              </tr>
            ))}
            <tr className="font-bold bg-gray-100">
              <td className="px-4 py-2 border border-gray-300">Total</td>
              <td className="px-4 py-2 border border-gray-300 text-right">₹{total}</td>
            </tr>
          </tbody>
        </table>

        {isPaid ? (
          <div className="text-green-600 font-semibold text-center">✅ Hostel Fee Paid Successfully!</div>
        ) : (
          <button
            onClick={handlePayment}
            className="bg-green-600 hover:bg-pink-700 text-white px-6 py-2 rounded w-full"
          >
            Pay Hostel Fee
          </button>
        )}
      </div>
    </div>
  );
};

export default HostelFee;
