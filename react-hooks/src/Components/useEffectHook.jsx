import React, { useEffect, useState } from 'react'
/* 
some Eg :
Fetching data from API
Directly updating DOM 
Timers like setTimeOut and setInterval 
useEffect hook is Asynchronous
Three ways to use useEfffect : 
    useEffect(callbackFunc,dependency)
    1. useEffect(callbackFunc) -> it has no dependency
    2. useEffect(callbackFunc,[])-> with empty dependency
    3. useEffect(callbackFunc,[a,b])-> with no of variables
*/
const UseEffectHook = () => {
    const [count,setCount] = useState(0);
    /*  
    It renders count value after every 2 seconds
    useEffect(()=>{
        setTimeout(()=>{
           setCount(count=>count+1);
        },2000)
    })
        */
    /* 
    It renders only one time bcz dependency is empty array
    useEffect(()=>{
        setTimeout(()=>{
           setCount(count=>count+1);
        },2000)
    },[])

    */
    useEffect(()=>{ // It renders every time if a passing variable is changed 
        setTimeout(()=>{
           setCount(count=>count+1);
        },2000)
    },[count])
  return (
    <div>
        useEffect Hook
        <p>{count}</p>
       <hr />
    </div>
  )
}

export default UseEffectHook;