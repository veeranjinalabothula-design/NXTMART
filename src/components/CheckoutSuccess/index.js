import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const CheckoutSuccess = () => (
  <>
    <Header />
    <div className="checkout-success-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-success-img.png"
        alt="success"
        className="success-image"
      />
      <h1>Thank you for ordering</h1>
      <Link to="/products">
        <button type="button">Return to Homepage</button>
      </Link>
    </div>
  </>
)

export default CheckoutSuccess
