import React, { useState } from "react";
import "./Contact.css";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { apiRequest } from "../../api/client";
import { useToast } from "../../context/ToastContext";

function Contact() {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const data = await apiRequest("/api/contact", {
        method: "POST",
        body: JSON.stringify({ name, email, subject, message }),
      });
      showToast(data.message || "Message sent", "success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      showToast(err.message || "Could not send message", "error");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Header />
      <main className="contact-page container">
        <div className="contact-header">
          <h1>Contact Readimall</h1>
          <p>
            Have a question about an order, a novel recommendation, or bulk
            purchases? Send us a message.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-info-card">
            <h2>Store Information</h2>

            <div className="contact-row">
              <span className="material-symbols-outlined">location_on</span>
              <div>
                <strong>Bookstore Address</strong>
                <p>420 Literary Avenue, Suite 100</p>
              </div>
            </div>

            <div className="contact-row">
              <span className="material-symbols-outlined">mail</span>
              <div>
                <strong>Email Support</strong>
                <p>support@readimall.com</p>
              </div>
            </div>

            <div className="contact-row">
              <span className="material-symbols-outlined">call</span>
              <div>
                <strong>Phone</strong>
                <p>+1 (800) 555-0194</p>
              </div>
            </div>

            <div className="contact-row">
              <span className="material-symbols-outlined">schedule</span>
              <div>
                <strong>Hours</strong>
                <p>Monday - Saturday, 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>

          <form className="contact-form-card" onSubmit={handleSubmit}>
            <h2>Send a Message</h2>

            <label>
              <span>Your Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                required
              />
            </label>

            <label>
              <span>Email Address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
                required
              />
            </label>

            <label>
              <span>Subject</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Order inquiry or novel request"
                required
              />
            </label>

            <label>
              <span>Message</span>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help you today?"
                required
                minLength={10}
              />
            </label>

            <button type="submit" className="btn-primary" disabled={sending}>
              <span className="material-symbols-outlined">send</span>
              <span>{sending ? "Sending..." : "Send Message"}</span>
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Contact;
