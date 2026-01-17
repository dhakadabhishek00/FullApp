import React, { useContext, useEffect } from "react";

import { CardContext } from "../context/context";
import { useState } from "react";
import Loader from "./Loader";
import BoughtCards from "./BoughtCards";


const BuyItem=()=>{
  const [loader,setloder]=useState(false);
  const {token,buyproducts,setbuyproducts}=useContext(CardContext)
  useEffect(()=>{
    const controller=new AbortController();
    const signal=controller.signal;
        const fetchbuy = async () => {
      setloder(true);
      try {
        const data = await fetch("http://localhost:5000/getbuyitems", {
          method: "get",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },signal
        })
        
        const buydata = await data.json();
        setbuyproducts(buydata.data);   
         setloder(false);
      }
      catch (err) {
        setloder(false);
        alert(err);
      }
  return ()=>{
      controller.abort();
  }
    }
    fetchbuy();
  },[]);

  if(loader){
      return <><Loader/></>
  }
const size=buyproducts.length;
         return (
           <>
            <div  className="flex flex-wrap  gap-1 m-2 justify-center ">
                  {
              size!=0 ?
               buyproducts.map((product)=>
                  <li key={product._id} className="list-none p-3 m-0">
                  <BoughtCards  product={product} />
                  </li>
                  )
                  :"no product found"
                  } 
            </div>
           </>
         );
}

export default BuyItem;