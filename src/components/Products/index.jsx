import ProductCard from '../ProductCard'

import './index.css'

const Products = props => {
  const {categoryName, productsList} = props

  return (
    <div className="products-container">
      <h1 className="products-heading">{categoryName}</h1>
      <ul className="products-list">
        {productsList.map(eachProduct => (
          <ProductCard details={eachProduct} key={eachProduct.id} />
        ))}
      </ul>
    </div>
  )
}

export default Products
