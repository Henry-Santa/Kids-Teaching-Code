import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <Container className="page">
        <Row className="footer-content">
          <Col md={4} className="footer-section">
            <h5 className="footer-title">Kids Teaching Code</h5>
            <p className="footer-description">
              A student-led initiative that brought computer science education to young learners at the Boys and Girls Club.
            </p>
            <div className="social-icons">
              {/* Removed Facebook and Twitter icons */}
              <a href="https://www.instagram.com/kidsteachingcode" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="https://github.com/Henry-Santa/Kids-Teaching-Code" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub"><i className="fab fa-github"></i></a>
            </div>
          </Col>
          
          <Col md={4} className="footer-section">
            <h5 className="footer-title">Pages</h5>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About us</Link></li>
              {/* Removed Resources link */}
            </ul>
          </Col>
          
          <Col md={4} className="footer-section">
            <h5 className="footer-title">Contact us</h5>
            <p><i className="fas fa-map-marker-alt"></i> Boys and Girls Club, Greenwich</p>
            <p><i className="fas fa-envelope"></i><span><a href="mailto:henry.r.santangelo@gmail.com">henry.r.santangelo@gmail.com</a><br /><a href="mailto:zachrybostock@gmail.com">zachrybostock@gmail.com</a></span></p>
            <p><i className="fas fa-clock"></i> Mondays after school, until May 2026</p>
          </Col>
        </Row>
        
        <Row className="footer-bottom">
          <Col>
            <p>&copy; {currentYear} Kids Teaching Code | Created by Henry Santangelo and Zach Bostock</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
