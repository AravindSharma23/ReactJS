import React, { useEffect, useRef, useState } from 'react';

export const Practice = () => {
    const [name,setName] = useState('');
    const inputRef = useRef('');
    useEffect(()=>{
        inputRef.current = name;
    },[name])
    console.log("inputRef ",inputRef.current);
    console.log("Rendered ");
  return (
    <>
    <div>practice</div>
     <input type="text" onChange={(e)=>{setName(e.target.value)}} />
     
    </>
    
  )
}
