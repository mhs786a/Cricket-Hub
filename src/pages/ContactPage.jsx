import React, { useState } from 'react';
import { submitContactForm } from '../services/firebaseService';
import { Mail, User, MessageSquare, CheckCircle } from 'lucide-react';

const ContactPage = ({ theme }) => {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    message: '' 
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Submit to Firebase
      await submitContactForm(formData);
      
      // Also store in localStorage for backup
      const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
      submissions.push({ 
        ...formData, 
        timestamp: new Date().toISOString() 
      });
      localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
      
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setError('Failed to submit form. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className={`min-h-screen pt-20 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* Page Hero */}
      <section className="bg-green-700 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-xl">We'd love to hear from you!</p>
      </section>

      {/* Contact Form */}
      <div className="container mx-auto px-4 py-16 max-w-2xl">
        {/* Success Message */}
        {submitted && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
            <CheckCircle size={20} />
            <span>Message sent successfully! We'll get back to you soon.</span>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}
        
        <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} p-8 rounded-lg shadow-lg`}>
          <div className="space-y-6">
            {/* Name Input */}
            <div>
              <label className="block mb-2 font-semibold flex items-center gap-2">
                <User size={18} className="text-green-600" />
                Your Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="block mb-2 font-semibold flex items-center gap-2">
                <Mail size={18} className="text-green-600" />
                Your Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="your.email@example.com"
                required
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>

            {/* Message Textarea */}
            <div>
              <label className="block mb-2 font-semibold flex items-center gap-2">
                <MessageSquare size={18} className="text-green-600" />
                Your Message
              </label>
              <textarea
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none ${
                  theme === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              ></textarea>
            </div>

            {/* Submit Button */}
            <button 
              onClick={handleSubmit}
              disabled={loading || !formData.name || !formData.email}
              className="w-full bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-bold text-lg hover:bg-yellow-500 transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-green-700 mb-4">Other Ways to Reach Us</h3>
          <div className="space-y-2">
            <p>📧 Email: contact@crickethub.com</p>
            <p>📞 Phone: +1 (555) 123-4567</p>
            <p>📍 Address: 123 Cricket Lane, Sports City, SC 12345</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;