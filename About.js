// pages/About.js
import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const About = () => {
  const milestones = [
    {
      year: "2009",
      event: "Fondation de Plomberie Express Tunis par Amine Ben Salah"
    },
    {
      year: "2012",
      event: "Extension des services à toute la région de Tunis"
    },
    {
      year: "2015",
      event: "Équipe agrandie à 8 plombiers certifiés"
    },
    {
      year: "2018",
      event: "Introduction du service d'urgence 24/7"
    },
    {
      year: "2021",
      event: "Partenariat avec les principales marques de matériel sanitaire"
    },
    {
      year: "2024",
      event: "Lancement du site web et expansion vers les zones commerciales"
    }
  ];

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">À Propos de Nous</h1>
      
      <Row className="mb-5">
        <Col md={6}>
          <h2>Notre Histoire</h2>
          <p>
            Fondée en 2009 par Amine Ben Salah, Plomberie Express Tunis a commencé comme une petite entreprise familiale 
            spécialisée dans les réparations de plomberie résidentielle. Au fil des années, nous avons élargi nos services 
            pour devenir un leader reconnu dans le domaine de la plomberie à Tunis.
          </p>
          <p>
            Notre réputation repose sur un service client exceptionnel, des interventions rapides et des tarifs compétitifs. 
            Nous sommes fiers d'avoir servi plus de 500 clients satisfaits dans toute la région de Tunis.
          </p>
        </Col>
        <Col md={6}>
          <div className="bg-light rounded p-4 h-100">
            <h3 className="mb-4">Nos Valeurs</h3>
            <ul>
              <li><strong>Fiabilité :</strong> Nous respectons nos engagements et arrivons à l'heure convenue</li>
              <li><strong>Qualité :</strong> Travail soigné avec des matériaux de première qualité</li>
              <li><strong>Transparence :</strong> Devis clairs sans frais cachés</li>
              <li><strong>Disponibilité :</strong> Service d'urgence 24/7 pour les situations critiques</li>
              <li><strong>Respect :</strong> Respect des lieux et de la clientèle</li>
            </ul>
          </div>
        </Col>
      </Row>
      
      <h2 className="mb-4">Notre Parcours</h2>
      <Row>
        {milestones.map((milestone, index) => (
          <Col md={6} lg={4} className="mb-4" key={index}>
            <Card className="h-100 border-primary">
              <Card.Body>
                <div className="text-primary fw-bold mb-2">{milestone.year}</div>
                <Card.Text>{milestone.event}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      
      <div className="mt-5">
        <h2 className="mb-4">Notre Équipe</h2>
        <p>
          Notre équipe est composée de 12 plombiers certifiés avec une expérience moyenne de 8 ans. 
          Tous nos techniciens sont formés aux dernières normes de sécurité et de plomberie. 
          Nous investissons continuellement dans la formation de notre personnel pour garantir 
          un service de qualité supérieure à nos clients.
        </p>
        <p>
          Chaque membre de notre équipe porte fièrement l'uniforme de Plomberie Express Tunis 
          et est équipé des outils professionnels nécessaires pour effectuer tout type de travail 
          de plomberie avec précision et efficacité.
        </p>
      </div>
    </Container>
  );
};

export default About;
