import React,{useContext} from "react";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { CardContext } from "../context/context";

const AboutItem=()=>{
     const Location=useLocation();
     const {product}=Location.state ||[];
      const [mainImage, setMainImage] = useState(product.images[0]);


const {handleAddToCart,handleBuyNow}=useContext(CardContext);
  

  return (
    <>
    <div className="max-w-3xl mx-auto p-6 bg-white border rounded-lg shadow-md">
      {/* Product Images */}
      <div className="flex flex-col items-center">
        <img
          src={mainImage}
          alt={product.name}
          className="w-full h-80 object-cover rounded-md"
        />
        <div className="flex gap-2 mt-4">
          {product.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Thumbnail ${index}`}
              className={`w-20 h-20 object-cover rounded cursor-pointer border ${
                mainImage === img ? "border-blue-500" : "border-gray-300"
              }`}
              onClick={() => setMainImage(img)}
            />
          ))}
        </div>
      </div>

      {/* Product Info */}
      <h2 className="text-2xl font-bold mt-6">{product.name}</h2>
      <p className="text-gray-600 mt-2">{product.description}</p>
      <p className="text-xl font-semibold text-blue-600 mt-2">₹{product.price}</p>

      {/* Rating */}
      <div className="flex items-center mt-2">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className="text-yellow-400 text-xl">
            {i < Math.floor(product.rating) ? "★" : "☆"}
          </span>
        ))}
        <span className="ml-2 text-gray-600">({product.rating})</span>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={()=>handleAddToCart(product)}
          className="flex-1 bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600"
        >
          Add to Cart
        </button>
        <button
          onClick={()=>handleBuyNow(product)}
          className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-600"
        >
          Buy Now
        </button>
      </div>
    </div>

  
         </>
      );
}

export default AboutItem;