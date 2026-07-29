import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  Accordion,
  Badge,
  Breadcrumb,
  Button,
  ButtonGroup,
  Card,
  Col,
  Container,
  Dropdown,
  Form,
  InputGroup,
  Modal,
  Nav,
  Offcanvas,
  OverlayTrigger,
  Pagination,
  Popover,
  Row,
  SplitButton,
  Spinner,
  Tab,
  Table,
  Tabs,
  ToggleButton,
  ToggleButtonGroup,
} from 'react-bootstrap'

export const Route = createFileRoute('/')({ component: App })

const VARIANTS = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'light',
  'dark',
]

function TodoBadge({ children }: { children: string }) {
  return (
    <Badge bg="warning" text="dark" className="fw-normal align-middle">
      {children}
    </Badge>
  )
}

function SectionTitle({
  children,
  todo,
}: {
  children: string
  todo?: string
}) {
  return (
    <p className="text-uppercase small fw-bold text-muted mb-3 d-flex align-items-center flex-wrap gap-2">
      {children}
      {todo && <TodoBadge>{todo}</TodoBadge>}
    </p>
  )
}

const popover = (
  <Popover id="popover-basic">
    <Popover.Header as="h3">Popover</Popover.Header>
    <Popover.Body>
      Conteúdo do popover para validar contraste, borda e espaçamento.
    </Popover.Body>
  </Popover>
)

