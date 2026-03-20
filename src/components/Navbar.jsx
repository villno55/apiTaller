// importamos Link para navegar sin recargar
import { Link } from 'react-router-dom';

// componentes de react-bootstrap
import { Navbar, Nav, Container } from 'react-bootstrap';

function Navegacion() {
  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand>Mi App</Navbar.Brand>

        <Nav>
          {/* usamos "as={Link}" para que funcione con react router */}
          <Nav.Link as={Link} to="/">
            Home
          </Nav.Link>

          <Nav.Link as={Link} to="/tabla">
            Tabla
          </Nav.Link>

          <Nav.Link as={Link} to="/cards">
            Cards
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default Navegacion;
