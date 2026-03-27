import { Container, Badge, Button } from 'react-bootstrap';

function Hero() {
  return (
    <section id="home" className="hero-section py-5 text-center text-white">
      <Container className="py-5">
        <Badge bg="success" className="mb-3 px-3 py-2 fs-6">
          ✅ Available for Work
        </Badge>
        <h1 className="display-3 fw-bold mt-2 mb-3">
          Hi, I'm <span className="text-warning">John Doe</span>
        </h1>
        <p className="lead fs-4 mb-4 text-light">
          Full-Stack Developer · UI/UX Enthusiast · Open Source Contributor
        </p>
        <p className="mb-5 text-secondary fs-5 mx-auto" style={{ maxWidth: '600px' }}>
          I build fast, responsive, and beautiful web experiences using modern technologies
          like React, Node.js, and cloud platforms.
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Button variant="warning" size="lg" href="#projects" className="px-4 fw-semibold">
            View My Work
          </Button>
          <Button variant="outline-light" size="lg" href="#contact" className="px-4 fw-semibold">
            Get In Touch
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
