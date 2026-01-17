import React from "react";
import { useNavigate } from "react-router-dom";
const product = {
  id: "P001",
  name: "Wireless Bluetooth Earbuds",
  category: "Electronics",
  price: 49.99,
  stock: 120,
  rating: 4.2,
  description: "Compact earbuds with noise cancellation and 20h battery life",
  images: [
    "https://picsum.photos/id/1010/600/400",
    "https://picsum.photos/id/1011/600/400",
    "https://picsum.photos/id/1012/600/400",
    "https://picsum.photos/id/1013/600/400",
    "https://picsum.photos/id/1014/600/400",
  ],
};

const SellerProductCard = () => {
  const navigate=useNavigate();
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow max-w-sm">
      {/* Product Image (first image as thumbnail) */}
      <img
        src={product.images[0]}
        alt={product.name}
        className="w-full h-48 object-cover"
      />

      {/* Product Info */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
        <p className="text-sm text-gray-500">{product.category}</p>
        <p className="text-gray-600 mt-1">${product.price}</p>
        <p className="text-sm text-gray-500 mt-1">Stock: {product.stock}</p>
        <p className="text-sm text-yellow-600 mt-1">⭐ {product.rating}</p>
        <p className="text-sm text-gray-700 mt-2">{product.description}</p>

        {/* Seller Actions */}
        <div className="flex gap-2 mt-4">
          <button className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700" onClick={()=>{
              
               navigate(`/Add Product`,{state:product});
          }}>
            Edit
          </button>
          <button className="flex-1 bg-red-600 text-white py-2 rounded-md hover:bg-red-700">
            Delete
          </button>
          <button className="flex-1 bg-green-600 text-white py-2 rounded-md hover:bg-green-700">
            Stats
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellerProductCard;