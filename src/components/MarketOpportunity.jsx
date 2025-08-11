import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { DollarSign, TrendingUp, Users, Zap } from 'lucide-react'

const AnimatedCounter = ({ value, suffix = '', duration = 2 }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let startTime = null
      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
        setCount(Math.floor(progress * value))
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [isInView, value, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

const MarketOpportunity = () => {
  const marketStats = [
    {
      icon: DollarSign,
      value: 200,
      suffix: 'B+',
      label: 'AI Data Analytics Market by 2030',
      color: 'text-primary-600',
      bgColor: 'bg-primary-100'
    },
    {
      icon: TrendingUp,
      value: 25,
      suffix: '%',
      label: 'Annual Growth Rate (CAGR)',
      color: 'text-accent-600',
      bgColor: 'bg-accent-100'
    },
    {
      icon: Users,
      value: 85,
      suffix: '%',
      label: 'Enterprise AI Adoption Rate',
      color: 'text-secondary-600',
      bgColor: 'bg-secondary-100'
    },
    {
      icon: Zap,
      value: 10,
      suffix: 'x',
      label: 'Faster Decision Making',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    }
  ]

  return (
    <section id="market" className="section-padding gradient-bg">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Market Opportunity
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            The AI revolution is here, and the timing couldn't be better
          </p>
        </motion.div>

        {/* Market Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {marketStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={`w-20 h-20 mx-auto mb-4 rounded-full ${stat.bgColor} flex items-center justify-center shadow-lg`}>
                <stat.icon className={`w-10 h-10 ${stat.color}`} />
              </div>
              <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-gray-600 font-medium leading-tight">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why Now Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Why Now is the Right Time
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-primary-500 rounded-full flex-shrink-0 mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">AI Maturity</h4>
                  <p className="text-gray-600">
                    Machine learning and AI technologies have reached enterprise-ready maturity levels
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-accent-500 rounded-full flex-shrink-0 mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Data Explosion</h4>
                  <p className="text-gray-600">
                    Enterprises are generating more data than ever, creating urgent need for intelligent processing
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-secondary-500 rounded-full flex-shrink-0 mt-1"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Competitive Pressure</h4>
                  <p className="text-gray-600">
                    Early AI adopters are gaining significant competitive advantages in their markets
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
            className="bg-white p-8 rounded-2xl shadow-lg"
          >
            <h4 className="text-xl font-bold text-gray-900 mb-4">
              Investor Benefits
            </h4>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Proprietary AI framework with competitive moats</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">High-growth market with proven demand</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Scalable SaaS model with recurring revenue</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Early-stage valuation with significant upside</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Strategic acquisition potential by tech giants</span>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-primary-50 rounded-lg">
              <p className="text-primary-800 text-sm">
                <strong>Revenue Model:</strong> SaaS subscription + enterprise licensing + professional services
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default MarketOpportunity 