function App() {
  const [showModal, setShowModal] = useState(false)
  const [showDrawer, setShowDrawer] = useState(false)
  const [radioValue, setRadioValue] = useState('1')

  return (
    <Container className="py-5">

      {/* Buttons */}
      <Card body className="mb-4">
        <SectionTitle todo="TODO incluir estilos xs">Buttons</SectionTitle>
        <div className="d-flex flex-wrap gap-2">
          {VARIANTS.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
        </div>
        <div className="d-flex flex-wrap gap-2 mt-3">
          {VARIANTS.map((variant) => (
            <Button key={variant} variant={`outline-${variant}`}>
              {variant}
            </Button>
          ))}
        </div>
        <div className="d-flex flex-wrap align-items-center gap-2 mt-3">
          <Button variant="primary" disabled>
            disabled
          </Button>
          <Button variant="primary" active>
            active
          </Button>
          <Button variant="primary">
            <Spinner
              as="span"
              animation="border"
              size="sm"
              role="status"
              aria-hidden="true"
              className="me-2"
            />
            loading
          </Button>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2 mt-3">
          <Button variant="primary" className="rounded-pill">
            Pill
          </Button>
          <Button variant="outline-primary" className="rounded-pill">
            Pill outline
          </Button>
        </div>

        <p className="text-uppercase small fw-bold text-muted mb-3 mt-4">
          Dropdown, Button Group &amp; Split Button
        </p>
        <div className="d-flex flex-wrap align-items-center gap-2">
          <ButtonGroup>
            <Button variant="outline-primary">Left</Button>
            <Button variant="outline-primary">Middle</Button>
            <Button variant="outline-primary">Right</Button>
          </ButtonGroup>

          <Dropdown>
            <Dropdown.Toggle variant="primary" id="dropdown-primary">
              Dropdown
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item href="#action1">Ação 1</Dropdown.Item>
              <Dropdown.Item href="#action2">Ação 2</Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item href="#action3">Ação 3</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <SplitButton
            id="split-button-primary"
            title="Ação"
            variant="primary"
          >
            <Dropdown.Item eventKey="1">Opção 1</Dropdown.Item>
            <Dropdown.Item eventKey="2">Opção 2</Dropdown.Item>
            <Dropdown.Divider />
            <Dropdown.Item eventKey="3">Opção 3</Dropdown.Item>
          </SplitButton>
        </div>

        <p className="text-uppercase small fw-bold text-muted mb-3 mt-4">
          Radio como botões
        </p>
        <ToggleButtonGroup
          type="radio"
          name="radio-buttons"
          value={radioValue}
          onChange={setRadioValue}
        >
          <ToggleButton id="radio-btn-1" value="1" variant="outline-primary">
            Opção 1
          </ToggleButton>
          <ToggleButton id="radio-btn-2" value="2" variant="outline-primary">
            Opção 2
          </ToggleButton>
          <ToggleButton id="radio-btn-3" value="3" variant="outline-primary">
            Opção 3
          </ToggleButton>
        </ToggleButtonGroup>
      </Card>

      {/* Badges */}
      <Card body className="mb-4">
        <SectionTitle todo="TODO utilizar modelo CAS e incluir a outra variante com outro nome">
          Badges
        </SectionTitle>
        <div className="d-flex flex-wrap gap-2">
          {VARIANTS.map((variant) => (
            <Badge key={variant} bg={variant}>
              {variant}
            </Badge>
          ))}
        </div>
      </Card>

      {/* Forms */}
      <Row className="g-3 mb-4">
        <Col lg={6}>
          <Card body className="h-100">
            <SectionTitle todo="TODO incluir inputs clean internos e CAS">
              Form Controls
            </SectionTitle>
            <Form>
              <Form.Group className="mb-3" controlId="showcaseName">
                <Form.Label>Nome</Form.Label>
                <Form.Control type="text" placeholder="Digite seu nome" />
              </Form.Group>
              <Form.Group className="mb-3" controlId="showcaseSelect">
                <Form.Label>Select</Form.Label>
                <Form.Select>
                  <option>Opção 1</option>
                  <option>Opção 2</option>
                  <option>Opção 3</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Valor</Form.Label>
                <InputGroup>
                  <InputGroup.Text>R$</InputGroup.Text>
                  <Form.Control type="text" placeholder="0,00" />
                </InputGroup>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Usuário</Form.Label>
                <InputGroup>
                  <InputGroup.Text>@</InputGroup.Text>
                  <Form.Control type="text" placeholder="usuario" />
                  <Button variant="outline-secondary">Verificar</Button>
                </InputGroup>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Check type="checkbox" label="Checkbox" defaultChecked />
                <Form.Check type="checkbox" label="Checkbox desabilitado" disabled />
                <Form.Check type="radio" name="radioGroup" label="Radio 1" defaultChecked />
                <Form.Check type="radio" name="radioGroup" label="Radio 2" />
                <Form.Check type="switch" label="Switch" defaultChecked />
              </Form.Group>
              <Form.Range className="mb-3" />
              <Button variant="primary" type="button">
                Enviar
              </Button>
            </Form>
          </Card>
        </Col>
        <Col lg={6}>
          <Card body className="h-100">
            <SectionTitle todo="TODO incluir modelo CAS">Tabs</SectionTitle>
            <Tabs defaultActiveKey="tab1" className="mb-3">
              <Tab eventKey="tab1" title="Tab 1">
                <p className="text-muted small mb-0 pt-2">
                  Conteúdo da primeira aba.
                </p>
              </Tab>
              <Tab eventKey="tab2" title="Tab 2">
                <p className="text-muted small mb-0 pt-2">
                  Conteúdo da segunda aba.
                </p>
              </Tab>
              <Tab eventKey="tab3" title="Disabled" disabled>
                <p className="text-muted small mb-0 pt-2">—</p>
              </Tab>
            </Tabs>

            <Nav variant="pills" defaultActiveKey="pill1" className="mb-3">
              <Nav.Item>
                <Nav.Link eventKey="pill1">Pill 1</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="pill2">Pill 2</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="pill3" disabled>
                  Disabled
                </Nav.Link>
              </Nav.Item>
            </Nav>

            <SectionTitle todo="TODO incluir modelo CAS">
              Breadcrumb
            </SectionTitle>
            <Breadcrumb>
              <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
              <Breadcrumb.Item href="#">Categoria</Breadcrumb.Item>
              <Breadcrumb.Item active>Página atual</Breadcrumb.Item>
            </Breadcrumb>
          </Card>
        </Col>
      </Row>

      {/* Accordion & Pagination */}
      <Row className="g-3 mb-4">
        <Col lg={6}>
          <Card body className="h-100">
            <SectionTitle todo="TODO incluir modelo CAS">Accordion</SectionTitle>
            <Accordion defaultActiveKey="0">
              <Accordion.Item eventKey="0">
                <Accordion.Header>Item 1</Accordion.Header>
                <Accordion.Body>
                  Conteúdo do primeiro item do accordion.
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="1">
                <Accordion.Header>Item 2</Accordion.Header>
                <Accordion.Body>
                  Conteúdo do segundo item do accordion.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>

            <div className="mt-4">
              <SectionTitle todo="TODO incluir modelo CAS como variante clean">
                Pagination
              </SectionTitle>
            </div>
            <Pagination className="mb-0">
              <Pagination.First />
              <Pagination.Prev />
              <Pagination.Item active>{1}</Pagination.Item>
              <Pagination.Item>{2}</Pagination.Item>
              <Pagination.Item>{3}</Pagination.Item>
              <Pagination.Ellipsis />
              <Pagination.Item>{10}</Pagination.Item>
              <Pagination.Next />
              <Pagination.Last />
            </Pagination>
          </Card>
        </Col>
        <Col lg={6}>
          <Card body className="h-100">
            <SectionTitle todo="TODO incluir modelo interno e modelo CAS">
              Table
            </SectionTitle>
            <Table striped bordered hover responsive size="sm">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Nome</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Item A</td>
                  <td>
                    <Badge bg="success">Ativo</Badge>
                  </td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Item B</td>
                  <td>
                    <Badge bg="warning">Pendente</Badge>
                  </td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Item C</td>
                  <td>
                    <Badge bg="danger">Inativo</Badge>
                  </td>
                </tr>
              </tbody>
            </Table>
          </Card>
        </Col>
      </Row>

      {/* Cards */}
      <SectionTitle todo="TODO incluir estilo interno">Cards</SectionTitle>
      <Row className="g-3 mb-4">
        {['Card A', 'Card B', 'Card C', 'Card D'].map((title, i) => (
          <Col key={title} sm={6} lg={3}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="fs-6">{title}</Card.Title>
                <Card.Text className="small text-muted">
                  Exemplo de card com texto de apoio para testar contraste.
                </Card.Text>
                <Button variant={VARIANTS[i % VARIANTS.length]} size="sm">
                  Ação
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Modal, Popover & Drawer */}
      <Card body className="mb-4">
        <SectionTitle>Modal, Popover &amp; Drawer</SectionTitle>
        <div className="d-flex flex-wrap align-items-center gap-2">
          <Button variant="outline-primary" onClick={() => setShowModal(true)}>
            Abrir Modal
          </Button>

          <OverlayTrigger
            trigger="click"
            placement="top"
            overlay={popover}
            rootClose
          >
            <Button variant="outline-secondary">Abrir Popover</Button>
          </OverlayTrigger>

          <Button variant="outline-primary" onClick={() => setShowDrawer(true)}>
            Abrir Drawer
          </Button>
          <TodoBadge>TODO incluir modelo CAS</TodoBadge>
        </div>
      </Card>

      {/* Alerts */}
      <Card body className="mb-4">
        <p className="text-uppercase small fw-bold text-muted mb-3 d-flex align-items-center flex-wrap gap-2">
          Alerts
          <TodoBadge>
            TODO incluir botões que chamam os alerts internos
          </TodoBadge>
          <TodoBadge>TODO verificar modelo do CAS de alerts</TodoBadge>
        </p>
      </Card>

      <Offcanvas
        show={showDrawer}
        onHide={() => setShowDrawer(false)}
        placement="end"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Drawer de exemplo</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          Conteúdo do drawer para validar cor de fundo, borda e overlay.
        </Offcanvas.Body>
      </Offcanvas>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Exemplo de Modal</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Conteúdo do modal para validar cor de fundo, borda e botão de fechar.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Fechar
          </Button>
          <Button variant="primary" onClick={() => setShowModal(false)}>
            Confirmar
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  )
}
