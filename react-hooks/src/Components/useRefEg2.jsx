import React, { useEffect, useRef, useState } from 'react'
// To save previous state
export const UseRefEg2 = () => {
   const [name,setName] = useState('');
    const refName = useRef('');
   useEffect(()=>{
     refName.current = name
   },[name])
  return (
    <>
    <div>
        <label >Name</label>
        <input type="text" onChange={(e)=>setName(e.target.value)} />
        <p>Name :{name}</p>
        <p>Previous state : {refName.current}</p>
    </div>
    </>
  )
}
