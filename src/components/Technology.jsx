import { motion } from 'framer-motion'
import { Brain, Shield, Zap, Cloud, BarChart3, Lock } from 'lucide-react'

const Technology = () => {
  const features = [
    {
      icon: Brain,
      title: 'Machine Learning & Predictive Analytics',
      description: 'Advanced AI models that learn from data patterns to provide accurate predictions and insights.',
      color: 'text-primary-600',
      bgColor: 'bg-primary-100'
    },
    {
      icon: BarChart3,
      title: 'Data Unification Layer',
      description: 'Seamlessly integrate and harmonize data from multiple sources into a single, coherent view.',
      color: 'text-accent-600',
      bgColor: 'bg-accent-100'
    },
    {
      icon: Zap,
      title: 'Automation Engine',
      description: 'Streamlined workflows that automate repetitive tasks and accelerate data processing.',
      color: 'text-secondary-600',
      bgColor: 'bg-secondary-100'
    },
    {
      icon: Shield,
      title: 'Enterprise-Grade Security',
      description: 'End-to-end encryption, compliance frameworks, and robust access controls.',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: Cloud,
      title: 'Cloud-Native Architecture',
      description: 'Flexible, scalable deployment with cost-efficient cloud infrastructure.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      icon: Lock,
      title: 'Compliance Ready',
      description: 'Built-in support for GDPR, HIPAA, SOC 2, and other regulatory requirements.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ]

  const capabilities = [
    { name: 'GDPR Ready', color: 'bg-blue-500' },
    { name: 'HIPAA Compliant', color: 'bg-green-500' },
    { name: 'SOC 2 Type II', color: 'bg-purple-500' },
    { name: 'ISO 27001', color: 'bg-orange-500' },
    { name: 'Zero Trust', color: 'bg-red-500' },
    { name: 'End-to-End Encryption', color: 'bg-indigo-500' }
  ]

  return (
    <section id="technology" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Technology Behind Vend5
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Cutting-edge AI and enterprise-grade infrastructure powering the future of data intelligence
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="card p-6 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className={`w-16 h-16 ${feature.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-8 h-8 ${feature.color}`} />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Capability Badges */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Enterprise-Grade Capabilities
          </h3>
          
          <div className="flex flex-wrap justify-center gap-3">
            {capabilities.map((capability, index) => (
              <motion.span
                key={capability.name}
                className={`px-4 py-2 rounded-full text-white font-medium text-sm ${capability.color}`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                {capability.name}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Technical Highlights */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Technical Excellence
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-primary-500 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Real-time Processing</h4>
                  <p className="text-gray-600">
                    Sub-second response times for complex analytical queries across petabytes of data
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-accent-500 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Auto-scaling Infrastructure</h4>
                  <p className="text-gray-600">
                    Intelligent resource management that scales automatically based on demand
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-secondary-500 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Multi-cloud Support</h4>
                  <p className="text-gray-600">
                    Deploy on AWS, Azure, GCP, or on-premises with consistent performance
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-primary-50 to-accent-50 p-8 rounded-2xl"
          >
            <h4 className="text-xl font-bold text-gray-900 mb-4">
              Performance Metrics
            </h4>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Query Response Time</span>
                <span className="font-bold text-primary-600">&lt; 1 second</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Data Throughput</span>
                <span className="font-bold text-accent-600">100+ TB/hour</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Uptime SLA</span>
                <span className="font-bold text-secondary-600">99.99%</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Concurrent Users</span>
                <span className="font-bold text-green-600">10,000+</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Technology 