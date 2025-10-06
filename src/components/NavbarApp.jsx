import {Navbar, Container, Nav} from 'react-bootstrap';
import {Link} from 'react-router-dom';

function NavbarApp() {
    return (
        <Navbar bg="light" expand="lg" 
        className="shadow-sm">
            <Container>
                <Navbar.Brand as={Link} to="/"></Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="ms-auto">
                    <Nav.Link as={Link} to="/">Inicio</Nav.Link>
                    <Nav.Link as={Link} to="/crear">Nueva Receta</Nav.Link>
                </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavbarApp;