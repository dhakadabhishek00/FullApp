import React,{useContext} from "react";
import ItemCard from "./ItemCard";
import { CardContext } from "../context/context";
import { useEffect } from "react";
import { useState } from "react";
import Loader from "./Loader";
const Mycard=()=>{  
const {token,card,setcard}=useContext(CardContext);
const [loader,setloder]=useState(false);
useEffect(()=>{
     const controller = new AbortController();
     const signal = controller.signal;
   const fetchcards=async() => {   
    try{
       setloder(true);
      const res = await fetch("http://localhost:5000/getcards",{
            method: "get",
            headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },signal
      });
      const data = await res.json();
      setcard(data);
      setloder(false);
    }
    catch(err){
         setloder(false);
         console.log(err);
    }
  }
  fetchcards();
  return ()=>{
       controller.abort();
  }
},[]);

if(loader){
     return <><Loader/></>
}

         return (
           <>
            <div  className="flex flex-wrap  gap-1 m-2 justify-center ">
               {
                card.length===0 && <h1>NO card yet</h1>
               }
                  {
                  card.map((product)=>
                  <li key={product._id} className="list-none p-0 m-0">
                  <ItemCard product={product} iscard={true}></ItemCard>
                  </li>
                  )
                  }
                 
            </div>
           
           </>
         );
}

export default Mycard;