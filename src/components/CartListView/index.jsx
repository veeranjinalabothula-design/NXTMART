import {CartContext} from '../../context/CartContext'
import CartItem from '../CartItem'

import './index.css'

const parseNumber = value => {
  const cleanedValue = String(value).replace(/[^0-9.]/g, '')
  const parsedValue = parseFloat(cleanedValue)
  return Number.isNaN(parsedValue) ? 0 : parsedValue
}

const CartListView = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      const total = Number(
        cartList
          .reduce(
            (acc, item) =>
              acc + parseNumber(item.price) * parseNumber(item.count),
            0,
          )
          .toFixed(2),
      )

      const totalItems = cartList.reduce(
        (count, item) => count + parseNumber(item.count),
        0,
      )

      return (
        <div className="cart-list-container">
          <div className="cart-total">
            <h2 className="cart-total-heading">Total ({totalItems} items)</h2>
            <p className="cart-total-price" data-testid="total-price">
              ₹{total}
            </p>
          </div>
          <ul className="cart-list">
            {cartList.map(eachItem => (
              <CartItem cartItemDetails={eachItem} key={eachItem.id} />
            ))}
          </ul>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartListView
