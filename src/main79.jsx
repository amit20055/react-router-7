import { useState } from "react";
import './index79.css'

function Main79(){
    const [name,setName]=useState('');
    const [nameErr,setNameErr]=useState();

    const [password,setPassword]=useState('');
    const [passwordErr,setPasswordErr]=useState();

    const handleName=(event)=>{
        if(event.target.value.length>5){
            setNameErr("Please Enter Valid username,only 5 characters are allowed")
        }else{
            setNameErr()
        }
    }

    const handlePassword=(event)=>{
        let regex = /^[A-Z0-9]+$/i;
        if(regex.test(event.target.value)){
            setPasswordErr()
            
        }else{
            setPasswordErr("Please Enter Valid password, only numbers and alphabet are allowed")
        }

    }

    return(
        <div>
            <input className={nameErr?'error':''} type="text"  onChange={handleName} placeholder="enter name"/>
            <span className='red-color' >{nameErr && nameErr}</span>
            <br /><br />
            <input className={passwordErr?'error':''} type="text" onChange={handlePassword} placeholder="enter password"/>
            <span className='red-color'>{passwordErr && passwordErr}</span>
            <br /><br />
            <button disabled={nameErr|| passwordErr}>Login</button>
        </div>
    )
}
export default Main79;