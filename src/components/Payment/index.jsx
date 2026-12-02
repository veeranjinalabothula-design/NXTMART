import {useContext, useEffect} from 'react'
import {Link} from 'react-router-dom'
import {CartContext} from '../../context/CartContext'
import Header from '../Header'
import Footer from '../Footer'

import './index.css'

const Payment = () => {
  const {removeAllCartItems} = useContext(CartContext)

  useEffect(() => {
    removeAllCartItems()
  }, [removeAllCartItems])

  return (
    <>
      <Header />
      <div className="payment-container">
        <h1 className="payment-heading">Payment Successful</h1>
        <p className="payment-message">Thank you for ordering</p>
        <Link to="/" className="return-home-button">
          Return to Homepage
        </Link>
      </div>
      <Footer />
    </>
  )
}

export default Payment
