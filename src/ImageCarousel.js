import React from 'react';
import { Carousel } from 'react-bootstrap';
import './ImageCarousel.css';

const carouselItems = [
  {
    src: '/images/1.jpg',
    position: '50% 0%',
    alt: 'Students actively engaged in coding lessons at Kids Teaching Code, learning computer science fundamentals through hands-on exercises',
    title: 'Hands on the keyboard',
    description: 'Our students learning computer science fundamentals'
  },
  {
    src: '/images/2.jpg',
    position: '50% 35%',
    alt: 'One-on-one mentoring session at Boys and Girls Club, where student mentors provide personalized coding guidance',
    title: 'One-on-one help',
    description: 'Our mentors gave individual attention when students got stuck'
  },
  {
    src: '/images/3.jpg',
    position: '50% 50%',
    alt: 'Interactive classroom instruction at Kids Teaching Code, demonstrating coding concepts using modern tools and platforms',
    title: 'Follow along on the big screen',
    description: 'We used modern tools and platforms to make coding accessible'
  }
];

function ImageCarousel() {
  return (
    <Carousel fade interval={6000} className="photos">
      {carouselItems.map((item, index) => (
        <Carousel.Item key={item.src}>
          <img
            className="photo"
            src={item.src}
            alt={item.alt}
            style={{ objectPosition: item.position }}
            loading={index === 0 ? 'eager' : 'lazy'}
            width="1200"
            height="1600"
          />
          <Carousel.Caption>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default ImageCarousel;
