import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Navbar as BootstrapNavbar,
  Nav,
  Container,
} from "react-bootstrap";

function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();

  const pages = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/skills", label: "Skills" },
    { path: "/projects", label: "Projects" },
    { path: "/cv", label: "My CV" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <BootstrapNavbar
      bg="dark"
      variant="dark"
      expand="lg"
      sticky="top"
      expanded={expanded}
      onToggle={setExpanded}
      className="shadow"
    >
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/">
          Andile Zameko
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle
          aria-controls="portfolio-navigation"
        />

        <BootstrapNavbar.Collapse id="portfolio-navigation">
          <Nav className="ms-auto">
            {pages.map((page) => (
              <Nav.Link
                key={page.path}
                as={Link}
                to={page.path}
                active={location.pathname === page.path}
                onClick={() => setExpanded(false)}
              >
                {page.label}
              </Nav.Link>
            ))}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
