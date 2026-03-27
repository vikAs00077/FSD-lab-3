import { Navbar, Nav, Container } from 'react-bootstrap';

function Navigation() {
  return (
    <Navbar bg="dark" variant="dark" sticky="top" className="py-3">
      <Container>
        <Navbar.Brand href="#home" className="fw-bold fs-4">
          &lt;MyPortfolio /&gt;
        </Navbar.Brand>
        <Nav className="ms-auto d-flex flex-row gap-3">
          <Nav.Link href="#home" className="text-white">Home</Nav.Link>
          <Nav.Link href="#projects" className="text-white">Projects</Nav.Link>
          <Nav.Link href="#contact" className="text-white">Contact</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default Navigation;
