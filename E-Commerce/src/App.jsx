// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import { Routes, Route } from "react-router-dom";
import Signup from "./components/SignUp";
import { Children, useState, useEffect } from "react";
import ShowItems from "./components/ShowItems";
import Categories from "./components/Categories";
import ProfileCard from "./components/ProfileCard";
import AboutItem from "./components/AboutItem";
import { CardContext } from "./context/context";
import Mycard from "./components/Mycard";
import NotFound from "./components/NotFound";
import Dhashboard from "./components/seller/Dhashboard";
import SellerProductCard from "./components/seller/SellerProductCard";
import ProductForm from "./components/seller/ProductForm";
import { useNavigate, Navigate } from "react-router-dom";
import Loader from "./components/Loader";
import BuyItem from "./components/BuyItem";
function App() {
  const [token,settoken]=useState("");
  const [islogin, setlogin] = useState(false);
  const navigate = useNavigate();
  const [card, setcard] = useState([]);
  const [products, setproducts] = useState([]);
  const [buyproducts, setbuyproducts] = useState([]);
  
   const [loader,setloder]=useState(false);


  useEffect(()=>{
         const fetchtoken=()=>{
              const savedtoken = localStorage.getItem("jwt");
                 settoken(savedtoken);
                 if(savedtoken){
                    setlogin(true);
                 }
         }
         fetchtoken();
  },[]);

  useEffect(()=>{
         
  },[token])


useEffect(() => {
    const fetchData = async () => {
      try{
       setloder(true);
      
      const res = await fetch("http://localhost:5000/getallproducts");
      const data = await res.json();
      setloder(false);
      setproducts(data);
      }
      catch(err){
          alert(err);
          setloder(false);
      }
    };
    fetchData();
  },[token]);

  const handleLogout = () => {
    setlogin(false);
    setcard([]);
    setproducts([]);
    settoken("");
    localStorage.removeItem("jwt");
    navigate("/");
  };

  const handleLogin = async (form) => {
    console.log(form)
    try{
    const res = await fetch("http://localhost:5000/login", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    
    
     
      if (res.ok) {
        setlogin(true);
        localStorage.setItem("jwt", data.token);
        navigate("/");
      } else {
         navigate("/login",{state:res});
      }
    } catch (error) {
     navigate("/login",{state:error});
    }
  };

  const handleAddToCart =async (product) => {
    const form={id:product._id};
    
    await fetch("http://localhost:5000/addtocard", {
      method: "put",
      headers: {
        "Content-Type": "application/json",
         "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(form),
    });
    // const data=await res.json();
 
    const check=()=>{
             for(let a of card){
                 if(a.id==product.id)
                   return true;
             }
             return false;
    }
    if(check())return;
    const newcard = [...card, product];
    setcard(newcard);
  
  };
 

  const handleremove =async (product) => {
    const id=product._id;
      await fetch("http://localhost:5000/removefromcard", {
      method: "put",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({id}),
    });
    const newcard = card.filter((prod) => {
      return product._id != prod._id;
    });
    setcard(newcard);
  };
  const handleBuyNow = async (product) => {
     const date=new Date();
   

    try{
    const id=product._id;
     const res = await fetch("http://localhost:5000/buy", {
          method: "put",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body:JSON.stringify({id,date})
        })
        if(res.ok){
            //
        }
        if(!res.ok){
             alert("internal error");
        }
    
      }
      catch(err){
         alert(err);
      }
  };
  const handleSignup = async (form) => {
   try{
     const res = await fetch("http://localhost:5000/signup", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });
     if (!res.ok) {
       const errorData = await res.json();
      throw new Error(errorData.message || "Signup failed");
    }
    if(res.ok){
      navigate("/login");
    }
  }catch(err){
    alert(err.message); 
     return err.message;
  }   
  };



  if( loader){
      return <><Navbar islogin={islogin}></Navbar><Loader/></>
  }

 
  return (
    <>
      <CardContext.Provider
        value={{ card, setcard, handleAddToCart, handleremove, handleBuyNow ,token,buyproducts,setbuyproducts}}
      >
        <Navbar islogin={islogin}></Navbar>
        <Routes>
           <Route
              path="/profile"
              element={
                islogin ? (
                <div className="min-h-screen flex items-center justify-center bg-gray-100">
                  <ProfileCard handleLogout={handleLogout} />
                </div>):
               <Login handleLogin={handleLogin} />
              }
            />
         {islogin && <Route
            path="/card"
            element={<Mycard/> }
          />}
          <Route
            path="/Categories"
            element={<Categories products={products} />}
          />
          <Route
            path="/Categories/:type"
            element={<ShowItems products={products} />}
          />
          <Route path="/Orders" element={islogin ? <BuyItem/> :<Login handleLogin={handleLogin} /> } />
            <Route path="/Dashboard" element={<Dhashboard />} />
          
            <Route path="/products" element={<SellerProductCard />} />
          
         
            {/* <Route
              path="/Add Product"
              element={<ProductForm AddProduct={AddProduct} />}
            /> */}
          
          <Route path="/" element={<ShowItems products={products} />} />
          <Route path="/aboutitem/:id" element={<AboutItem />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/login" element={<Login handleLogin={handleLogin} />} />
          <Route
            path="/SignUp"
            element={<Signup handleSignup={handleSignup} />}
          />
        </Routes>
      </CardContext.Provider>
    </>
  );
}

export default App;
