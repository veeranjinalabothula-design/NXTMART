import {Link} from 'react-router-dom'
import './index.css'

const EmptyCartView = () => (
  <div className="empty-cart-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
      alt="empty cart"
      className="empty-cart-image"
    />
    <h1>Your cart is empty</h1>
    <Link to="/products">
      <button type="button">Shop Now</button>
    </Link>
  </div>
)

export default EmptyCartView
