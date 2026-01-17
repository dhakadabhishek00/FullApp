import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CardContext } from "../context/context";

const BoughtCards = ({ product }) => {
  const navigate = useNavigate();
  const { handleremove } = useContext(CardContext);

  // Local state to reflect status change immediately
  const [status, setStatus] = useState(product.status || "Purchased");

  const HandleClick = () => {
    navigate(`/aboutitem/${product.id}`, { state: { product } });
  };

  const handleCancel = async () => {
    try {
      await fetch(`/cancel/${product.id}`, { method: "PUT" });
      setStatus("Canceled");
      handleremove(product);
    } catch (err) {
      console.error("Failed to cancel purchase", err);
    }
  };

  return (
    <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 shadow-lg rounded-2xl w-[250px] h-[380px] p-5 hover:scale-105 transition-transform duration-200">
      
      {/* Purchased Badge */}
      <div className={`absolute top-3 right-3 px-2 py-1 rounded text-xs font-bold 
        ${status === "Canceled" ? "bg-red-500 text-white" : "bg-green-500 text-white"}`}>
        {status}
      </div>

      {/* Product Image */}
      <img
        src={product.images[0]}
        alt="img"
        className="w-full h-32 object-cover rounded-xl cursor-pointer"
        onClick={HandleClick}
      />

      {/* Product Info */}
      <h2 className="mt-2 font-bold text-lg">{product.name}</h2>
      <p className="text-sm text-gray-600">{product.description}</p>
      <h5 className="mt-1 font-semibold">{product.rating} ⭐⭐⭐⭐</h5>
      <h1 className="text-xl font-bold text-blue-600">₹ {product.price}</h1>

      {/* Buy Time */}
      <p className="flex items-center text-sm font-semibold text-gray-600 mt-2">
        Bought on:{" "}
        {new Date(product.buyTime).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric"
        })}
      </p>

      {/* Cancel Button */}
      {status !== "Canceled" && (
        <div className="absolute bottom-3 flex space-x-2">
          <button
            onClick={handleCancel}
            className="rounded-xl bg-red-500 px-3 py-1 hover:bg-red-700 text-white transition-colors duration-200"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default BoughtCards;