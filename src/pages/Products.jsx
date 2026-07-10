 
import React, { useState, useEffect } from 'react'
import Loader from '../components/Loader'
import { toast } from 'react-hot-toast'

const Products = ({ cart, setCart }) => {
  const [data, setData] = useState([])
  const api = 'https://dummyjson.com/products'


  
  

  useEffect(() => {
    fetch(api)
      .then((res) => res.json())
      .then((data) => {
        setData(data.products)
      })
  }, [])

//   const handleButton = (product) => {
//     setCart((prev) => [...prev, product])
//   }

const handleButton = (product) => {
  setCart((prev) => {
    const existingItem = prev.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      return prev.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...prev, { ...product, quantity: 1 }];
  });

toast.success(`${product.title} added to cart!`);
};

 

  //---------------------------------loading state---------------------------------
  if(data.length === 0){
    return (
      <div className="flex justify-center items-center h-screen">
         <Loader/>
      </div>
    )
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-8">
        Our Products
      </h1>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {data.map((item) => (
          <li
            key={item.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden flex flex-col"
          >
            <img
              src={item.images[0]}
              alt={item.title}
              className="h-52 w-full object-cover"
            />

            <div className="p-4 flex flex-col flex-grow">
              <h2 className="text-xl font-bold mb-2 text-center">
                {item.title}
              </h2>

              <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                {item.description}
              </p>

              <div className="flex justify-between items-center mt-auto">
                <span className="text-lg font-bold text-green-600">
                  ${item.price}
                </span>

                <button
                  onClick={() => handleButton(item)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold cursor-pointer transition duration-300"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Products
 
