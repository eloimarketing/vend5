import { motion } from 'framer-motion'
import { DollarSign, Target, TrendingUp, Users, Star, Zap } from 'lucide-react'

const Opportunity = () => {
  const advantages = [
    {
      icon: Star,
      title: 'Proprietary AI Framework',
      description: 'Unique machine learning algorithms and data processing techniques that provide competitive advantages.',
      color: 'text-primary-600'
    },
    {
      icon: TrendingUp,
      title: 'High-Growth Market',
      description: 'Operating in the fastest-growing segment of enterprise software with proven market demand.',
      color: 'text-accent-600'
    },
    {
      icon: Users,
      title: 'Scalable SaaS Model',
      description: 'Recurring revenue streams with high customer lifetime value and low churn rates.',
      color: 'text-secondary-600'
    },
    {
      icon: Zap,
      title: 'Early-Stage Valuation',
      description: 'Significant upside potential with current pre-revenue valuation multiples.',
      color: 'text-green-600'
    }
  ]

  const exitScenarios = [
    {
      title: 'Strategic Acquisition',
      description: 'Acquisition by major tech companies looking to expand their AI capabilities',
      probability: 'High',
      timeline: '2-4 years',
      color: 'bg-blue-500'
    },
    {
      title: 'Merger & Partnership',
      description: 'Strategic merger with complementary technology companies',
      probability: 'Medium',
      timeline: '3-5 years',
      color: 'bg-green-500'
    },
    {
      title: 'Licensing & IP',
      description: 'Licensing core technology to enterprise software companies',
      probability: 'Medium',
      timeline: '1-3 years',
      color: 'bg-purple-500'
    }
  ]

  return (
    <section id="opportunity" className="section-padding bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 right-10 w-96 h-96 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{ 
            x: [0, 20, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-80 h-80 bg-accent-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{ 
            x: [0, -15, 0],
            y: [0, 15, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Valuation & Acquisition Opportunity
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Join us in building the future of enterprise AI and unlock exceptional returns
          </p>
        </motion.div>

        {/* Investor Advantages */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {advantages.map((advantage, index) => (
            <motion.div
              key={advantage.title}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <advantage.icon className={`w-10 h-10 ${advantage.color}`} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {advantage.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {advantage.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Exit Scenarios */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Potential Exit Strategies
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {exitScenarios.map((scenario, index) => (
              <motion.div
                key={scenario.title}
                className="bg-white rounded-xl shadow-lg p-6 border-t-4"
                style={{ borderTopColor: scenario.color }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-bold text-gray-900">
                    {scenario.title}
                  </h4>
                  <span className={`px-3 py-1 rounded-full text-white text-sm font-medium ${scenario.color}`}>
                    {scenario.probability}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {scenario.description}
                </p>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Timeline:</span>
                  <span className="font-semibold text-gray-700">{scenario.timeline}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonial */}
        <motion.div
          className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="text-center max-w-4xl mx-auto">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Star className="w-8 h-8 text-primary-600" />
            </div>
            
            <blockquote className="text-xl text-gray-700 italic mb-6 leading-relaxed">
              "Vend5 represents a unique opportunity to invest in the future of enterprise AI. 
              Our proprietary technology and market positioning create multiple paths to exceptional returns 
              for strategic investors and acquisition partners."
            </blockquote>
            
            <div className="text-center">
              <div className="font-semibold text-gray-900">Vend5 Leadership Team</div>
              <div className="text-gray-600 text-sm">AI & Enterprise Technology Experts</div>
            </div>
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Suggested Next Steps
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary-600 font-bold text-lg">1</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Initial Discussion</h4>
              <p className="text-gray-600 text-sm">
                Schedule a call to discuss investment opportunity and strategic fit
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-accent-600 font-bold text-lg">2</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Due Diligence</h4>
              <p className="text-gray-600 text-sm">
                Review technical architecture, market analysis, and financial projections
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-secondary-600 font-bold text-lg">3</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Partnership</h4>
              <p className="text-gray-600 text-sm">
                Move forward with investment or acquisition discussions
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Opportunity 