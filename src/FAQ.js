import React from 'react';
import { Accordion } from 'react-bootstrap';
import './FAQ.css';

function FAQ() {
  const faqs = [
    {
      id: 1,
      question: "What age groups did you teach?",
      answer: "Our program was designed for students between the ages of 8-11. We tailored our teaching methods and content to be age-appropriate while still challenging and engaging."
    },
    {
      id: 2,
      question: "Did students need prior coding experience?",
      answer: "No prior experience was necessary. Our curriculum was designed to accommodate complete beginners while also providing challenges for those with some coding background."
    },
    {
      id: 3,
      question: "What programming languages did you teach?",
      answer: "We taught block-based coding using platforms like Scratch to teach fundamental programming concepts in an engaging and visual way."
    },
    {
      id: 4,
      question: "Is the program still running?",
      answer: "The two of us stopped in May 2026. If anyone would like to take over, with all our contacts, email either of us at henry.r.santangelo@gmail.com or zachrybostock@gmail.com."
    },
    {
      id: 5,
      question: "Did you provide computers or did students bring their own?",
      answer: "We used the Chromebooks provided by Greenwich Schools. Students could bring their own laptops if they preferred, but it wasn't required."
    }
  ];

  return (
    <section className="section split faq-section" id="faq">
        <h2 className="section-title">Questions</h2>
        <div className="faq-container">
          <div itemScope itemType="https://schema.org/FAQPage">
            <Accordion defaultActiveKey="3" flush>
              {faqs.map((faq, index) => (
                <Accordion.Item 
                  eventKey={index.toString()} 
                  key={faq.id} 
                  className="faq-item"
                  itemScope 
                  itemProp="mainEntity" 
                  itemType="https://schema.org/Question"
                >
                  <Accordion.Header className="faq-question">
                    <span itemProp="name">{faq.question}</span>
                  </Accordion.Header>
                  <Accordion.Body 
                    className="faq-answer"
                    itemScope 
                    itemProp="acceptedAnswer" 
                    itemType="https://schema.org/Answer"
                  >
                    <div itemProp="text">{faq.answer}</div>
                  </Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </div>
        </div>
    </section>
  );
}

export default FAQ;