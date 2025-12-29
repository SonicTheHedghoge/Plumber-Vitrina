// pages/Home.js
import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="hero-section bg-primary text-white py-5">
        <Container className="py-5">
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="display-4 fw-bold">Plomberie Express Tunis</h1>
              <p className="lead">Service de plomberie fiable et rapide à Tunis - Intervention 24/7</p>
              <p className="mb-4">Plus de 15 ans d'expérience dans la réparation et l'installation de systèmes de plomberie pour maisons et entreprises</p>
              <div className="d-flex gap-3">
                <Button as={Link} to="/contact" variant="light" size="lg">Contactez-nous</Button>
                <Button as={Link} to="/services" variant="outline-light" size="lg">Nos Services</Button>
              </div>
            </Col>
            <Col md={6} className="text-center">
              <div className="hero-image-placeholder bg-light rounded p-4">
                <div className="bg-secondary text-white p-5 rounded">
                  <h3>Image de plombier au travail</h3>
                  <p className="mb-0">(Zone d'image pour illustrer un plombier réparant un robinet)</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Stats Section */}
      <div className="bg-light py-5">
        <Container>
          <Row className="text-center">
            <Col md={4} className="mb-4">
              <div className="stat-card bg-white p-4 rounded shadow-sm">
                <h2 className="text-primary">500+</h2>
                <p className="mb-0">Clients satisfaits</p>
              </div>
            </Col>
            <Col md={4} className="mb-4">
              <div className="stat-card bg-white p-4 rounded shadow-sm">
                <h2 className="text-primary">1h</h2>
                <p className="mb-0">Temps de réponse</p>
              </div>
            </Col>
            <Col md={4} className="mb-4">
              <div className="stat-card bg-white p-4 rounded shadow-sm">
                <h2 className="text-primary">15+</h2>
                <p className="mb-0">Années d'expérience</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Services Highlights */}
      <Container className="py-5">
        <h2 className="text-center mb-5">Nos Services Principaux</h2>
        <Row>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-primary">
              <Card.Body>
                <div className="service-icon bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mb-3 mx-auto" style={{ width: '70px', height: '70px' }}>
                  <span className="fs-3">🔧</span>
                </div>
                <Card.Title className="text-center">Réparations Urgentes</Card.Title>
                <Card.Text>
                  Intervention 24/7 pour les fuites, robinets défectueux et problèmes de plomberie urgents.
                </Card.Text>
                <div className="text-center">
                  <Button as={Link} to="/services" variant="outline-primary">En savoir plus</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-primary">
              <Card.Body>
                <div className="service-icon bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mb-3 mx-auto" style={{ width: '70px', height: '70px' }}>
                  <span className="fs-3">🚿</span>
                </div>
                <Card.Title className="text-center">Installations Salle de Bain</Card.Title>
                <Card.Text>
                  Installation complète de sanitaires, douches, baignoires et systèmes de drainage.
                </Card.Text>
                <div className="text-center">
                  <Button as={Link} to="/services" variant="outline-primary">En savoir plus</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-primary">
              <Card.Body>
                <div className="service-icon bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mb-3 mx-auto" style={{ width: '70px', height: '70px' }}>
                  <span className="fs-3">🔥</span>
                </div>
                <Card.Title className="text-center">Chauffe-Eau</Card.Title>
                <Card.Text>
                  Installation, réparation et entretien de chauffe-eau électriques et à gaz.
                </Card.Text>
                <div className="text-center">
                  <Button as={Link} to="/services" variant="outline-primary">En savoir plus</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Testimonials Preview */}
      <div className="bg-light py-5">
        <Container>
          <h2 className="text-center mb-5">Ce que disent nos clients</h2>
          <Row>
            <Col md={6} className="mb-4">
              <Card>
                <Card.Body>
                  <div className="d-flex align-items-center mb-3">
                    <div className="bg-secondary rounded-circle d-flex align-items-center justify-content-center text-white me-3" style={{ width: '50px', height: '50px' }}>
                      <span>M</span>
                    </div>
                    <div>
                      <h5 className="mb-0">Mohamed Ali</h5>
                      <div className="text-warning">
                        ★★★★★
                      </div>
                    </div>
                  </div>
                  <Card.Text>
                    "Service rapide et professionnel. Le plombier est arrivé dans l'heure et a résolu mon problème de fuite. Je recommande vivement !"
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} className="mb-4">
              <Card>
                <Card.Body>
                  <div className="d-flex align-items-center mb-3">
                    <div className="bg-secondary rounded-circle d-flex align-items-center justify-content-center text-white me-3" style={{ width: '50px', height: '50px' }}>
                      <span>S</span>
                    </div>
                    <div>
                      <h5 className="mb-0">Sarra Ben Salah</h5>
                      <div className="text-warning">
                        ★★★★★
                      </div>
                    </div>
                  </div>
                  <Card.Text>
                    "Installation parfaite de ma nouvelle salle de bain. L'équipe était respectueuse et le travail impeccable. Merci !"
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
          <div className="text-center mt-4">
            <Button as={Link} to="/testimonials" variant="primary">Voir tous les témoignages</Button>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Home;
