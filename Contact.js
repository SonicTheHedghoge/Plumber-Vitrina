// pages/Contact.js
import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send this data to your backend or GetForm
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">Contactez-Nous</h1>
      
      <Row>
        <Col md={6} className="mb-4">
          <h3>Formulaire de Contact</h3>
          {submitted && (
            <Alert variant="success">
              Merci pour votre message ! Nous vous contacterons dans les plus brefs délais.
            </Alert>
          )}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formName">
              <Form.Label>Nom complet</Form.Label>
              <Form.Control 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="formPhone">
              <Form.Label>Téléphone</Form.Label>
              <Form.Control 
                type="tel" 
                name="phone" 
                value={formData.phone} 
                onChange={handleChange} 
              />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="formService">
              <Form.Label>Service requis</Form.Label>
              <Form.Select 
                name="service" 
                value={formData.service} 
                onChange={handleChange}
              >
                <option value="">Sélectionnez un service</option>
                <option value="reparation">Réparation urgente</option>
                <option value="installation">Installation sanitaire</option>
                <option value="chauffe-eau">Chauffe-eau</option>
                <option value="debouchage">Débouchage</option>
                <option value="autre">Autre</option>
              </Form.Select>
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="formMessage">
              <Form.Label>Message</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={4} 
                name="message" 
                value={formData.message} 
                onChange={handleChange} 
                required 
              />
            </Form.Group>
            
            <Button variant="primary" type="submit" className="w-100">
              Envoyer le message
            </Button>
          </Form>
        </Col>
        
        <Col md={6}>
          <h3>Informations de Contact</h3>
          <div className="bg-light p-4 rounded mb-4">
            <h5>Adresse</h5>
            <p>
              45 Avenue Habib Bourguiba<br />
              2035 Ariana, Tunisie
            </p>
            
            <h5>Téléphone</h5>
            <p>+216 71 234 567</p>
            
            <h5>Email</h5>
            <p>contact@plomberie-express.tn</p>
            
            <h5>Horaires</h5>
            <p>
              Lundi - Vendredi: 8h00 - 18h00<br />
              Samedi: 9h00 - 14h00<br />
              Dimanche et jours fériés: Service d'urgence 24/7
            </p>
          </div>
          
          <h3>Nous Trouver</h3>
          <div className="map-placeholder bg-secondary text-white text-center p-5 rounded">
            <p className="mb-0">Carte interactive (intégration Google Maps)</p>
            <p className="mb-0">Ariana, Tunisie</p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact;
