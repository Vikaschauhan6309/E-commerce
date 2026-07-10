 
import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = ({cart}) => {
console.log(cart)


// const[item,setItem]=useState(0)
    
// useEffect(()=>{
//     // setItem(cart.length)
//  let temp=0
    

//     for(let item of cart){
//         temp+=item.quantity
//     }
//     setItem(temp)
// },[cart])


//----------------------------without state variable cart updates
const totalItems = cart.reduce(
  (sum, item) => sum + item.quantity,
  0
);
    const navigate = useNavigate();
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 shadow-lg">
      
      {/* Logo */}
      <div className="flex items-center gap-3">
        <img
          src="https://avatars.githubusercontent.com/u/3213662?s=280&v=4"
          alt="Logo"
          className="w-12 h-12 rounded-full bg-white p-1"
        />
        <h1 
        onClick={()=>navigate('/')}
        className="text-2xl font-bold text-white cursor-pointer">
          Myntra
        </h1>
      </div>

      {/* Links */}
      <div className="flex items-center gap-8 text-lg font-medium">
        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 font-bold border-b-2 border-yellow-300 pb-1"
              : "text-white hover:text-yellow-300 transition duration-300"
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 font-bold border-b-2 border-yellow-300 pb-1"
              : "text-white hover:text-yellow-300 transition duration-300"
          }
        >
          Cart
         <span
  className="
    bg-red-500
    text-white
    text-xs
    font-bold
    rounded-full
    px-2
    py-1
    min-w-[20px]
    flex
    items-center
    justify-center
  "
>
  {totalItems > 0 && totalItems}
</span>
          {/* <span>{item}</span> */}
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 font-bold border-b-2 border-yellow-300 pb-1"
              : "text-white hover:text-yellow-300 transition duration-300"
          }
        >
          Profile
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
 
