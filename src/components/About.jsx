import { motion } from 'framer-motion'
import { Target, Eye, Users, TrendingUp } from 'lucide-react'

const About = () => {
  const stats = [
    { icon: TrendingUp, value: '$200B+', label: 'Market by 2030', color: 'text-primary-600' },
    { icon: Users, value: '85%', label: 'Enterprise Adoption', color: 'text-accent-600' },
    { icon: Target, value: '10x', label: 'Faster Insights', color: 'text-secondary-600' },
  ]

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            About Vend5
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We're building the future of enterprise data intelligence
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Vend5 is an AI-powered enterprise data platform designed to help organizations make faster, 
              smarter, and more secure decisions. Currently in development, we aim to revolutionize 
              enterprise data analytics by combining machine learning, automation, and predictive intelligence.
            </p>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Our Vision
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              To deliver unparalleled insights at scale, enabling enterprises to transform their data 
              into actionable intelligence that drives growth and competitive advantage.
            </p>

            <div className="bg-primary-50 border-l-4 border-primary-500 p-4 rounded-r-lg">
              <p className="text-primary-800 font-medium">
                We are actively seeking strategic investors and acquisition partners to accelerate 
                product launch and market expansion.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary-100 to-accent-100 p-8 rounded-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-white flex items-center justify-center shadow-lg`}>
                      <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    </div>
                    <div className={`text-2xl font-bold ${stat.color} mb-2`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600 font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Why Vend5 Exists
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                <Eye className="w-8 h-8 text-primary-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Data Overload</h4>
              <p className="text-gray-600">
                Enterprises are drowning in data but starving for insights
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent-100 rounded-full flex items-center justify-center">
                <Target className="w-8 h-8 text-accent-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Slow Decisions</h4>
              <p className="text-gray-600">
                Traditional analytics can't keep pace with modern business needs
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-secondary-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Growth Opportunity</h4>
              <p className="text-gray-600">
                AI-driven insights unlock unprecedented growth potential
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About 