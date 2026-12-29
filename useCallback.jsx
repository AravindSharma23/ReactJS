
// parent component :

import React, { useCallback, useState } from 'react'
import Products from './Products';

const ParentComponent = () => {
    const [count,setCount] = useState(0);
    const [products,setProducts] = useState(["Product1","Product2","Product3","Product4"]);
    const [cart,setCart] = useState(0)
    const addToCart = useCallback(()=>{ // it prevents unwanted re-render of child component when click on increment btn bcz without useCallback hook everytime
                                        //that func is recreated so react consider it as new func so it rerenders child component
        setCart(cart+1);
    },[cart]);
    console.log("parent Component log");
    
  return (
    <div>
        <p>Count - {count}</p>
        <button onClick={()=>setCount(count+1)}>Increment</button>
        <p>Cart is {cart}</p>
      {products.map((product,i)=>{
        return(<Products product={product} key={i} addToCart={addToCart}/>)
      })}
    </div>
  )
}

export default ParentComponent

// child component:

import React from 'react'

const Products = React.memo(({product,addToCart}) => { // React.memo() can't rerender until that props are changed
    console.log("product rendered");
  return (
    <div>
      <h3>Product id: {product}</h3>
      <button onClick={addToCart}>Add To Cart</button>
    </div>
  )
})

export default Products
