import { useState,Activity } from "react";

function Main86(){
    const[showHome,setShowHome]=useState(true);
    return(
        <>
        <h1>Activity in React 19.2</h1>
        <button onClick={()=>setShowHome(true)} >Home</button>
        <button onClick={()=>setShowHome(false)}>User Form</button>
        <Activity mode={showHome==true?'visible':'hidden'}>
            <Home/>

        </Activity>
        <Activity mode={showHome==false?'visible':'hidden'}>
           <UserForm/>

        </Activity>
        

        </> 
    )
}

function Home(){
    return(
        <h1>Home Page</h1>
    )
}

function UserForm(){
    return(
        <div>
            <h2>UserForm Page</h2>
            <input type="text" placeholder="enter name" />

        </div>
        
    )
}

export default Main86;