// pages/Testimonials.js
import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Mohamed Ali",
      date: "15 Mars 2024",
      rating: 5,
      content: "Service rapide et professionnel. Le plombier est arrivé dans l'heure et a résolu mon problème de fuite. Je recommande vivement !"
    },
    {
      id: 2,
      name: "Sarra Ben Salah",
      date: "28 Février 2024",
      rating: 5,
      content: "Installation parfaite de ma nouvelle salle de bain. L'équipe était respectueuse et le travail impeccable. Merci !"
    },
    {
      id: 3,
      name: "Karim Toumi",
      date: "12 Janvier 2024",
      rating: 5,
      content: "J'ai fait appel à eux pour un débouchage urgent un dimanche soir. Intervention rapide et prix raisonnable. Très satisfaits !"
    },
    {
      id: 4,
      name: "Fatma Zouari",
      date: "5 Décembre 2023",
      rating: 4,
      content: "Installation de mon chauffe-eau effectuée dans les règles de l'art. Personnel compétent et prix compétitif par rapport aux autres entreprises."
    },
    {
      id: 5,
      name: "Hatem Mejri",
      date: "19 Novembre 2023",
      rating: 5,
      content: "Réparation de mes robinets dans ma boutique. Travail soigné et intervention rapide. Je referai appel à eux sans hésiter."
    }
  ];

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">Témoignages de Nos Clients</h1>
      <Row>
        {testimonials.map(testimonial => (
          <Col md={6} className="mb-4" key={testimonial.id}>
            <Card className="h-100">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="mb-0">{testimonial.name}</h5>
                  <small className="text-muted">{testimonial.date}</small>
                </div>
                <div className="mb-3">
                  {[...Array(5)].map((star, i) => (
                    <span 
                      key={i} 
                      className={i < testimonial.rating ? "text-warning" : "text-muted"}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <Card.Text>"{testimonial.content}"</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Testimonials;
