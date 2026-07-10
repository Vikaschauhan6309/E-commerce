
// import React from 'react'
// import { useState } from 'react'

// const Cart = ({ cart = [] ,setCart }) => {

 

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">

//       <h1 className="text-4xl font-bold text-center mb-10">
//         Shopping Cart
//       </h1>

//       {cart.length === 0 ? (
//         <div className="flex flex-col items-center justify-center mt-20">
//           <h2 className="text-3xl font-bold text-gray-600">
//             🛒 Your Cart is Empty
//           </h2>

//           <p className="text-gray-500 mt-2">
//             Add some products to get started.
//           </p>
//         </div>
//       ) : (
//         <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//           {cart.map((item,index) => (
//             <li
//               key={item.id}
//               className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
//             >
//               <img
//                 src={item.images[0]}
//                 alt={item.title}
//                 className="h-52 w-full object-cover"
//               />

//               <div className="p-4">
//                 <h2 className="text-xl font-bold text-center mb-4">
//                   {item.title}
//                 </h2>

//                 <div className="space-y-2">
//                   <p className="text-lg">
//                     <span className="font-semibold">
//                       Price:
//                     </span>{" "}
//                     ${item.price}
//                   </p>

//                   <p className="text-lg">
//                     <span className="font-semibold">
//                       Quantity:
//                     </span>{" "}
//                     {item.quantity}
//                   </p>

//                   <p className="text-lg font-bold text-green-600">
//                     Total: ${item.price * item.quantity}
//                   </p>
//                 </div>

//                 <button className="w-full mt-4 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition">
//                   Remove Item
//                 </button>
//               </div>

//               <div>
//                 <button onClick={()=>{
//                     cart[index].quantity += 1
//                     setCart([...cart])
//                 }} className='border p-2'>Add</button>
//                 <button onClick={()=>{
//                     cart[index].quantity -= 1
                     
//                     const newCart=cart.filter((item)=>{
//                         return item.quantity>=1
//                     })

//                     setCart(newCart)
//                 }} className='border p-2 border-blue-250'>Remove</button>
//               </div>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   )
// }

// export default Cart
 



 
// ```jsx
// import React from 'react'

// const Cart = ({ cart = [], setCart }) => {

//   const handleRemove = (id) => {
//     setCart((prev) => prev.filter((item) => item.id !== id))
//   }

//   const subtotal = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   )

//   const shipping = subtotal > 0 ? 50 : 0
//   const tax = Math.round(subtotal * 0.18)
//   const total = subtotal + shipping + tax

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">
//       <h1 className="text-4xl font-bold text-center mb-10">
//         Shopping Cart
//       </h1>

//       {cart.length === 0 ? (
//         <div className="flex flex-col items-center justify-center mt-20">
//           <h2 className="text-3xl font-bold text-gray-600">
//             🛒 Your Cart is Empty
//           </h2>

//           <p className="text-gray-500 mt-2">
//             Add some products to get started.
//           </p>
//         </div>
//       ) : (
//         <div className="grid lg:grid-cols-3 gap-8">

//           {/* Cart Items */}
//           <div className="lg:col-span-2">
//             <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {cart.map((item, index) => (
//                 <li
//                   key={item.id}
//                   className="
//                     bg-white
//                     rounded-3xl
//                     shadow-lg
//                     hover:shadow-2xl
//                     hover:-translate-y-2
//                     transition-all
//                     duration-300
//                     overflow-hidden
//                   "
//                 >
//                   <img
//                     src={item.images[0]}
//                     alt={item.title}
//                     className="
//                       h-60
//                       w-full
//                       object-cover
//                       hover:scale-105
//                       transition-transform
//                       duration-300
//                     "
//                   />

//                   <div className="p-5">
//                     <h2 className="text-2xl font-bold text-center mb-4">
//                       {item.title}
//                     </h2>

//                     <div className="space-y-2">
//                       <p className="text-lg">
//                         <span className="font-semibold">
//                           Price:
//                         </span>{" "}
//                         ${item.price}
//                       </p>

//                       <p className="text-lg">
//                         <span className="font-semibold">
//                           Quantity:
//                         </span>{" "}
//                         {item.quantity}
//                       </p>

//                       <p className="text-xl font-bold text-green-600">
//                         Total: ${item.price * item.quantity}
//                       </p>
//                     </div>

//                     {/* Quantity Controls */}
//                     <div className="flex items-center justify-center gap-4 mt-5">

//                       <button
//                         onClick={() => {
//                           cart[index].quantity += 1
//                           setCart([...cart])
//                         }}
//                         className="
//                           w-10 h-10
//                           flex items-center justify-center
//                           bg-green-500
//                           text-white
//                           text-xl
//                           font-bold
//                           rounded-full
//                           hover:bg-green-600
//                           transition
//                           cursor-pointer
//                         "
//                       >
//                         +
//                       </button>

//                       <span className="text-xl font-bold min-w-[40px] text-center">
//                         {item.quantity}
//                       </span>

//                       <button
//                         onClick={() => {
//                           cart[index].quantity -= 1

