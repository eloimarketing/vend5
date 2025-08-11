import { motion } from 'framer-motion'
import { Calendar, CheckCircle, Clock, Target, Rocket } from 'lucide-react'

const Roadmap = () => {
  const phases = [
    {
      phase: 'Phase 1',
      title: 'Foundation & MVP',
      timeline: 'Q1-Q2 2024',
      status: 'completed',
      description: 'Core platform architecture, basic AI models, and minimum viable product development',
      milestones: [
        'Platform architecture design',
        'Core AI framework development',
        'Basic data processing engine',
        'Security framework implementation',
        'MVP feature set completion'
      ],
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      phase: 'Phase 2',
      title: 'Beta Launch & Testing',
      timeline: 'Q3-Q4 2024',
      status: 'current',
      description: 'Beta testing with select enterprise partners, performance optimization, and feature refinement',
      milestones: [
        'Beta partner onboarding',
        'Performance optimization',
        'User feedback integration',
        'Security audit completion',
        'Compliance certification'
      ],
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      phase: 'Phase 3',
      title: 'Market Launch',
      timeline: 'Q1-Q2 2025',
      status: 'upcoming',
      description: 'Full commercial launch, market expansion, and customer acquisition',
      milestones: [
        'Commercial launch',
        'Sales team expansion',
        'Market penetration strategy',
        'Customer success program',
        'Revenue milestone targets'
      ],
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      phase: 'Phase 4',
      title: 'Scale & Expansion',
      timeline: 'Q3-Q4 2025',
      status: 'upcoming',
      description: 'International expansion, advanced AI capabilities, and strategic partnerships',
      milestones: [
        'International market entry',
        'Advanced AI features',
        'Strategic partnerships',
        'Market leadership position',
        'Exit strategy preparation'
      ],
      icon: Rocket,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-600" />
      case 'current':
        return <Clock className="w-6 h-6 text-blue-600" />
      case 'upcoming':
        return <Target className="w-6 h-6 text-gray-400" />
      default:
        return <Target className="w-6 h-6 text-gray-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'border-green-500 bg-green-50'
      case 'current':
        return 'border-blue-500 bg-blue-50'
      case 'upcoming':
        return 'border-gray-300 bg-gray-50'
      default:
        return 'border-gray-300 bg-gray-50'
    }
  }

  return (
    <section id="roadmap" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Development Roadmap
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our strategic path to market leadership and investor returns
          </p>
        </motion.div>

        {/* Roadmap Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300 hidden lg:block"></div>
          
          <div className="space-y-12">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.phase}
                className="relative"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 top-6 w-4 h-4 bg-white border-4 border-primary-500 rounded-full hidden lg:block z-10"></div>
                
                <div className={`lg:ml-24 p-6 rounded-xl border-l-4 ${getStatusColor(phase.status)}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 ${phase.bgColor} rounded-full flex items-center justify-center`}>
                        {getStatusIcon(phase.status)}
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-500">{phase.phase}</span>
                        <h3 className="text-xl font-bold text-gray-900">{phase.title}</h3>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        {phase.timeline}
                      </div>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        phase.status === 'completed' ? 'bg-green-100 text-green-800' :
                        phase.status === 'current' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {phase.status === 'completed' ? 'Completed' :
                         phase.status === 'current' ? 'In Progress' :
                         'Upcoming'}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {phase.description}
                  </p>
                  
                  <div className="space-y-2">
                    {phase.milestones.map((milestone, milestoneIndex) => (
                      <div key={milestoneIndex} className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          phase.status === 'completed' ? 'bg-green-500' :
                          phase.status === 'current' ? 'bg-blue-500' :
                          'bg-gray-400'
                        }`}></div>
                        <span className="text-sm text-gray-600">{milestone}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Investment Timeline */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Investment Timeline
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-primary-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Immediate</h4>
              <p className="text-gray-600 text-sm">
                Strategic investment round to accelerate development and market entry
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-accent-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">6-12 Months</h4>
              <p className="text-gray-600 text-sm">
                Series A funding for market expansion and team growth
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Rocket className="w-8 h-8 text-secondary-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">18-24 Months</h4>
              <p className="text-gray-600 text-sm">
                Strategic acquisition or Series B for international expansion
              </p>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Join the Journey?
            </h3>
            <p className="text-gray-600 mb-6">
              Invest in Vend5 now and be part of the AI revolution that's transforming enterprise data intelligence.
            </p>
            <button
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary text-lg px-8 py-4"
            >
              Start the Conversation
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Roadmap 