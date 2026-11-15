import {createContext, useState} from 'react'

export const CartContext = createContext({
  cartList: [],
  addCartItem: () => {},
  incrementCartItemQuantity: () => {},
  decrementCartItemQuantity: () => {},
  removeAllCartItems: () => {},
})

const CartContextProvider = ({children}) => {
  const [cartList, setCartList] = useState(() => {
    const storedCartList = localStorage.getItem('cartData')
    return storedCartList === null ? [] : JSON.parse(storedCartList)
  })

  const updateLocalStorage = updatedCartList => {
    localStorage.setItem('cartData', JSON.stringify(updatedCartList))
  }

  const addCartItem = product => {
    const existingProduct = cartList.find(
      eachItem => eachItem.id === product.id,
    )

    if (existingProduct) {
      const updatedCartList = cartList.map(eachItem =>
        eachItem.id === product.id
          ? {...eachItem, count: eachItem.count + product.count}
          : eachItem,
      )
      setCartList(updatedCartList)
      updateLocalStorage(updatedCartList)
    } else {
      const updatedCartList = [...cartList, product]
      setCartList(updatedCartList)
      updateLocalStorage(updatedCartList)
    }
  }

  const incrementCartItemQuantity = id => {
    const updatedCartList = cartList.map(eachItem =>
      eachItem.id === id ? {...eachItem, count: eachItem.count + 1} : eachItem,
    )
    setCartList(updatedCartList)
    updateLocalStorage(updatedCartList)
  }

  const decrementCartItemQuantity = id => {
    const product = cartList.find(eachItem => eachItem.id === id)

    if (product.count === 1) {
      const updatedCartList = cartList.filter(eachItem => eachItem.id !== id)
      setCartList(updatedCartList)
      updateLocalStorage(updatedCartList)
    } else {
      const updatedCartList = cartList.map(eachItem =>
        eachItem.id === id
          ? {...eachItem, count: eachItem.count - 1}
          : eachItem,
      )
      setCartList(updatedCartList)
      updateLocalStorage(updatedCartList)
    }
  }

  const removeAllCartItems = () => {
    setCartList([])
    updateLocalStorage([])
  }

  return (
    <CartContext.Provider
      value={{
        cartList,
        addCartItem,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
        removeAllCartItems,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartContextProvider
