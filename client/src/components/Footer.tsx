import React, { FunctionComponent } from 'react'

const Footer: FunctionComponent = () => {
  return (
    <footer className="footer">
      <span>
        &copy;&nbsp;
        {`${new Date().getFullYear()} ${import.meta.env.VITE_APP_COPYRIGHT}`}
      </span>
      <span>Made with React ❤️</span>
    </footer>
  )
}

export default Footer
