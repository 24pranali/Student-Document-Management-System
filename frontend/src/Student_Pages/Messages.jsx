import React, { useState } from 'react';
import "../Student_Styles/Messages.css";

// import '../styles/Messages.css';


const faqs = [
  {
    question: "How can I request a Bonafide Certificate?",
    answer: "Go to the 'Documents' section, select 'Bonafide', fill in the required details, and submit the request.",
  },
  {
    question: "What should I do if my request is rejected?",
    answer: "You can see the rejection reason in the 'Messages' tab. Update your details if required and reapply.",
  },
  {
    question: "How long does it take to process a document?",
    answer: "It usually takes 2-3 working days for the admin to review and process your request.",
  },
  {
    question: "Can I download the document once it's approved?",
    answer: "Yes, once approved, a download button will appear next to your request under 'My Requests'.",
  },
];

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [search, setSearch] = useState('');

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(search.toLowerCase()) ||
    faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="faq-layout">
       <Sidebar /> 
      <aside className="faq-sidebar">
        <div className="sidebar-logo">📘</div>
        <nav className="sidebar-nav">
          <button>Dashboard</button>
          <button className="active">FAQ</button>
          <button>Notifications</button>
          <button className="logout-btn">Log Out</button>
        </nav>
      </aside>

      <main className="faq-main">
        <h2 className="faq-title">Frequently Asked Questions</h2>

        <input
          type="text"
          className="faq-search"
          placeholder="Search questions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="faq-list">
          {filteredFaqs.map((faq, index) => (
            <div className={`faq-item ${activeIndex === index ? 'active' : ''}`} key={index}>
              <div className="faq-question" onClick={() => toggleFAQ(index)}>
                {faq.question}
                <span className="faq-icon">{activeIndex === index ? '−' : '+'}</span>
              </div>
              {activeIndex === index && <div className="faq-answer">{faq.answer}</div>}
            </div>
          ))}

          {filteredFaqs.length === 0 && (
            <p className="no-results">No matching questions found.</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default FAQPage;