//                           const newCart = cart.filter(
//                             (item) => item.quantity >= 1
//                           )

//                           setCart(newCart)
//                         }}
//                         className="
//                           w-10 h-10
//                           flex items-center justify-center
//                           bg-red-500
//                           text-white
//                           text-xl
//                           font-bold
//                           rounded-full
//                           hover:bg-red-600
//                           transition
//                           cursor-pointer
//                         "
//                       >
//                         -
//                       </button>

//                     </div>

//                     <button
//                       onClick={() => handleRemove(item.id)}
//                       className="
//                         w-full
//                         mt-5
//                         bg-red-500
//                         hover:bg-red-600
//                         text-white
//                         py-3
//                         rounded-xl
//                         font-semibold
//                         transition
//                         cursor-pointer
//                       "
//                     >
//                       Remove Item
//                     </button>
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Order Summary */}
//           <div className="bg-white rounded-3xl shadow-xl p-6 h-fit sticky top-6">
//             <h2 className="text-3xl font-bold mb-6">
//               Order Summary
//             </h2>

//             <div className="space-y-4">
//               <div className="flex justify-between text-lg">
//                 <span>Subtotal</span>
//                 <span>${subtotal}</span>
//               </div>

//               <div className="flex justify-between text-lg">
//                 <span>Shipping</span>
//                 <span>${shipping}</span>
//               </div>

//               <div className="flex justify-between text-lg">
//                 <span>Tax (18%)</span>
//                 <span>${tax}</span>
//               </div>

//               <hr />

//               <div className="flex justify-between text-2xl font-bold">
//                 <span>Total</span>
//                 <span>${total}</span>
//               </div>

//               <button
//                 className="
//                   w-full
//                   mt-4
//                   bg-green-500
//                   hover:bg-green-600
//                   text-white
//                   py-3
//                   rounded-xl
//                   font-bold
//                   transition
//                   cursor-pointer
//                 "
//               >
//                 Proceed to Checkout
//               </button>
//             </div>
//           </div>

//         </div>
//       )}
//     </div>
//   )
// }

// export default Cart
// ```

 



 
 
 
import React from 'react'
import { Minus, Plus, Trash2, ShoppingCart, ShoppingBag } from 'lucide-react'

const Cart = ({ cart = [], setCart }) => {
  const handleRemove = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const handleIncrement = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }

  const handleDecrement = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity >= 1)
    )
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const shipping = subtotal > 0 ? 50 : 0
  const tax = Math.round(subtotal * 0.18)
  const total = subtotal + shipping + tax

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-slate-900 text-white p-2.5 rounded-xl">
            <ShoppingBag size={22} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Shopping Cart
            </h1>
            <p className="text-sm text-slate-500">
              {cart.length} {cart.length === 1 ? 'item' : 'items'}
            </p>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-24 text-center">
            <div className="bg-white rounded-full p-6 shadow-sm mb-6">
              <ShoppingCart size={48} className="text-slate-300" strokeWidth={1.5} />
            </div>
            <h2 className="text-xl font-semibold text-slate-700">
              Your cart is empty
            </h2>
            <p className="text-slate-400 mt-1.5 text-sm">
              Add some products to get started.
            </p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col"
                  >
                    <div className="relative">
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="h-48 w-full object-cover"
                      />
                      <button
                        onClick={() => handleRemove(item.id)}
                        aria-label="Remove item"
                        className="absolute top-3 right-3 bg-white/90 backdrop-blur text-slate-500 hover:text-red-500 hover:bg-white p-2 rounded-full shadow-sm transition-colors cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="p-4 flex flex-col flex-1">
                      <h2 className="font-semibold text-slate-900 leading-snug mb-2 line-clamp-2">
                        {item.title}
                      </h2>

                      <div className="mt-auto space-y-3 pt-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-500">
                            ${item.price} each
                          </span>
                          <span className="font-bold text-slate-900">
                            ${item.price * item.quantity}
                          </span>
                        </div>

                        <div className="flex items-center justify-between bg-slate-50 rounded-lg p-1">
                          <button
                            onClick={() => handleDecrement(item.id)}
                            aria-label="Decrease quantity"
                            className="p-1.5 rounded-md bg-white shadow-sm text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="font-semibold text-slate-800 text-sm w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleIncrement(item.id)}
                            aria-label="Increase quantity"
                            className="p-1.5 rounded-md bg-white shadow-sm text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 h-fit sticky top-6">
              <h2 className="text-lg font-bold text-slate-900 mb-5">
                Order Summary
              </h2>

              <div className="space-y-3.5">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-medium text-slate-800">${subtotal}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Shipping</span>
                  <span className="font-medium text-slate-800">${shipping}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Tax (18%)</span>
                  <span className="font-medium text-slate-800">${tax}</span>
                </div>

                <hr className="border-slate-100" />

                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-slate-900">Total</span>
                  <span className="text-2xl font-extrabold text-slate-900">
                    ${total}
                  </span>
                </div>

                <button className="w-full mt-2 bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl font-semibold transition-colors cursor-pointer">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart

 

 

 
