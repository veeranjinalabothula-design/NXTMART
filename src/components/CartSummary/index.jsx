import {Link} from 'react-router-dom'
import {CartContext} from '../../context/CartContext'
import './index.css'

const parseNumber = value => {
  const parsedValue = parseFloat(String(value).replace(/[^0-9.]/g, ''))
  return Number.isNaN(parsedValue) ? 0 : parsedValue
}

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const total = Number(
        cartList
          .reduce(
            (sum, eachCartItem) =>
              sum +
              parseNumber(eachCartItem.price) * parseNumber(eachCartItem.count),
            0,
          )
          .toFixed(2),
      )
      const itemCount = cartList.reduce(
        (sum, eachCartItem) => sum + parseNumber(eachCartItem.count),
        0,
      )

      return (
        <div className="cart-summary-container">
          <div className="cart-summary-total">
            <p className="order-total-value">
              Total ({itemCount} items):
            </p>
            <p data-testid="total-price">₹{total}</p>
          </div>
          {cartList.length > 0 && (
            <Link to="/payment" className="checkout-button">
              Checkout
            </Link>
          )}
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
