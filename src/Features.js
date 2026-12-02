import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './Features.css';
import FAQ from './FAQ';

const team = [
  {
    name: 'Henry Santangelo',
    role: 'Founder',
    image: '/images/Henry.jpg',
    position: '50% 30%',
    alt: 'Henry Santangelo, Founder of Kids Teaching Code, passionate about bringing computer science education to young learners',
    bio: 'Henry has been programming since 2020, discovering his passion for coding during the pandemic. Recognizing the limited resources available in schools for computer science education, he founded Kids Teaching Code to bridge this gap and provide opportunities for students interested in developing their programming skills.',
    links: [
      { href: 'https://github.com/Henry-Santa', icon: 'fa-github', label: 'Henry on GitHub' },
      { href: 'https://www.linkedin.com/in/henry-santangelo-b2426b2aa/', icon: 'fa-linkedin', label: 'Henry on LinkedIn' }
    ]
  },
  {
    name: 'Zach Bostock',
    role: 'Co-founder',
    image: '/images/Zach.jpg',
    position: '80% 0%',
    alt: 'Zach Bostock, Co-Founder of Kids Teaching Code, combining his passion for programming and theater',
    bio: 'Zach is both a dedicated programmer and passionate theater student. His interest in programming began during his first year of Computer Science at Greenwich Country Day School. Through dedication and practice, he has developed his coding skills over the years and committed to sharing his knowledge with younger students, helping them discover the value and excitement of coding.',
    links: [
      { href: 'https://github.com/Sashazach', icon: 'fa-github', label: 'Zach on GitHub' }
    ]
  }
];

function Features() {
  const { hash } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <article className="page">
      <header className="about-header rise">
        <h1>Meet our team</h1>
        <p>Two student mentors who taught coding to kids in Greenwich until May 2026</p>
      </header>

      <section className="section split">
        <h2 className="section-title">Teaching team</h2>
        <div className="team">
          {team.map((member) => (
            <div key={member.name}>
              <img
                src={member.image}
                alt={member.alt}
                className="team-image"
                style={{ objectPosition: member.position }}
                loading="lazy"
                width="400"
                height="500"
              />
              <h3 className="team-name">{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <p className="team-bio">{member.bio}</p>
              <div className="social-links">
                {member.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="social-link" aria-label={link.label}>
                    <i className={`fab ${link.icon}`} aria-hidden="true"></i>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section split" itemScope itemType="https://schema.org/EducationalOrganization">
        <h2 className="section-title">Our vision and impact</h2>
        <div>
          <p className="vision" itemProp="description">
            At Kids Teaching Code, we believe that every child deserves access to quality computer science education.
            Our peer-to-peer teaching model created a supportive environment where students could learn from relatable
            mentors who understood the challenges of learning to code. We aimed to inspire the next generation of
            innovators, problem-solvers, and digital creators.
          </p>
          <dl className="facts">
            <div>
              <dt>Weekly sessions</dt>
              <dd>Mondays after school, until May 2026</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd itemProp="location">Boys and Girls Club of Greenwich</dd>
            </div>
            <div>
              <dt>Program focus</dt>
              <dd itemProp="knowsAbout">Computer programming, problem solving, critical thinking</dd>
            </div>
          </dl>
        </div>
      </section>

      <FAQ />
    </article>
  );
}

export default Features;
