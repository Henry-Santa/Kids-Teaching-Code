import React from 'react';
import { BrowserRouter as Router, Link, Route, Routes, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Helmet } from 'react-helmet';
import './App.css';
import Topbar from './Topbar';
import ImageCarousel from './ImageCarousel';
import Footer from './Footer';
import Features from './Features';
import Testimonials from './Testimonials';
import Breadcrumbs from './components/Breadcrumbs';
import ErrorBoundary from './components/ErrorBoundary';
import NotFound from './components/NotFound';

const offers = [
  {
    icon: 'fa-laptop-code',
    title: 'Coding fundamentals',
    text: 'Students learned the basics of programming through interactive exercises and games designed for beginners'
  },
  {
    icon: 'fa-puzzle-piece',
    title: 'Problem solving',
    text: 'Students developed critical thinking skills by solving age-appropriate coding challenges and puzzles'
  },
  {
    icon: 'fa-project-diagram',
    title: 'Creative projects',
    text: 'Students built confidence through hands-on projects that brought coding concepts to life'
  }
];

function SEOWrapper({ children }) {
  const location = useLocation();
  const getMetaTags = () => {
    const baseTitle = "Kids Teaching Code";
    const baseDesc = "Student-led initiative that taught coding to kids at the Boys and Girls Club of Greenwich until May 2026. Open for someone to take over";
    const baseUrl = "https://kidsteachingcode.org";
    
    switch(location.pathname) {
      case '/about':
        return {
          title: `About Us | ${baseTitle}`,
          description: "Meet the student mentors who taught coding to kids at the Boys and Girls Club of Greenwich until May 2026.",
          canonical: `${baseUrl}/about`,
          image: `${baseUrl}/images/social/about.png`,
          imageAlt: "Meet the student mentors at Kids Teaching Code"
        };
      default:
        return {
          title: `${baseTitle} | Student-led Coding Education`,
          description: baseDesc,
          canonical: baseUrl,
          image: `${baseUrl}/images/social/home.png`,
          imageAlt: "Kids Teaching Code - Student mentors who taught coding to young learners"
        };
    }
  };

  const meta = getMetaTags();

  return (
    <>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <link rel="canonical" href={meta.canonical} />
        
        {/* OpenGraph Tags */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:url" content={meta.canonical} />
        <meta property="og:image" content={meta.image} />
        <meta property="og:image:alt" content={meta.imageAlt} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="Kids Teaching Code" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={meta.image} />
        <meta name="twitter:image:alt" content={meta.imageAlt} />
        <meta name="twitter:url" content={meta.canonical} />
      </Helmet>
      {children}
    </>
  );
}

function MainLayout({ children }) {
  return (
    <>
      <Topbar />
      <Breadcrumbs />
      {children}
      <Footer />
    </>
  );
}

function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <Router>
          <div className="App">
            <SEOWrapper>
              <MainLayout>
                <Routes>
                  <Route path="/about" element={<Features />} />
                  <Route path="/" element={
                    <main className="page">
                      <header className="hero">
                        <div className="rise">
                          <h1>Our Monday coding classes ended in May 2026</h1>
                          <p className="hero-sub">
                            The two of us stopped running Kids Teaching Code. If you would like to take it over, with all our contacts, email either of us
                          </p>
                          <div className="hero-actions">
                            <a href="mailto:henry.r.santangelo@gmail.com,zachrybostock@gmail.com?subject=Taking%20over%20Kids%20Teaching%20Code" className="snap-button">Take over the program</a>
                            <Link to="/about" className="text-link">Meet the team</Link>
                          </div>
                        </div>
                        <div className="hero-visual rise rise-later">
                          <ol className="blocks" aria-label="Handing over the program, written as code blocks">
                            <li className="block block-event">when you email us</li>
                            <li className="block">get our contacts</li>
                            <li className="block block-solve">take over</li>
                            <li className="block block-build">teach kids to code</li>
                          </ol>
                          <ImageCarousel />
                        </div>
                      </header>

                      <section className="section split">
                        <h2 className="section-title">Our mission</h2>
                        <div className="prose">
                          <p>
                            Kids Teaching Code was a student-led initiative focused on making computer science and mathematics accessible to young learners.
                            We believe that early exposure to coding concepts builds critical thinking skills and prepares children for future opportunities in technology.
                            We held hands-on sessions every Monday after school at the Boys and Girls Club campuses until May 2026.
                          </p>
                        </div>
                      </section>

                      <section className="section split">
                        <h2 className="section-title">What we offered</h2>
                        <ul className="offer-list">
                          {offers.map((offer) => (
                            <li className="offer" key={offer.title}>
                              <span className="offer-icon"><i className={`fas ${offer.icon}`} aria-hidden="true"></i></span>
                              <div>
                                <h3>{offer.title}</h3>
                                <p>{offer.text}</p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </section>

                      <Testimonials />
                    </main>
                  } />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </MainLayout>
            </SEOWrapper>
          </div>
        </Router>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;
