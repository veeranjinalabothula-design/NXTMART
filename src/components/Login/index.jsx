import {Component} from 'react'
import {Redirect, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showErrorMsg: false,
    errorMsg: '',
    showPassword: false,
    isSubmitting: false,
  }

  onChangeUsername = event => {
    this.setState({
      username: event.target.value,
      showErrorMsg: false,
    })
  }

  onChangePassword = event => {
    this.setState({
      password: event.target.value,
      showErrorMsg: false,
    })
  }

  onChangeShowPassword = event => {
    this.setState({showPassword: event.target.checked})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
      path: '/',
    })

    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showErrorMsg: true, errorMsg, isSubmitting: false})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    this.setState({isSubmitting: true, showErrorMsg: false})

    const userDetails = {username, password}
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(apiUrl, options)
      const data = await response.json()

      if (response.ok === true && data.jwt_token) {
        this.onSubmitSuccess(data.jwt_token)
      } else {
        this.onSubmitFailure(
          data.error_msg || 'Unable to log in. Please try again.',
        )
      }
    } catch {
      this.onSubmitFailure('Something went wrong. Please try again.')
    }
  }

  render() {
    const {
      username,
      password,
      showErrorMsg,
      errorMsg,
      showPassword,
      isSubmitting,
    } = this.state
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    const passwordType = showPassword ? 'text' : 'password'

    return (
      <div className="login-container">
        <form className="form-container" onSubmit={this.submitForm}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
            alt="login website logo"
            className="login-website-logo"
          />
          <h1 className="login-heading">Login</h1>

          <label htmlFor="username" className="input-label">
            USERNAME
          </label>
          <input
            type="text"
            id="username"
            className="username-input-field"
            autoComplete="username"
            required
            value={username}
            onChange={this.onChangeUsername}
            placeholder="Username"
          />

          <label htmlFor="password" className="input-label">
            PASSWORD
          </label>
          <input
            type={passwordType}
            id="password"
            className="password-input-field"
            autoComplete="current-password"
            required
            value={password}
            onChange={this.onChangePassword}
            placeholder="Password"
          />

          <label htmlFor="showPassword" className="show-password-label">
            <input
              type="checkbox"
              id="showPassword"
              checked={showPassword}
              onChange={this.onChangeShowPassword}
            />
            Show Password
          </label>

          <button
            type="submit"
            className="login-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>

          {showErrorMsg && <p className="error-message">*{errorMsg}</p>}
        </form>
      </div>
    )
  }
}

export default withRouter(Login)
