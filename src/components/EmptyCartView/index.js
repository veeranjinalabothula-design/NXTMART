import {Link} from 'react-router-dom'

import './index.css'

const EmptyCartView = () => (
  <div className="cart-empty-view-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
      alt="empty cart"
      className="cart-empty-img"
    />
    <h1 className="cart-empty-heading">Your cart is empty</h1>
    <Link to="/">
      <button type="button" className="shop-now-button">
        Shop Now
      </button>
    </Link>
  </div>
)

export default EmptyCartView
