import {useContext} from 'react'

import CartContext from '../../context/CartContext'
import CartItem from '../CartItem'
import EmptyCartView from '../EmptyCartView'
import Header from '../Header'
import './index.css'

const CartListView = () => {
  const {cartList} = useContext(CartContext)

  const totalPrice = cartList.reduce(
    (total, eachItem) => total + eachItem.price * eachItem.count,
    0,
  )

  return (
    <>
      <Header />
      <div className="cart-container">
        {cartList.length === 0 ? (
          <EmptyCartView />
        ) : (
          <>
            <h1 className="cart-heading">My Cart</h1>
            <ul className="cart-items-list">
              {cartList.map(eachItem => (
                <CartItem key={eachItem.id} cartItemDetails={eachItem} />
              ))}
            </ul>
            <div className="total-container">
              <p className="total-label">Order Total:</p>
              <p className="total-price" data-testid="total-price">
                Rs {totalPrice}
              </p>
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default CartListView
