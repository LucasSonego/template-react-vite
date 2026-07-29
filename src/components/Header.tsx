import { Link } from '@tanstack/react-router'
import { Container, Nav, Navbar } from 'react-bootstrap'

export default function Header() {
  return (
    <Navbar bg="light" expand="sm" sticky="top" className="border-bottom">
      <Container>
        <Navbar.Brand as={Link} to="/">
          Protótipo Design System
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/about">
              About
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
