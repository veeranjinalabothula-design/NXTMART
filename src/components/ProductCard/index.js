import {Component} from 'react'
import {CartContext} from '../../context/CartContext'

import './index.css'

class ProductCard extends Component {
  state = {quantity: 0}

  renderProductCard = () => (
    <CartContext.Consumer>
      {value => {
        const {quantity} = this.state
        const {details} = this.props
        const {id, name, weight, price, image} = details
        const {
          incrementCartItemQuantity,
          decrementCartItemQuantity,
          addCartItem,
        } = value

        const onClickAdd = () => {
          this.setState(
            prevState => ({quantity: prevState.quantity + 1}),
            () => {
              const {quantity: updatedQuantity} = this.state
              addCartItem({...details, count: updatedQuantity})
            },
          )
        }

        const onDecrementQuantity = () => {
          if (quantity >= 1) {
            this.setState(prevState => ({quantity: prevState.quantity - 1}))
            decrementCartItemQuantity(id)
          }
        }

        const onIncrementQuantity = () => {
          this.setState(prevState => ({quantity: prevState.quantity + 1}))
          incrementCartItemQuantity(id)
        }

        return (
          <li className="product-item" data-testid="product">
            <img src={image} alt={name} className="thumbnail" />
            <h1 className="title">{name}</h1>
            <p className="brand">{weight}</p>
            <div className="product-details">
              <p className="price">₹{price}</p>
              {quantity === 0 ? (
                <button
                  type="button"
                  className="btn"
                  data-testid="add-button"
                  onClick={onClickAdd}
                >
                  Add
                </button>
              ) : (
                <div className="controls">
                  <button
                    type="button"
                    className="control-btn"
                    data-testid="decrement-count"
                    onClick={onDecrementQuantity}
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
                    onClick={onIncrementQuantity}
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

  render() {
    return <>{this.renderProductCard()}</>
  }
}

export default ProductCard
