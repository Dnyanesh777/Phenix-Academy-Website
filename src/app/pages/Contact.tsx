import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Linkedin, MessageCircle } from "lucide-react";
import { motion } from "motion/react";

export function Contact() {
  return (
    <div>
      <PageHeader />
      <ContactSection />
    </div>
  );
}

function PageHeader() {
  return (
    <section className="bg-gradient-to-br from-blue-900 via-sky-800 to-blue-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-block bg-orange-500/20 backdrop-blur-sm border border-orange-400/30 px-4 py-2 rounded-full mb-6">
            <span className="text-orange-300 text-sm">📞 Get In Touch</span>
          </div>
          <h1 className="text-4xl sm:text-5xl mb-4">Contact Us</h1>
          <p className="text-xl text-gray-200">
            We're here to answer your questions and guide you
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl text-blue-900 mb-6">Get In Touch</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Have questions about our courses or admissions? We're here to help! Reach out to us through any of the channels below, and our team will get back to you within 24 hours.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg text-blue-900 mb-1">Visit Us</h4>
                  <p className="text-gray-600">
                    123 MG Road, Shivajinagar<br />
                    Pune - 411005, Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg text-blue-900 mb-1">Call Us</h4>
                  <p className="text-gray-600">
                    <a href="tel:+919876543210" className="hover:text-sky-600 transition-colors">
                      +91 98765 43210
                    </a><br />
                    <a href="tel:+912012345678" className="hover:text-sky-600 transition-colors">
                      +91 20 1234 5678
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg text-blue-900 mb-1">Email Us</h4>
                  <p className="text-gray-600">
                    <a href="mailto:info@phenixacademy.com" className="hover:text-sky-600 transition-colors">
                      info@phenixacademy.com
                    </a><br />
                    <a href="mailto:admissions@phenixacademy.com" className="hover:text-sky-600 transition-colors">
                      admissions@phenixacademy.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg text-blue-900 mb-1">Office Hours</h4>
                  <p className="text-gray-600">
                    Monday - Saturday: 9:00 AM - 7:00 PM<br />
                    Sunday: 10:00 AM - 2:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-8">
              <h4 className="text-lg text-blue-900 mb-4">Follow Us</h4>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-11 h-11 bg-gradient-to-br from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 rounded-xl flex items-center justify-center transition-all shadow-md hover:shadow-lg text-white"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="w-11 h-11 bg-gradient-to-br from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 rounded-xl flex items-center justify-center transition-all shadow-md hover:shadow-lg text-white"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="w-11 h-11 bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-xl flex items-center justify-center transition-all shadow-md hover:shadow-lg text-white"
                >
                  <Youtube className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="w-11 h-11 bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl flex items-center justify-center transition-all shadow-md hover:shadow-lg text-white"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="mt-8">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl"
              >
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl text-blue-900 mb-6">Send Us a Message</h3>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white"
                      required
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Course Interested *</label>
                    <select
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white"
                      required
                    >
                      <option value="">Select Course</option>
                      <option value="10th">10th Boards</option>
                      <option value="11th">11th Science</option>
                      <option value="12th">12th Science</option>
                      <option value="jee">JEE Preparation</option>
                      <option value="neet">NEET Preparation</option>
                      <option value="cet">MHT-CET Preparation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us more about your requirements..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Google Maps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <h3 className="text-2xl text-blue-900 mb-6">Find Us on Map</h3>
          <div className="rounded-2xl overflow-hidden shadow-xl h-96 bg-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3786.872302263404!2d74.02868127503363!3d18.353109282708356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2e57d9437ac2f%3A0x9bc408b0992dc8b1!2sPhoenix%20Academy!5e0!3m2!1sen!2sin!4v1779200370803!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Phenix Academy Location"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
