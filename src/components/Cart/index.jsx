import {Component} from 'react'
import {Link} from 'react-router-dom'
import {CartContext} from '../../context/CartContext'
import Header from '../Header'
import CartListView from '../CartListView'
import EmptyCartView from '../EmptyCartView'
import Footer from '../Footer'

import './index.css'

class Cart extends Component {
  render() {
    return (
      <CartContext.Consumer>
        {value => {
          const {cartList, removeAllCartItems} = value
          const showEmptyView = cartList.length === 0

          return (
            <>
              <Header />
              <div className="cart-container">
                {showEmptyView ? (
                  <EmptyCartView />
                ) : (
                  <div className="cart-content-container">
                    <h1 className="cart-heading">My Cart</h1>
                    <button
                      type="button"
                      className="remove-all-button"
                      onClick={removeAllCartItems}
                    >
                      Remove All
                    </button>
                    <CartListView />
                    <Link
                      to="/payment"
                      className="checkout-button checkout-link"
                    >
                      Checkout
                    </Link>
                  </div>
                )}
              </div>
              <Footer />
            </>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default Cart
