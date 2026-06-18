import axios from 'axios'
import React, { useState } from 'react'


const Product = () => {
        var[product,setproduct]=useState([])


    axios.get("https://fakestoreapi.com/products")
    .then((res)=>{
        console.log(res.data)
        setproduct(res.data)
    })
  return (
   
    <div class="grid grid-cols-3 gap-4 p-4">
  {product.map((val) => (


    <div key={val.id} class="border rounded p-4">
      <img src={val.image} alt="" class="w-full" />
      <b><h3>{val.title}</h3></b>
      <p>{val.description}</p>
      <h4>₹{val.price}</h4>
    </div>


  ))}
</div>
 )
}


export default Product


   


