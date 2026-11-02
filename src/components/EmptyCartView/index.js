import {Link} from 'react-router-dom'

import Header from '../Header'
import './index.css'

const EmptyCartView = () => (
  <>
    <Header />
    <div className="cart-empty-view-container">
      <img
        src="https://res.cloudinary.com/dezjxjqqp/image/upload/v1709977775/empty-cart_w3ff5y.png"
        alt="empty cart"
        className="cart-empty-img"
      />
      <h1 className="cart-empty-heading">Your cart is empty</h1>
      <Link to="/">
        <button type="button" className="shop-now-btn">
          Shop Now
        </button>
      </Link>
    </div>
  </>
)

export default EmptyCartView
