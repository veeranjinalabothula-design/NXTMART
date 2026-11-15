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

      const total = cartList.reduce(
        (acc, item) => acc + parseNumber(item.price) * parseNumber(item.count),
        0,
      )

      const totalItems = cartList.length

      return (
        <div className="cart-list-container">
          <h1 className="cart-total-heading">Total ({totalItems} items) :</h1>
          <p className="cart-total-price" data-testid="total-price">
            ₹{total}
          </p>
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
