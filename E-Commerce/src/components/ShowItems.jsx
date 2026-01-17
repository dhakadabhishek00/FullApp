import React from "react";
import ItemCard from "./ItemCard";
import { useParams } from "react-router-dom";

const ShowItems=({products})=>{
        const { type } = useParams();
const newproducts=products.filter((product)=>{
      if(!type) return true;
       return product.category==type;
})
const size=newproducts.length;
         return (
           <>
            <div  className="flex flex-wrap  gap-1 m-2 justify-center ">
                  {
              size!=0 ?
               newproducts.map((product)=>
                  <li key={product._id} className="list-none p-0 m-0">
                  <ItemCard product={product} iscard={false}></ItemCard>
                  </li>
                  )
                  :"no product found"
                  } 
            </div>
           </>
         );
}

export default ShowItems;