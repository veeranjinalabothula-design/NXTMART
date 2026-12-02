import {CartContext} from '../../context/CartContext'

import './index.css'

const parseNumber = value => {
  const cleanedValue = String(value).replace(/[^0-9.]/g, '')
  const parsedValue = parseFloat(cleanedValue)
  return Number.isNaN(parsedValue) ? 0 : parsedValue
}

const CartItem = props => {
  const {cartItemDetails} = props
  const {id, name, weight, image, count} = cartItemDetails
  const itemPrice = parseNumber(cartItemDetails.price)
  const itemCount = parseNumber(count)
  const lineTotal = Number((itemPrice * itemCount).toFixed(2))

  return (
    <CartContext.Consumer>
      {value => {
        const {incrementCartItemQuantity, decrementCartItemQuantity} = value

        return (
          <li className="cart-item" data-testid="cartItem">
            <img src={image} alt={name} className="cart-item-image" />
            <div className="cart-item-details">
              <p className="cart-item-name">{name}</p>
              <p className="cart-item-weight">{weight}</p>
              <div className="cart-item-quantity-container">
                <button
                  type="button"
                  className="quantity-button"
                  data-testid="decrement-quantity"
                  onClick={() => decrementCartItemQuantity(id)}
                >
                  -
                </button>
                <p className="cart-item-count" data-testid="item-quantity">
                  {itemCount}
                </p>
                <button
                  type="button"
                  className="quantity-button"
                  data-testid="increment-quantity"
                  onClick={() => incrementCartItemQuantity(id)}
                >
                  +
                </button>
              </div>
              <p className="cart-item-price">₹{lineTotal}</p>
            </div>
          </li>
        )
      }}
    </CartContext.Consumer>
  )
}

export default CartItem
