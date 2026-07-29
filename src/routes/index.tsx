import { createFileRoute } from '@tanstack/react-router'
import { Button, Card, Col, Container, ListGroup, Row } from 'react-bootstrap'

export const Route = createFileRoute('/')({ component: App })

const FEATURES = [
  [
    'Type-Safe Routing',
    'Routes and links stay in sync across every page.',
  ],
  [
    'Server Functions',
    'Call server code from your UI without creating API boilerplate.',
  ],
  [
    'Streaming by Default',
    'Ship progressively rendered responses for faster experiences.',
  ],
  [
    'Bootstrap Ready',
    'Build UI with react-bootstrap components, ready for your brand styles.',
  ],
]

function App() {
  return (
    <Container className="py-5">
      <Card body className="mb-4">
        <p className="text-uppercase small fw-bold text-muted mb-2">
          TanStack Start Base Template
        </p>
        <h1 className="display-title display-4 fw-bold mb-3">
          Start simple, ship quickly.
        </h1>
        <p className="lead text-muted mb-4">
          This base starter intentionally keeps things light: two routes, clean
          structure, and the essentials you need to build from scratch.
        </p>
        <div className="d-flex flex-wrap gap-2">
          <Button href="/about" variant="primary">
            About This Starter
          </Button>
          <Button
            href="https://tanstack.com/router"
            target="_blank"
            rel="noopener noreferrer"
            variant="outline-secondary"
          >
            Router Guide
          </Button>
        </div>
      </Card>

      <Row className="g-3 mb-4">
        {FEATURES.map(([title, desc]) => (
          <Col key={title} sm={6} lg={3}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="fs-6">{title}</Card.Title>
                <Card.Text className="small text-muted">{desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Card body>
        <p className="text-uppercase small fw-bold text-muted mb-2">
          Quick Start
        </p>
        <ListGroup variant="flush">
          <ListGroup.Item>
            Edit <code>src/routes/index.tsx</code> to customize the home page.
          </ListGroup.Item>
          <ListGroup.Item>
            Update <code>src/components/Header.tsx</code> and{' '}
            <code>src/components/Footer.tsx</code> for brand links.
          </ListGroup.Item>
          <ListGroup.Item>
            Add routes in <code>src/routes</code> and tweak visual tokens in{' '}
            <code>src/styles.css</code>.
          </ListGroup.Item>
        </ListGroup>
      </Card>
    </Container>
  )
}
