'use client'

import { useState } from 'react'
import { ArrowRight, Brain, Shield, Zap, Cloud, BarChart3, Send, CheckCircle } from 'lucide-react'

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    console.log('Form submitted:', formData)
    alert('Thank you for your inquiry! We will get back to you soon.')
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/10 to-accent-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Vend5
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto">
              <span className="text-gradient font-semibold">AI-driven Enterprise Data Solution</span> (In Development)
            </p>
            <p className="text-lg md:text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
              Pioneering enterprise data intelligence for the next generation.
              <br />
              Transforming the way enterprises collect, process, and leverage data with the power of AI.
            </p>
            <button className="btn-primary text-lg px-8 py-4 flex items-center gap-2 mx-auto">
              Explore Valuation & Acquisition Opportunity
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Vend5
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Vend5 is an AI-powered enterprise data platform designed to help organizations make faster, smarter, and more secure decisions.
              Currently in development, Vend5 aims to revolutionize enterprise data analytics by combining machine learning, automation, and predictive intelligence—delivering unparalleled insights at scale.
            </p>
            <p className="text-lg text-primary-600 font-semibold mt-6">
              We are actively seeking strategic investors and acquisition partners to accelerate product launch and market expansion.
            </p>
          </div>
        </div>
      </section>

      {/* Opportunity Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              The Opportunity
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-12">
              The global AI data analytics market is projected to exceed $200B by 2030. Vend5 is positioned to capture a significant share by addressing critical enterprise needs:
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI-Driven Decision Making</h3>
              <p className="text-gray-600">Faster, more accurate business insights.</p>
            </div>
            
            <div className="card text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Scalable Infrastructure</h3>
              <p className="text-gray-600">Handles complex, high-volume enterprise data.</p>
            </div>
            
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Customizable AI Models</h3>
              <p className="text-gray-600">Tailored to specific industry requirements.</p>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              With a strong roadmap and early-stage valuation potential, Vend5 offers an attractive acquisition and investment opportunity for companies aiming to lead in AI enterprise solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Technology Behind Vend5
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Machine Learning Algorithms</h3>
              <p className="text-gray-600">Adaptive models for real-time analytics.</p>
            </div>
            
            <div className="card text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Data Security First</h3>
              <p className="text-gray-600">End-to-end encryption and compliance-ready frameworks.</p>
            </div>
            
            <div className="card text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Automation at Scale</h3>
              <p className="text-gray-600">Streamlined workflows for maximum efficiency.</p>
            </div>
            
            <div className="card text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Cloud className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Cloud-Native Architecture</h3>
              <p className="text-gray-600">Flexible and cost-efficient deployment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Contact Us – Investor & Acquisition Inquiries
            </h2>
            <p className="text-xl text-gray-600">
              Interested in our valuation & acquisition opportunity? Let's talk.
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                  placeholder="Your full name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                  placeholder="your.email@company.com"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                Company *
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                placeholder="Your company name"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
                placeholder="Tell us about your interest in Vend5..."
              />
            </div>
            
            <div className="text-center">
              <button type="submit" className="btn-primary text-lg px-8 py-4 flex items-center gap-2 mx-auto">
                <Send className="w-5 h-5" />
                Submit Inquiry
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 mb-4">
            © 2025 Vend5. All Rights Reserved.
          </p>
          <p className="text-gray-300 font-medium">
            AI-Driven Enterprise Data Solution – Powered by Innovation.
          </p>
        </div>
      </footer>
    </div>
  )
} 