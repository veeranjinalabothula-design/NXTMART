import {Link, NavLink, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="nav-header">
      <div className="nav-content">
        <Link to="/" className="website-logo-link">
          <img
            className="website-logo"
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
            alt="website logo"
          />
        </Link>

        <ul className="nav-menu">
          <li className="nav-menu-item">
            <NavLink
              exact
              to="/"
              className="nav-link"
              activeClassName="active-nav-link"
            >
              Home
            </NavLink>
          </li>
          <li className="nav-menu-item">
            <NavLink
              to="/cart"
              className="nav-link"
              activeClassName="active-nav-link"
            >
              Cart
            </NavLink>
          </li>
        </ul>

        <button type="button" className="logout-button" onClick={onClickLogout}>
          Logout
        </button>
      </div>
    </nav>
  )
}

export default withRouter(Header)
