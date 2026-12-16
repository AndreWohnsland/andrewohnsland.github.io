/// <reference types="vite-plugin-svgr/client" />

import React, { useContext } from 'react'
import { LinkContainer } from 'react-router-bootstrap'
import { Navbar, Nav, NavDropdown } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { AuthContext } from '../../contexts/AuthContext'
import { FaGithub } from 'react-icons/fa'
import { logoutUser } from '../../util/apiHelper'
import PictureSelection from './PictureSelection'

const NavBar: React.FC = () => {
  const { isAuth, setIsAuth } = useContext(AuthContext)
  const navigate = useNavigate()

  const logout = async () => {
    const success = await logoutUser()
    if (success) {
      setIsAuth(false)
      return navigate('/')
    }
  }

  return (
    <Navbar sticky="top" expand className="custom-navbar">
      <Navbar.Brand>{import.meta.env.VITE_APP_SHOWN_NAME}</Navbar.Brand>
      <Nav className="navbar-sections">
        <LinkContainer to="/">
          <Nav.Link>Home</Nav.Link>
        </LinkContainer>
        <LinkContainer to="/projects">
          <Nav.Link>Projects</Nav.Link>
        </LinkContainer>
        <LinkContainer to="/blog">
          <Nav.Link>Blog</Nav.Link>
        </LinkContainer>
        <PictureSelection />
        <LinkContainer to="/about">
          <Nav.Link>About</Nav.Link>
        </LinkContainer>
      </Nav>
      <Nav className="navbar-tools">
        <ThemeToggle />
        {isAuth && (
          <NavDropdown title="Admin" id="collasible-nav-dropdown" align="end">
            <LinkContainer to="/admin/projects">
              <NavDropdown.Item>Edit Projects</NavDropdown.Item>
            </LinkContainer>
            <LinkContainer to="/admin/blog">
              <NavDropdown.Item>Edit Blog Article</NavDropdown.Item>
            </LinkContainer>
            <LinkContainer to="/admin/image">
              <NavDropdown.Item>Manage Images</NavDropdown.Item>
            </LinkContainer>
            <LinkContainer to="/admin/changepassword">
              <NavDropdown.Item>Change Password</NavDropdown.Item>
            </LinkContainer>
            <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
          </NavDropdown>
        )}
        <Nav.Link
          href="https://github.com/AndreWohnsland"
          className="github"
          aria-label="GitHub"
        >
          <FaGithub size={24} />
          <span className="d-none d-sm-inline">GitHub</span>
        </Nav.Link>
      </Nav>
    </Navbar>
  )
}

export default NavBar
