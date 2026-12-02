import {CartContext} from '../../context/CartContext'

import './index.css'

const ProductCard = ({details}) => (
  <CartContext.Consumer>
    {value => {
      const {
        addCartItem,
        cartList,
        decrementCartItemQuantity,
        incrementCartItemQuantity,
      } = value
      const {id, name, weight, price, image} = details
      const cartItem = cartList.find(eachItem => eachItem.id === id)
      const quantity = cartItem ? cartItem.count : 0
      const displayPrice = String(price).startsWith('₹') ? price : `₹${price}`

      return (
        <li className="product-item" data-testid="product">
          <img src={image} alt={name} className="thumbnail" />
          <h2 className="title">{name}</h2>
          <p className="brand">{weight}</p>
          <div className="product-details">
            <p className="price">{displayPrice}</p>
            {quantity === 0 ? (
              <button
                type="button"
                className="btn"
                data-testid="add-button"
                onClick={() => addCartItem({...details, count: 1})}
              >
                Add
              </button>
            ) : (
              <div className="controls">
                <button
                  type="button"
                  className="control-btn"
                  data-testid="decrement-count"
                  aria-label={`Decrease ${name} quantity`}
                  onClick={() => decrementCartItemQuantity(id)}
                >
                  -
                </button>
                <p className="quantity" data-testid="active-count">
                  {quantity}
                </p>
                <button
                  type="button"
                  className="control-btn"
                  data-testid="increment-count"
                  aria-label={`Increase ${name} quantity`}
                  onClick={() => incrementCartItemQuantity(id)}
                >
                  +
                </button>
              </div>
            )}
          </div>
        </li>
      )
    }}
  </CartContext.Consumer>
)

export default ProductCard
