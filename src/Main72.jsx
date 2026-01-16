import { useEffect, useState } from "react";
import './index70.css'


export default function Main72(){
    const [userData,setUserData]=useState([])
    const [loading,setLoading]= useState(false)
    useEffect(()=>{
        getUserData();
        setLoading(true);
    },[])
    const getUserData=async()=>{
        const url="http://localhost:3000/users";
        let response=await fetch(url);
        response = await response.json();
        console.log(response);
        setUserData(response)
        setLoading(false)
    }

    
    return(
        <div>
        <h1>Integrate json server Api and Loader</h1>
        <ul  className=" user-list user-list-head">
                <li>Name</li>
                <li>Age</li>
                <li>Email</li>
            </ul>
        {
            !loading?
        userData.map((user)=>(
            <ul key={user.name} className="user-list">
                <li>{user.name}</li>
                <li>{user.age}</li>
                <li>{user.email}</li>
            </ul>
        ))
        :<h1>Data Loading...</h1>
        }
        </div>
    )
}