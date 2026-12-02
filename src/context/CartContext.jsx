import {createContext, useCallback, useEffect, useState} from 'react'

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
    if (storedCartList === null) {
      return []
    }

    try {
      const parsedCartList = JSON.parse(storedCartList)
      return Array.isArray(parsedCartList) ? parsedCartList : []
    } catch (error) {
      console.error('Unable to read saved cart data.', error)
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('cartData', JSON.stringify(cartList))
  }, [cartList])

  const addCartItem = product => {
    setCartList(currentCartList => {
      const existingProduct = currentCartList.find(
        eachItem => eachItem.id === product.id,
      )

      if (existingProduct) {
        return currentCartList.map(eachItem =>
          eachItem.id === product.id
            ? {...eachItem, count: eachItem.count + product.count}
            : eachItem,
        )
      }

      return [...currentCartList, product]
    })
  }

  const incrementCartItemQuantity = id => {
    setCartList(currentCartList =>
      currentCartList.map(eachItem =>
        eachItem.id === id
          ? {...eachItem, count: eachItem.count + 1}
          : eachItem,
      ),
    )
  }

  const decrementCartItemQuantity = id => {
    setCartList(currentCartList =>
      currentCartList
        .map(eachItem =>
          eachItem.id === id
            ? {...eachItem, count: eachItem.count - 1}
            : eachItem,
        )
        .filter(eachItem => eachItem.count > 0),
    )
  }

  const removeAllCartItems = useCallback(() => {
    setCartList([])
  }, [])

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
