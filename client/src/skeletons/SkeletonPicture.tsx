import React, { FunctionComponent } from 'react'
import Shimmer from './Shimmer'

const SkeletonArticle: FunctionComponent = () => {
  return (
    <div className="skeleton-wrapper">
      <div className="skeleton-picture" />
      <Shimmer />
    </div>
  )
}

export default SkeletonArticle
