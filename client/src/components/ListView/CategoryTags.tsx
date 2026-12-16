import React from 'react'

type CategoryTagsProps = {
  categories: string[]
}

const CategoryTags: React.FC<CategoryTagsProps> = ({ categories }) => {
  return (
    <span className="category-tags">
      {[...categories].sort().map((cat) => (
        <span key={cat}>{`#${cat}`}</span>
      ))}
    </span>
  )
}

export default CategoryTags
