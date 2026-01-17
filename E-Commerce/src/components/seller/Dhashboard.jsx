import React from "react";
const SellerDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <header className="flex justify-between items-center bg-white shadow-md p-4 rounded-md">
        <h1 className="text-2xl font-bold text-gray-700">Seller Dashboard</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          Add Product
        </button>
      </header>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white p-6 rounded-md shadow-md">
          <h2 className="text-lg font-semibold text-gray-600">Total Sales</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">$12,340</p>
        </div>
        <div className="bg-white p-6 rounded-md shadow-md">
          <h2 className="text-lg font-semibold text-gray-600">Orders</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">245</p>
        </div>
        <div className="bg-white p-6 rounded-md shadow-md">
          <h2 className="text-lg font-semibold text-gray-600">Products</h2>
          <p className="text-3xl font-bold text-purple-600 mt-2">58</p>
        </div>
      </section>

      {/* Recent Orders Table */}
      <section className="bg-white mt-6 p-6 rounded-md shadow-md">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Recent Orders</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-3">#1023</td>
              <td className="p-3">John Doe</td>
              <td className="p-3">$120</td>
              <td className="p-3 text-green-600">Completed</td>
            </tr>
            <tr className="border-b">
              <td className="p-3">#1024</td>
              <td className="p-3">Jane Smith</td>
              <td className="p-3">$85</td>
              <td className="p-3 text-yellow-600">Pending</td>
            </tr>
            <tr>
              <td className="p-3">#1025</td>
              <td className="p-3">Michael Lee</td>
              <td className="p-3">$200</td>
              <td className="p-3 text-red-600">Cancelled</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default SellerDashboard;