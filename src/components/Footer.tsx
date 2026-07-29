import { Container } from 'react-bootstrap'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-top py-4 mt-5 text-center text-muted">
      <Container>
        <p className="mb-1">
          &copy; {year} Your name here. All rights reserved.
        </p>
        <p className="mb-0 small">Protótipo Design System</p>
      </Container>
    </footer>
  )
}
