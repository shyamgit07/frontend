import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Plus, Minus } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What is scoliosis?',
      answer: 'Scoliosis is a sideways curvature of the spine that occurs most often during the growth spurt just before puberty. The spine can curve in an "S" or "C" shape, and while most cases are mild, some can worsen as children grow.',
    },
    {
      question: 'How accurate is the AI detection?',
      answer: 'Our AI model has been trained on thousands of medical images and achieves approximately 85-90% accuracy in screening. However, this tool is for preliminary assessment only and should not replace professional medical diagnosis.',
    },
    {
      question: 'Is my data secure and private?',
      answer: 'Yes, your privacy is our priority. All images are processed locally in your browser and are not stored on our servers. We do not share your data with third parties.',
    },
    {
      question: 'When should I see a doctor?',
      answer: 'If our screening shows moderate or high risk, or if you notice visible signs like uneven shoulders, an uneven waist, or one hip higher than the other, consult an orthopedic specialist or your primary care physician.',
    },
    {
      question: 'Can scoliosis be treated?',
      answer: 'Yes, treatment options vary based on severity and include observation, physical therapy, bracing, and in severe cases, surgery. Early detection significantly improves treatment outcomes.',
    },
    {
      question: 'How often should I get screened?',
      answer: 'For monitoring purposes, screening every 3-6 months is recommended, especially during periods of rapid growth. Your healthcare provider can give more specific guidance based on your individual situation.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-5xl mb-4">Contact Us</h2>
          <p className="text-lg text-muted-foreground">
            Have questions? We're here to help
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-xl border border-border p-8 text-center hover:shadow-2xl transition-shadow"
          >
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl mb-2">Email Us</h3>
            <p className="text-muted-foreground mb-4">Get in touch via email</p>
            <a href="mailto:info@aiscoliosis.com" className="text-primary hover:underline">
              info@aiscoliosis.com
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl border border-border p-8 text-center hover:shadow-2xl transition-shadow"
          >
            <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-7 h-7 text-secondary" />
            </div>
            <h3 className="text-xl mb-2">Call Us</h3>
            <p className="text-muted-foreground mb-4">Mon-Fri, 9am-5pm PST</p>
            <a href="tel:+15551234567" className="text-secondary hover:underline">
              +1 (555) 123-4567
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-xl border border-border p-8 text-center hover:shadow-2xl transition-shadow"
          >
            <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-xl mb-2">Visit Us</h3>
            <p className="text-muted-foreground mb-4">Our office location</p>
            <p className="text-foreground">
              123 Medical Plaza<br />
              San Francisco, CA 94102
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl border border-border p-8"
          >
            <h3 className="text-2xl mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block mb-2">Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block mb-2">Subject *</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="How can we help?"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block mb-2">Message *</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us more about your inquiry..."
                  rows={5}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl shadow-xl border border-border p-8"
          >
            <h3 className="text-2xl mb-6">Frequently Asked Questions</h3>
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border border-border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                  >
                    <span className="font-semibold pr-4">{faq.question}</span>
                    {openFAQ === idx ? (
                      <Minus className="w-5 h-5 text-primary flex-shrink-0" />
                    ) : (
                      <Plus className="w-5 h-5 text-primary flex-shrink-0" />
                    )}
                  </button>
                  {openFAQ === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-4"
                    >
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-8 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl border border-primary/20 text-center"
        >
          <h4 className="text-xl font-semibold mb-2">Need Immediate Medical Attention?</h4>
          <p className="text-muted-foreground mb-4">
            If you're experiencing severe back pain or other urgent symptoms, please contact your healthcare provider or visit the nearest emergency room.
          </p>
          <p className="text-sm text-muted-foreground">
            This AI screening tool is not a substitute for professional medical care.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
