import Category from '../Category'

import './index.css'

const Categories = props => {
  const {categoriesList, activeCategoryId, setActiveCategoryId} = props

  return (
    <ul className="categories-list">
      {categoriesList.map(eachCategory => (
        <Category
          categoryDetails={eachCategory}
          key={eachCategory.id}
          isActive={eachCategory.id === activeCategoryId}
          setActiveCategoryId={setActiveCategoryId}
        />
      ))}
    </ul>
  )
}

export default Categories
