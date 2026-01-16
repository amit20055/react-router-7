import React from 'react'
import { Suspense } from "react";
import {use} from 'react';



export default function Main83(){
    const fetchData=()=>fetch('https://dummyjson.com/users').then((response)=>response.json());
const userResource=fetchData();
    
    return(
        <div>
            <h1>use API in React js</h1>
            
            <Suspense fallback={<p>Loading...</p>}>
            <User83 userResource = {userResource}/>

            </Suspense>
        </div>
    );
}


const User83=({userResource})=>{
    const userData=use(userResource);
    
    
    return(
        <div>
        <h1>Users List</h1>
        {
            userData?.users?.map((user)=>(
                <h1>{user.firstName}</h1>
            ))
        }
        </div>
    )
}