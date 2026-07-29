import { createFileRoute } from '@tanstack/react-router'
import { Card, Container } from 'react-bootstrap'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return (
    <Container className="py-5">
      <Card body>
        <p className="text-uppercase small fw-bold text-muted mb-2">About</p>
        <h1 className="display-title display-5 fw-bold mb-3">
          A small starter with room to grow.
        </h1>
        <p className="mb-0 text-muted">
          Protótipo Design System — uma base limpa para validar componentes,
          cores e tipografia da marca antes de escalar para novas rotas.
        </p>
      </Card>
    </Container>
  )
}
