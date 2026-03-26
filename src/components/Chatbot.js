import React, { useState } from 'react';

const QA_ARRAY = [
  { keywords: ["hello", "hi", "hey"], answer: "Hello! Welcome to CleanKart. How can I help you with your housekeeping needs today?" },
  { keywords: ["delivery", "ship", "time"], answer: "We offer next-day delivery on all our cleaning supplies!" },
  { keywords: ["return", "refund"], answer: "If you're not satisfied with a product, you can return it within 30 days." },
  { keywords: ["discount", "offer", "sale"], answer: "Check out our 'Products' page for bulk discounts on floor cleaners and detergents!" },
  { keywords: ["contact", "support"], answer: "You can reach our support team at support@cleankart.com." },
];

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ sender: 'bot', text: 'Hi! I am the CleanKart Assistant. Ask me anything about about delivery, returns, or discounts!' }]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const newMessages = [...messages, { sender: 'user', text: input }];
    setMessages(newMessages);

    // simple array-based matching
    const lowerInput = input.toLowerCase();
    let foundAnswer = "I'm sorry, I don't understand that. Could you try asking about 'delivery', 'returns', or 'discounts'?";

    for (let qa of QA_ARRAY) {
      if (qa.keywords.some(kw => lowerInput.includes(kw))) {
        foundAnswer = qa.answer;
        break;
      }
    }

    // Add bot response
    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: 'bot', text: foundAnswer }]);
    }, 500);

    setInput('');
  };

  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
      {isOpen ? (
        <div style={{ width: '300px', height: '400px', backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '10px', display: 'flex', flexDirection: 'column', boxShadow: '0px 4px 10px rgba(0,0,0,0.1)' }}>
          <div style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '10px', borderTopLeftRadius: '10px', borderTopRightRadius: '10px', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
            CleanKart Support
            <button onClick={() => setIsOpen(false)} style={{ background: 'none', color: 'white', padding: '0', fontSize: '16px', lineHeight: '16px' }}>✖</button>
          </div>

          <div style={{ flex: 1, padding: '10px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{ alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', backgroundColor: msg.sender === 'user' ? 'var(--secondary-color)' : '#f1f5f9', color: msg.sender === 'user' ? 'white' : 'black', padding: '8px 12px', borderRadius: '15px', maxWidth: '80%' }}>
                {msg.text}
              </div>
            ))}
          </div>

          <div style={{ padding: '10px', borderTop: '1px solid #eee', display: 'flex', gap: '5px' }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type a message..."
              style={{ flex: 1 }}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          style={{ width: '60px', height: '60px', borderRadius: '50%', fontSize: '24px', boxShadow: '0px 4px 10px rgba(0,0,0,0.2)' }}>
          💬
        </button>
      )}
    </div>
  );
}

export default Chatbot;