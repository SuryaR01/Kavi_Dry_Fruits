



import { createContext, useEffect, useState, useContext } from "react";


const Context = createContext();

export const Contentprovider = ({ children }) => {
  // const [ isAuthenticated , setIsAuthenticated ] = useState(true)
  const username = localStorage.getItem("username");

  const getStorage = (key) => {
    if (!username) return [];
    const stored = localStorage.getItem(`${username}_${key}`);
    return stored ? JSON.parse(stored) : [];
  };

  const [cartItems, setCartItems] = useState(() => getStorage("cart"));

  useEffect(() => {
    if (username) {
      localStorage.setItem(`${username}_cart`, JSON.stringify(cartItems));
    }
  }, [cartItems, username]);

    // Add to Cart
    const Addtocart = (product, quantity = 1) => {
      const existingItem = cartItems.find((item) => item.id === product.id);
      if (existingItem) {
        const updated = cartItems.map((item) =>
          item.id === product.id
            ? { ...item, Quantity: item.Quantity + quantity }
            : item
        );
        setCartItems(updated);
      } else {
        setCartItems([...cartItems, { ...product, Quantity: quantity }]);
      }
    };

const AddAllToCart = (products) => {
  setCartItems((prev) => {
    const updatedCart = [...prev];

    products.forEach((product) => {
      const index = updatedCart.findIndex((item) => item.id === product.id);
      const quantityToAdd = product.Quantity || 1;

      if (index !== -1) {
        updatedCart[index] = {
          ...updatedCart[index],
          Quantity: updatedCart[index].Quantity + quantityToAdd,
        };
      } else {
        updatedCart.push({ ...product, Quantity: quantityToAdd });
      }
    });

    return updatedCart;
  });
};


  // Remove item
  const removeFromCart = (id) => {
    const filtered = cartItems.filter((item) => item.id !== id);
    setCartItems(filtered);
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Update quantity
  const updateQuantity = (id, type) => {
    const updated = cartItems.map((item) => {
      if (item.id === id) {
        let newQty = type === "inc" ? item.Quantity + 1 : item.Quantity - 1;
        if (newQty < 1) newQty = 1;
        return { ...item, Quantity: newQty };
      }
      return item;
    });
    setCartItems(updated);
  };



   // FAVERITE 
    const [favitem , setFavitem ] = useState(() =>getStorage("favorite"))

// Add TO Fav 
    useEffect(() =>{
        localStorage.setItem(`${username}_favorite`, JSON.stringify(favitem))
    },[favitem , username])

    const addToFavorites = (product) => {
    if (!favitem.some((item) => item.id === product.id)) {
      setFavitem([...favitem, product]);
    }
  };

const removeFromFavorites = (productId) => {
    setFavitem(favitem.filter((item) => item.id !== productId));
   };

   const clearWishlist = () => {
  setFavitem([]);
};



  return (
    <Context.Provider
      value={{
        cartItems,
        favitem,
        setCartItems,
        Addtocart,
        removeFromCart,
        clearCart,
        updateQuantity,
        addToFavorites,
        removeFromFavorites,
        clearWishlist,
        setFavitem,
        AddAllToCart
      }}
    >
      {children}
    </Context.Provider>
  );
};

// Hook to use cart context
export const useStore = () => useContext(Context);
