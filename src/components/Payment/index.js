import {Link} from 'react-router-dom'
import Header from '../Header'

import './index.css'

const Payment = () => (
  <>
    <Header />
    <div className="payment-container">
      <h1 className="payment-heading">Payment Successful</h1>
      <p className="payment-message">Thank you for ordering</p>
      <Link to="/">
        <button type="button" className="return-home-button">
          Return to Homepage
        </button>
      </Link>
    </div>
  </>
)

export default Payment
