import {useContext} from 'react'
import {withRouter} from 'react-router-dom'

import CartContext from '../../context/CartContext'
import CartItem from '../CartItem'
import EmptyCartView from '../EmptyCartView'
import './index.css'

const CartListView = props => {
  const {cartList} = useContext(CartContext)
  const {history} = props

  const totalPrice = cartList.reduce((total, eachItem) => {
    const itemPrice =
      typeof eachItem.price === 'string'
        ? parseFloat(eachItem.price.replace('₹', ''))
        : eachItem.price
    return total + itemPrice * eachItem.quantity
  }, 0)

  const onClickCheckout = () => {
    history.replace('/payment')
  }

  return (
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
            <h1 className="total-label">Total ({cartList.length} items) :</h1>
            <p className="total-price" data-testid="total-price">
              Rs {totalPrice}
            </p>
          </div>
          <button
            type="button"
            className="checkout-button"
            onClick={onClickCheckout}
          >
            Checkout
          </button>
        </>
      )}
    </div>
  )
}

export default withRouter(CartListView)
