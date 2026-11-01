import {useContext} from 'react'

import CartContext from '../../context/CartContext'
import './index.css'

const CartItem = props => {
  const {cartItemDetails} = props
  const {id, imageUrl, quantity, price, count} = cartItemDetails

  const {incrementCartItemQuantity, decrementCartItemQuantity} = useContext(
    CartContext,
  )

  return (
    <li className="cart-item" data-testid="cartItem">
      <img className="cart-item-image" src={imageUrl} alt="product" />
      <div className="cart-item-details">
        <p className="cart-item-quantity">{quantity}</p>
        <p className="cart-item-price">₹{price}</p>

        <div className="quantity-controls">
          <button
            type="button"
            data-testid="decrement-quantity"
            onClick={() => decrementCartItemQuantity(id)}
          >
            -
          </button>
          <p className="item-count" data-testid="item-quantity">
            {count}
          </p>
          <button
            type="button"
            data-testid="increment-quantity"
            onClick={() => incrementCartItemQuantity(id)}
          >
            +
          </button>
        </div>
      </div>
    </li>
  )
}

export default CartItem
