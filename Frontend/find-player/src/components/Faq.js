import React, { useState } from "react";
import "../styles/Faq.css";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "Can you help me find a club/game/player?",
      answer:
        "Yes, just go onto the app and hit the 'Find' button in the footer. You'll see a map with everything we can provide in your local area.",
    },
    {
      question: "How do you know how good the players are?",
      answer:
        "Players rate each other on skill, fitness and reliability after games. So ratings are community-based.",
    },
    {
      question: "Can I change my rating?",
      answer: "Nope! Your rating is based on community feedback.",
    },
    {
      question: "Does it cost anything?",
      answer:
        "No, it's free right now. But chargeable features may be introduced in future.",
    },
    {
      question: "I didn't get a reply - is the app broken?",
      answer:
        "Sometimes players take time to respond. Please wait or try reaching another player.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq">
      <h1>FAQ</h1>
      {faqs.map((item, index) => (
        <div key={index} className="faq-item">
          <div className="faq-question" onClick={() => toggleFAQ(index)}>
            {item.question}
          </div>
          {activeIndex === index && (
            <div className="faq-answer">{item.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
}

export default FAQ;
