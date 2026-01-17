import React from "react";
import { useNavigate } from "react-router-dom";
const CategoryCard = ({ product }) => {
   const navigate=useNavigate();
    const handleClick=()=>{
          navigate(`/categories/${product.category}`);
    }
  return (
    <div className="relative bg-gray-200 rounded-2xl w-[250px]  hover:bg-gray-300 m-1" onClick={handleClick}>
      <img src={product.images[0]} alt="img" className="w-full h-32 object-cover rounded-xl" />   
      <h1 className="mt-2 p-2 font-bold text-lg">{product.category}</h1>
    </div>
  );
};

export default CategoryCard;