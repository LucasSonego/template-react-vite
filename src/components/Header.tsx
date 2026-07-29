import { Link } from '@tanstack/react-router'
import { Container, Nav, Navbar } from 'react-bootstrap'

export default function Header() {
  return (
    <Navbar bg="light" expand="sm" sticky="top" className="border-bottom">
      <Container>
        <Navbar.Brand as={Link} to="/">
          TanStack Start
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
            <Nav.Link
              href="https://tanstack.com/start/latest/docs/framework/react/overview"
              target="_blank"
              rel="noreferrer"
            >
              Docs
            </Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link
              href="https://x.com/tan_stack"
              target="_blank"
              rel="noreferrer"
            >
              X
            </Nav.Link>
            <Nav.Link
              href="https://github.com/TanStack"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
