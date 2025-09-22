// HomePage.tsx
import React from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Card,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import { GitHub, LinkedIn, Twitter } from "@mui/icons-material";
import Navbar from "../Layouts/Navbar";

// Custom CSS for hover/animations
const styles = `
.hero {
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  color: white;
  min-height: 90vh;
  display: flex;
  align-items: center;
  text-align: center;
}
.hero h1 {
  font-size: 3rem;
  font-weight: bold;
}
.hero p {
  font-size: 1.2rem;
}
.card-hover {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border-radius: 16px;
  overflow: hidden;
}
.card-hover:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 8px 20px rgba(0,0,0,0.2);
}
.footer {
  background: #111;
  color: #bbb;
  padding: 2rem 0;
  text-align: center;
}
.footer a {
  color: #bbb;
  margin: 0 10px;
  transition: color 0.3s ease;
}
.footer a:hover {
  color: white;
}
`;

const HomePage: React.FC = () => {
  return (
    <>
      <style>{styles}</style>

      {/* Navbar */}
      <Navbar />
      {/* Hero Section */}
      <section className="hero">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Welcome to My Linkfolio 🚀</h1>
            <p className="mt-3">
              Showcase your projects, social links, and achievements in one
              modern portfolio.
            </p>
            <Button
              variant="light"
              size="lg"
              className="mt-4"
              style={{ borderRadius: "30px", padding: "0.6rem 2rem" }}
            >
              Get Started
            </Button>
          </motion.div>
        </Container>
      </section>

      {/* About Section */}
      <section id="about" className="py-5 bg-light">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <motion.img
                src="https://images.unsplash.com/photo-1581093588401-22d3436f4a49"
                alt="profile"
                className="img-fluid rounded-4 shadow"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              />
            </Col>
            <Col md={6} className="mt-4 mt-md-0">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="fw-bold mb-3">About Me</h2>
                <p>
                  I’m a passionate developer who loves crafting modern and
                  user-friendly applications. This Linkfolio is my personal
                  space where I bring all my work, links, and projects together.
                </p>
                <Button variant="primary" style={{ borderRadius: "25px" }}>
                  Learn More
                </Button>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-5">
        <Container>
          <h2 className="text-center fw-bold mb-5">My Work</h2>
          <Row>
            {["Project One", "Project Two", "Project Three"].map(
              (title, idx) => (
                <Col md={4} className="mb-4" key={idx}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <Card className="card-hover shadow-sm">
                      <Card.Img
                        variant="top"
                        src={`https://picsum.photos/400/250?random=${idx}`}
                      />
                      <Card.Body>
                        <Card.Title>{title}</Card.Title>
                        <Card.Text>
                          A modern project showcasing my skills and creativity.
                        </Card.Text>
                        <Button variant="outline-primary" size="sm">
                          View
                        </Button>
                      </Card.Body>
                    </Card>
                  </motion.div>
                </Col>
              )
            )}
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <Container>
          <p className="mb-2">Connect with me:</p>
          <div>
            <a href="#">
              <GitHub />
            </a>
            <a href="#">
              <LinkedIn />
            </a>
            <a href="#">
              <Twitter />
            </a>
          </div>
          <p className="mt-3 mb-0">© 2025 Linkfolio. All rights reserved.</p>
        </Container>
      </footer>
    </>
  );
};

export default HomePage;
