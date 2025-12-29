// components/Footer.js
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container>
        <Row>
          <Col md={4}>
            <h5>Plomberie Express Tunis</h5>
            <p className="text-muted">Service de plomberie fiable et rapide à Tunis depuis 2009</p>
          </Col>
          <Col md={4}>
            <h5>Liens Rapides</h5>
            <ul className="list-unstyled">
              <li><Link to="/services" className="text-light">Nos Services</Link></li>
              <li><Link to="/testimonials" className="text-light">Témoignages</Link></li>
              <li><Link to="/about" className="text-light">À Propos</Link></li>
              <li><Link to="/contact" className="text-light">Contact</Link></li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>Contact</h5>
            <p>
              Ariana, Tunisie<br />
              Téléphone: +216 71 234 567<br />
              Email: contact@plomberie-express.tn
            </p>
          </Col>
        </Row>
        <hr className="bg-secondary" />
        <Row>
          <Col md={6}>
            <p>&copy; 2024 Plomberie Express Tunis. Tous droits réservés.</p>
          </Col>
          <Col md={6} className="text-md-end">
            <Link to="/privacy" className="text-light me-3">Politique de Confidentialité</Link>
            <Link to="/terms" className="text-light">Conditions d'Utilisation</Link>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
