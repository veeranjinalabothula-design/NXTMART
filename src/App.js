import {Switch, Route, Redirect} from 'react-router-dom'

import Login from './components/Login'
import Home from './components/Home'
import Cart from './components/Cart'
import Payment from './components/Payment'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartContextProvider from './context/CartContext'

import './App.css'

const App = () => (
  <CartContextProvider>
    <Switch>
      <Route exact path="/login" component={Login} />
      <ProtectedRoute exact path="/" component={Home} />
      <ProtectedRoute exact path="/cart" component={Cart} />
      <ProtectedRoute exact path="/payment" component={Payment} />
      <Route exact path="/bad-path" component={NotFound} />
      <Redirect to="/bad-path" />
    </Switch>
  </CartContextProvider>
)

export default App
