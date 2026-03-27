import { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-5 contact-section">
      <Container>
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-white">Get In Touch</h2>
          <p className="text-secondary fs-5">Have a project in mind? Let's talk!</p>
        </div>

        <Row className="justify-content-center">
          <Col lg={7} md={9}>
            {submitted && (
              <Alert variant="success" className="text-center fw-semibold">
                ✅ Message sent! I'll get back to you within 24 hours.
              </Alert>
            )}
            <div className="contact-form-card p-4 p-md-5 rounded-3">
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-4">
                      <Form.Label className="text-light fw-semibold">Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        placeholder="John Smith"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="form-input"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-4">
                      <Form.Label className="text-light fw-semibold">Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="form-input"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-4">
                  <Form.Label className="text-light fw-semibold">Subject</Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    placeholder="Project Inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="text-light fw-semibold">Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button type="submit" variant="warning" size="lg" className="fw-bold py-3">
                    Send Message 🚀
                  </Button>
                </div>
              </Form>
            </div>
          </Col>

          <Col lg={3} md={9} className="mt-4 mt-lg-0">
            <div className="contact-info p-4 rounded-3">
              <h5 className="text-white fw-bold mb-4">Contact Info</h5>
              {[
                { icon: '📧', label: 'Email', value: 'john@example.com' },
                { icon: '📍', label: 'Location', value: 'New York, USA' },
                { icon: '💼', label: 'LinkedIn', value: '/in/johndoe' },
                { icon: '🐙', label: 'GitHub', value: 'github.com/johndoe' },
              ].map((item) => (
                <div key={item.label} className="d-flex align-items-start mb-3 gap-3">
                  <span className="fs-4">{item.icon}</span>
                  <div>
                    <div className="text-secondary small">{item.label}</div>
                    <div className="text-white fw-semibold">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contact;
