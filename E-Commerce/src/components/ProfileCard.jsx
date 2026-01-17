import React from "react";
import { CardContext } from "../context/context";
import { useContext } from "react";
import { useEffect } from "react";
import { useState } from "react";
import Loader from "./Loader";

const ProfileCard = ({ handleLogout }) => {
  const { token } = useContext(CardContext);
  const [loader,setloder]=useState(false);
  const controller=new AbortController();
  const signal=controller.signal;
  const [user, setuser] = useState({
    _id: '',
    name: '',
    gmail: '',
    username: '',
    card: [],
    buy: []
  }
  );
  useEffect(() => {

    const fetchprofile = async () => {
      setloder(true);
      try {
        const data = await fetch("http://localhost:5000/profile", {
          method: "get",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },signal
        })
        const userdata = await data.json();
        setuser(userdata.user);
        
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
    fetchprofile();
  },[])
  if(loader){
       return <><Loader/></>
  }
  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="bg-white rounded-lg shadow-md p-6 flex flex-col md:flex-row items-center md:items-start gap-6">
        {/* Avatar */}
        <img
          src={"/item.jpg"} 
          alt="profile"
          className="w-24 h-24 rounded-full border-2 border-gray-200 object-cover"
        />

        {/* User Details */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-gray-600">Username: {user.username}</p>
          <p className="text-gray-600">Email: {user.gmail}</p>

          {/* Action Buttons */}
          <div className="mt-4 flex justify-center md:justify-start gap-3">
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
              Edit Profile
            </button>
            <button
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      
    </div>
  );
};

export default ProfileCard;