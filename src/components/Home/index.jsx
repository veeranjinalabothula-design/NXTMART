import {Component} from 'react'
import Cookies from 'js-cookie'
import Header from '../Header'
import Categories from '../Categories'
import Products from '../Products'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    categoriesList: [],
    activeCategoryId: '',
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getCategoryList()
  }

  getCategoryList = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis2.ccbp.in/nxt-mart/category-list-details'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(apiUrl, options)
      const data = await response.json()

      if (response.ok === true) {
        if (!Array.isArray(data.categories) || data.categories.length === 0) {
          this.setState({apiStatus: apiStatusConstants.failure})
          return
        }

        const updatedData = data.categories.map(eachCategory => ({
          id: eachCategory.name,
          name: eachCategory.name,
          imageUrl:
            eachCategory.image_url ||
            eachCategory.products?.[0]?.image ||
            '',
          products: (eachCategory.products || []).map(eachProduct => ({
            id: eachProduct.id,
            name: eachProduct.name,
            weight: eachProduct.weight,
            price: eachProduct.price,
            image: eachProduct.image || eachProduct.image_url,
          })),
        }))

        this.setState({
          categoriesList: updatedData,
          activeCategoryId: updatedData[0].id,
          apiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({apiStatus: apiStatusConstants.failure})
      }
    } catch {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  setActiveCategoryId = categoryId => {
    this.setState({activeCategoryId: categoryId})
  }

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <div className="loader" role="status" aria-label="Loading products" />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-failure-view-img.png"
        alt="failure view"
        className="failure-view-image"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-description">We are having some trouble</p>
      <button
        type="button"
        className="retry-button"
        onClick={this.getCategoryList}
      >
        Retry
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {categoriesList, activeCategoryId} = this.state
    const activeCategoryDetails = categoriesList.find(
      eachCategory => eachCategory.id === activeCategoryId,
    )

    return (
      <div className="home-success-view">
        <Categories
          categoriesList={categoriesList}
          activeCategoryId={activeCategoryId}
          setActiveCategoryId={this.setActiveCategoryId}
        />
        {activeCategoryDetails && (
          <Products
            categoryName={activeCategoryDetails.name}
            productsList={activeCategoryDetails.products}
          />
        )}
      </div>
    )
  }

  render() {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return (
          <>
            <Header />
            {this.renderSuccessView()}
          </>
        )
      case apiStatusConstants.failure:
        return (
          <>
            <Header />
            {this.renderFailureView()}
          </>
        )
      case apiStatusConstants.inProgress:
        return (
          <>
            <Header />
            {this.renderLoadingView()}
          </>
        )
      default:
        return null
    }
  }
}

export default Home
