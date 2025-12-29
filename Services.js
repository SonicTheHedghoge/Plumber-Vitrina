// pages/Services.js
import React from 'react';
import { Container, Row, Col, Card, Accordion } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Réparation de Fuites",
      icon: "💧",
      description: "Détection et réparation rapide de fuites dans les tuyaux, robinets et appareils sanitaires.",
      price: "À partir de 45 DT"
    },
    {
      id: 2,
      title: "Installation de Sanitaires",
      icon: "🚽",
      description: "Installation professionnelle de toilettes, éviers, douches et baignoires avec garantie.",
      price: "À partir de 120 DT"
    },
    {
      id: 3,
      title: "Chauffe-Eau",
      icon: "🔥",
      description: "Installation, réparation et entretien de chauffe-eau électriques et à gaz.",
      price: "À partir de 80 DT"
    },
    {
      id: 4,
      title: "Plomberie Résidentielle",
      icon: "🏠",
      description: "Services complets pour maisons individuelles : rénovations, installations neuves, entretien.",
      price: "Sur devis"
    },
    {
      id: 5,
      title: "Plomberie Commerciale",
      icon: "🏢",
      description: "Solutions adaptées aux besoins des entreprises, restaurants, hôtels et bureaux.",
      price: "Sur devis"
    },
    {
      id: 6,
      title: "Débouchage de Canalisations",
      icon: "疏通",
      description: "Débouchage rapide de canalisations bouchées avec des techniques non destructives.",
      price: "À partir de 60 DT"
    }
  ];

  const faqs = [
    {
      question: "Combien de temps pour une intervention d'urgence ?",
      answer: "Nous garantissons une arrivée sur les lieux dans l'heure suivant votre appel pour les urgences."
    },
    {
      question: "Proposez-vous des garanties sur vos travaux ?",
      answer: "Oui, tous nos travaux bénéficient d'une garantie de 2 ans sur main-d'œuvre et pièces."
    },
    {
      question: "Travaillez-vous le week-end et jours fériés ?",
      answer: "Oui, notre service d'urgence est disponible 24/7, y compris les week-ends et jours fériés."
    },
    {
      question: "Avez-vous des certifications ?",
      answer: "Nos plombiers sont certifiés par le ministère tunisien de l'Équipement et formés aux normes internationales."
    }
  ];

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">Nos Services de Plomberie</h1>
      
      <Row>
        {services.map(service => (
          <Col md={6} lg={4} className="mb-4" key={service.id}>
            <Card className="h-100 border-primary">
              <Card.Body className="d-flex flex-column">
                <div className="service-icon bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mb-3 mx-auto" style={{ width: '70px', height: '70px' }}>
                  <span className="fs-3">{service.icon}</span>
                </div>
                <Card.Title className="text-center">{service.title}</Card.Title>
                <Card.Text className="flex-grow-1">{service.description}</Card.Text>
                <div className="mt-auto">
                  <div className="text-primary fw-bold text-center mb-3">{service.price}</div>
                  <div className="text-center">
                    <Link to="/contact" className="btn btn-outline-primary">Demander un devis</Link>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="mt-5">
        <h2 className="mb-4">Questions Fréquentes</h2>
        <Accordion>
          {faqs.map((faq, index) => (
            <Accordion.Item eventKey={index.toString()} key={index}>
              <Accordion.Header>{faq.question}</Accordion.Header>
              <Accordion.Body>{faq.answer}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </Container>
  );
};

export default Services;
