import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack online store with cart, auth, and Stripe payments. Built with React, Node.js, and MongoDB.',
    tags: ['React', 'Node.js', 'MongoDB'],
    color: '#4f46e5',
    icon: '🛒',
    link: '#',
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A Trello-inspired Kanban board with drag-and-drop support, real-time updates via WebSockets.',
    tags: ['React', 'Socket.io', 'PostgreSQL'],
    color: '#0891b2',
    icon: '📋',
    link: '#',
  },
  {
    id: 3,
    title: 'AI Chat Assistant',
    description: 'A chatbot powered by OpenAI GPT-4 with conversation history and code syntax highlighting.',
    tags: ['Python', 'FastAPI', 'OpenAI'],
    color: '#059669',
    icon: '🤖',
    link: '#',
  },
  {
    id: 4,
    title: 'Portfolio Website',
    description: 'This very portfolio! Built with React Vite & React Bootstrap, featuring a responsive layout.',
    tags: ['React', 'Bootstrap', 'Vite'],
    color: '#d97706',
    icon: '🌐',
    link: '#',
  },
  {
    id: 5,
    title: 'Weather Dashboard',
    description: 'Real-time weather app with 7-day forecasts, maps, and geolocation using OpenWeather API.',
    tags: ['React', 'REST API', 'Chart.js'],
    color: '#7c3aed',
    icon: '⛅',
    link: '#',
  },
  {
    id: 6,
    title: 'Blog CMS',
    description: 'A headless CMS with Markdown support, comments, tagging, and SEO-friendly slugs.',
    tags: ['Next.js', 'Prisma', 'MySQL'],
    color: '#be123c',
    icon: '✍️',
    link: '#',
  },
];

function Projects() {
  return (
    <section id="projects" className="py-5 projects-section">
      <Container>
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-white">My Projects</h2>
          <p className="text-secondary fs-5">A selection of my recent work</p>
        </div>
        <Row>
          {projects.map((project) => (
            <Col key={project.id} lg={4} md={6} className="mb-4">
              <Card className="project-card h-100 border-0">
                <div
                  className="card-img-top d-flex align-items-center justify-content-center"
                  style={{
                    background: `linear-gradient(135deg, ${project.color}33, ${project.color}66)`,
                    height: '140px',
                    fontSize: '4rem',
                    borderRadius: '12px 12px 0 0',
                  }}
                >
                  {project.icon}
                </div>
                <Card.Body className="d-flex flex-column p-4">
                  <Card.Title className="fw-bold text-white fs-5">{project.title}</Card.Title>
                  <Card.Text className="text-secondary flex-grow-1">{project.description}</Card.Text>
                  <div className="d-flex flex-wrap gap-2 mb-3 mt-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        style={{ backgroundColor: project.color, opacity: 0.9 }}
                        className="px-2 py-1"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    variant="outline-light"
                    size="sm"
                    href={project.link}
                    className="mt-auto align-self-start"
                  >
                    View Project →
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Projects;
