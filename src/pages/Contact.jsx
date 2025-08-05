import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      content: '+91 1234567890',
      description: 'Mon-Fri from 8am to 5pm'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      content: 'support@clothify.com',
      description: 'Online support'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Office',
      content: '123 Baner-Pashan Road',
      description: 'Baner-Pashan Road, Pune'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Business Hours',
      content: 'Mon-Fri: 8am-5pm',
      description: 'Sat-Sun: 10am-3pm'
    }
  ];

  return (
    <div className="min-h-screen ">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h1 className="text-5xl font-extrabold mb-4">Get in Touch</h1>
          <p className="text-xl text-blue-100">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-10 ">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Send us a Message</h2>
              
              {submitted && (
                <div className="mb-6 bg-green-100 border border-green-300 rounded-lg p-4 ">
                  <p className="text-green-800 font-medium">
                    Thank you! We'll get back to you shortly.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="text-sm font-medium text-gray-700 mb-2 block">Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-medium text-gray-700 mb-2 block">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                      placeholder="Your email"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="text-sm font-medium text-gray-700 mb-2 block">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="input-field"
                    placeholder="Reason for contact"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="text-sm font-medium text-gray-700 mb-2 block">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="input-field resize-none"
                    placeholder="How can we assist you?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary py-3 flex justify-center items-center gap-2 w-full"
                >
                  <Send className="w-5 h-5" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Contact Information</h2>
                <p className="text-gray-600 mb-6">Need help? Feel free to contact us through any method below.</p>
              </div>

              <div className="grid gap-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="bg-white p-6 rounded-xl shadow-md  flex items-start gap-4">
                    <div className="text-blue-600 mt-1">{info.icon}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{info.title}</h3>
                      <p className="text-gray-800 font-medium">{info.content}</p>
                      <p className="text-gray-500 text-sm">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-blue-100 border border-blue-200 p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-blue-800 mb-1">Need quick help?</h3>
                <p className="text-blue-700 mb-3 text-sm">Check out our FAQ section for instant answers.</p>
                <button className="text-blue-700 font-semibold hover:underline">View FAQ →</button>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
