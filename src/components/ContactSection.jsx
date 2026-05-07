import { useState } from 'react';
import './ContactSection.css';

const ContactSection = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', interest: 'Buy' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact__left">
        <p className="contact__eyebrow">Get in Touch</p>
        <h2 className="contact__heading">
          Begin Your <br /><em>Journey Home</em>
        </h2>
        <p className="contact__desc">
          Our advisors are available for private, no-obligation consultations.
          Tell us what you're looking for — we'll handle the rest.
        </p>

        <div className="contact__info">
          {[
            { label: 'Phone', value: '+91 40 1234 5678' },
            { label: 'Email', value: 'hello@maisonhyd.com' },
            { label: 'Office', value: 'Jubilee Hills, Hyderabad' },
          ].map(({ label, value }) => (
            <div className="contact__info-row" key={label}>
              <span className="contact__info-label">{label}</span>
              <span className="contact__info-value">{value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="contact__right">
        {submitted ? (
          <div className="contact__success">
            <div className="contact__success-icon">✓</div>
            <h3>Thank you</h3>
            <p>One of our advisors will be in touch within 24 hours.</p>
          </div>
        ) : (
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__row">
              <div className="contact__field">
                <label>Your Name</label>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="Arjun Mehta" />
              </div>
              <div className="contact__field">
                <label>Email Address</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@email.com" />
              </div>
            </div>
            <div className="contact__row">
              <div className="contact__field">
                <label>Phone</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
              </div>
              <div className="contact__field">
                <label>I am looking to</label>
                <select name="interest" value={form.interest} onChange={handleChange}>
                  <option>Buy</option>
                  <option>Sell</option>
                  <option>Lease</option>
                  <option>Invest</option>
                </select>
              </div>
            </div>
            <div className="contact__field">
              <label>Message</label>
              <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Tell us about your ideal property..." />
            </div>
            <button type="submit" className="contact__submit">
              Send Inquiry
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default ContactSection;
