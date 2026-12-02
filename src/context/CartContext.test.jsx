import {useContext} from 'react'
import {fireEvent, render, screen} from '@testing-library/react'
import {afterEach, beforeEach, describe, expect, it} from 'vitest'
import CartContextProvider, {CartContext} from './CartContext'

const product = {
  id: 1,
  name: 'Orange',
  weight: '1kg',
  price: '₹100',
  image: 'orange.jpg',
}

const CartControls = () => {
  const {
    cartList,
    addCartItem,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
  } = useContext(CartContext)
  const itemCount = cartList.length > 0 ? cartList[0].count : 0

  return (
    <div>
      <button type="button" onClick={() => addCartItem({...product, count: 1})}>
        Add
      </button>
      <button
        type="button"
        onClick={() => incrementCartItemQuantity(product.id)}
      >
        Increase
      </button>
      <button
        type="button"
        onClick={() => decrementCartItemQuantity(product.id)}
      >
        Decrease
      </button>
      <output data-testid="item-count">{itemCount}</output>
    </div>
  )
}

describe('CartContextProvider', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    localStorage.clear()
  })

  it('updates and persists cart quantities, removing an item at zero', () => {
    render(
      <CartContextProvider>
        <CartControls />
      </CartContextProvider>,
    )

    fireEvent.click(screen.getByText('Add'))
    fireEvent.click(screen.getByText('Increase'))

    expect(screen.getByTestId('item-count').textContent).toBe('2')
    expect(JSON.parse(localStorage.getItem('cartData'))).toEqual([
      {...product, count: 2},
    ])

    fireEvent.click(screen.getByText('Decrease'))
    fireEvent.click(screen.getByText('Decrease'))

    expect(screen.getByTestId('item-count').textContent).toBe('0')
    expect(JSON.parse(localStorage.getItem('cartData'))).toEqual([])
  })
})
