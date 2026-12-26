import React, { useEffect, useRef, useState } from 'react'

export const Sample = () => {
    const refInput = useRef(null);

    useEffect(()=>{
      
    },[]);
    
    const focusInput = (e)=>{
        refInput.current.focus();
        refInput.current.value="clicked";
    }
    console.log("input ",refInput);
  return (
    <>
        <div>Sample</div>
        
        <input ref={refInput} type="text"/>
        <button onClick={focusInput}>Focus</button>
        <button>click</button>
    </>
  )
}
