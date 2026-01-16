import { useEffect, useState } from "react";
// import './user70.css'

export default function Main70(){
    const [userData,setuserData]=useState([]);

    useEffect(()=>{
        getUsersData();
    },[])

 async function getUsersData(){
    const url="https://dummyjson.com/users";
    let response=await fetch(url);
    response=await response.json()
    
    setuserData(response.users)
 }
 console.log(userData);
    return(
<div>
    <h1>Fetch data from API</h1>
    {
        userData && userData.map((user)=>(
            <ul className="user-list">
                <li>{user.firstName}</li>
                <li>{user.lastName}</li>
                <li>{user.age}</li>
            </ul>
        ))
    }
</div>
    )
}