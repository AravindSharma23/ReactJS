import React, { useRef, useState } from 'react'

/* 
Here useRef is not rerender like a state.
And it show its updated value in both ui and console after rerendered by any state variable.
 */
export const UseRefEg1 = () => {
   const [count,setCount] = useState(0);
   const refCount = useRef(0);
   const stateIncrementor = ()=>{
       setCount(count+1);

   }
   const refIncrementor = ()=>{
    refCount.current++;
   }
   console.log("Ref val is ",refCount);
   console.log("Rendering occurs")
  return (
    <>
    <div> - save data without re-render</div> 
    <p>{` count value is ${count}`}</p>
    <p>{`Ref count is ${refCount.current}`}</p>
    <button onClick={stateIncrementor}>state count ++</button>
    <button onClick={refIncrementor}>ref count ++</button>
    </>
  )
}
