import React, { useRef } from 'react'
import { UseRefEg1 } from './useRefEg1';
import { UseRefEg2 } from './useRefEg2';
/* 
we get a value of particular tag by ID and and className in js .But in react we use ref attribute.
 */
// Example for refering DOM element
const UseRefHook = () => {
  const paragraphColor = useRef(''); // paragraphColor.current is set as empty
 const changeColor = ()=>{
  const colors = ['red','blue',"pink",'green','yellow','brown','violet','gray'];
  const randomColor = Math.floor(Math.random()*colors.length);
  paragraphColor.current.style.color = colors[randomColor];
 }
  return (
    <div>
    <p ref={paragraphColor}>Welcome to ref Hook Learning</p>
    <button onClick={changeColor}>click</button>
    <hr />
    <div>
      <h2>useRefEg -1 </h2>
      <UseRefEg1/>
      <hr />
    </div>
    <div>
      <h2>useRefEg-2</h2>
      <UseRefEg2/>
      <hr />
    </div>
    </div>
  )
}

export default UseRefHook;  
