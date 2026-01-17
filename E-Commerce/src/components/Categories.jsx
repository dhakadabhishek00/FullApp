import React from "react";
import ItemCard from "./ItemCard";
import CategoryCard from "./CategoryCard";

const Categories=({products})=>{
         return (
           <>
            <div className="flex flex-wrap  gap-2 m-2 justify-center">
                  {
                  products.map((product)=>
                  <li key={product._id} className="list-none p-0 m-0 ">
                  <CategoryCard product={product}></CategoryCard></li>
                  )
                  } 
            </div>
           
           </>
         );
}

export default Categories;