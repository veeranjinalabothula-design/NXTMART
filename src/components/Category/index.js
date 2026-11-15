import './index.css'

const Category = props => {
  const {categoryDetails, isActive, setActiveCategoryId} = props
  const {id, name, imageUrl} = categoryDetails

  const onClickCategory = () => {
    setActiveCategoryId(id)
  }

  const categoryClassName = isActive
    ? 'category-item active-category-item'
    : 'category-item'

  return (
    <li className={categoryClassName}>
      <button
        type="button"
        className="category-button"
        onClick={onClickCategory}
      >
        <img src={imageUrl} alt={name} className="category-image" />
        <p className="category-name">{name}</p>
      </button>
    </li>
  )
}

export default Category
