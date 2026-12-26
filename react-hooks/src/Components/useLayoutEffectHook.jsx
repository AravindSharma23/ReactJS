import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
/* 
->useLayoutEffect hook is similar to useEffectHook
-> useLayoutEffect hook - Synchronous 
->useLayoutEffect Hook always runs first compared with useEffect Hook.
->It runs before DOM loads
*/
export const UseLayoutEffectHook = () => {
   const [toggle,setToggle] =  useState(false);
   const textRef = useRef();
    useEffect(()=>{
        console.log("I am useEffect");
        //console.log("textRef in useEffect",textRef)
    },[toggle])
    useLayoutEffect(()=>{
        console.log("I am useLayoutEffect");
        //console.log("textRef in useLayoutEffect",textRef)

    },[toggle])
    //Eg1: why useLayoutEffect ? bcz useEffect runs after dom updated but useLayoutEffect runs before dom updated.
    // useEffect(()=>{
    //    if(textRef.current != null){
    //     const dimension =  textRef.current.getBoundingClientRect();
    //     console.log("dimension ",dimension);
    //         textRef.current.style.paddingTop = `${dimension.height}px`;

    //    }
       
    // },[toggle])

    useLayoutEffect(()=>{
        if(textRef.current != null){
         const dimension =  textRef.current.getBoundingClientRect();
         console.log("dimension ",dimension);
             textRef.current.style.paddingTop = `${dimension.height}px`;
 
        }
        
     },[toggle])
    const handleToggle = ()=>{
        setToggle((prev)=>!prev)
    }
  return (
    <>
     <div>useLayoutEffectHook</div>
     <button onClick={handleToggle}>Toggle</button>
    { toggle && <p ref={textRef}>Hello everyone!!!</p>}
    </>

  )
}
