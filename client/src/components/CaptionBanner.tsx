import React, { FunctionComponent } from 'react'

type BannerProps = {
  text: string
}

const CaptionBanner: FunctionComponent<BannerProps> = ({ text }) => {
  return (
    <header className="page-header">
      <h1>{text}</h1>
    </header>
  )
}

export default CaptionBanner
