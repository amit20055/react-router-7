import { useEffect, useState } from "react";
import { useEffectEvent } from "react";
function Main87(){
    const[count,setcount]=useState(0)

    const countControl=  useEffectEvent(()=>{
        setcount(count +1)
    })

    useEffect(()=>{
        const interval=setInterval(()=>{
            countControl()
        },1000)
    return ()=>clearInterval(interval)

    },[])

    return(
        <div>
            <h1>{count}</h1>
        </div>
    )
}
export default Main87;