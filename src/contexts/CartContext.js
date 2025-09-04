import { createContext, useContext, useState } from "react";

 // Create box for Cart
 const CartContext = createContext();
  //Provider Function to store to other components

  export function CartProvider({children}){
    //Global State
    const [cart, setCart] = useState([]);

    //Add cart Function to add Products
    function addCart(product){
       setCart((prevCart) => {
        const alreadyInCart = prevCart.some((item) => item.id === product.id);

        if(alreadyInCart) return prevCart;
        return [...prevCart, product];
       }
    )
    }
    // Remove Function
    function removeFromCart(id){
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
        
    }
    return(
        <CartContext.Provider value ={{cart, addCart, removeFromCart }}>
            {children}
        </CartContext.Provider>
    );

  }

  export function useCart(){
    return useContext(CartContext); 
  }