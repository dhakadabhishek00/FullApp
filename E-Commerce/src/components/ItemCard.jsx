import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CardContext } from "../context/context";

const ItemCard = ({ product,iscard}) => {
   const HandleClick=()=>{
             navigate(`/aboutitem/${product.id}`,{
               state:{product}
      });           
   }
 const navigate = useNavigate();
const {handleAddToCart,handleremove,handleBuyNow}=useContext(CardContext);
  return (
    <div className={`relative bg-gray-200 rounded-2xl w-[250px] h-[360px] p-5 hover:bg-gray-300`} >
      <img src={product.images[0]} alt="img" className="w-full h-32 object-cover rounded-xl" onClick={HandleClick} />   
      <h2 className="mt-2 font-bold text-lg">{product.name}</h2>
      <p className="text-sm text-gray-600">{product.description}</p>
      <h5 className="mt-1 font-semibold">{product.rating} ⭐⭐⭐⭐</h5>
      <h1 className="text-xl font-bold">₹ {product.price}</h1>

      <div className="absolute bottom-3 flex space-x-2">
       {!iscard ? <button 
          onClick={()=>handleAddToCart(product)}
         className="rounded-xl bg-gray-400 px-3 py-1 hover:bg-gray-700 text-white">
          Add to cart
        </button>:
       <button 
          onClick={()=>handleremove(product)}
         className="rounded-xl bg-gray-400 px-3 py-1 hover:bg-gray-700 text-white">
          remove
        </button>} 
        <button
          onClick={()=>handleBuyNow(product)}
          className="rounded-xl bg-gray-400 px-3 py-1 hover:bg-gray-700 text-white"
        >
          Buy
        </button>
      </div>
    </div>
  );
};

export default ItemCard;