'use client'

import { TrendingUp, Target, Shield, Users, BookOpen, BarChart3 } from 'lucide-react'

const AboutPage = () => {
  const steps = [
    {
      number: '01',
      title: 'Learn the Fundamentals',
      description: 'Master the core principles of stock trading with our comprehensive curriculum covering market basics, technical analysis, and risk management.',
      icon: BookOpen
    },
    {
      number: '02',
      title: 'Identify Trade Setups',
      description: 'Learn to recognize high-probability trading opportunities using proven patterns and our proprietary screening methods.',
      icon: Target
    },
    {
      number: '03',
      title: 'Use Our Evaluation Tools',
      description: 'Apply our suite of indicators and analysis tools to validate trades before execution, ensuring disciplined decision-making.',
      icon: BarChart3
    },
    {
      number: '04',
      title: 'Develop Market Awareness',
      description: 'Build intuition for market conditions, sentiment, and timing through real-world practice and guided observation.',
      icon: TrendingUp
    },
    {
      number: '05',
      title: 'Master Risk Management',
      description: 'Implement proven strategies to protect your capital and maximize returns through proper position sizing and stop-loss techniques.',
      icon: Shield
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* How it Works Section */}
      <section id="how-it-works" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-500 mb-6">
              How the Dipae Method Works
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our step-by-step approach to learning and applying the fundamental principles of stock trading. 
              Master discipline, patience, and emotional control through proven methodologies.
            </p>
          </div>

          <div className="space-y-16">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } items-center gap-12`}
              >
                {/* Content */}
                <div className="flex-1 space-y-6">
                  <div className="flex items-center space-x-4">
                    <span className="text-4xl font-bold text-primary-500">
                      {step.number}
                    </span>
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                      <step.icon className="text-white" size={24} />
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-secondary-500">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Visual Element */}
                <div className="flex-1">
                  <div className="bg-white rounded-2xl p-8 shadow-lg">
                    <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                      <step.icon className="text-gray-400" size={64} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-20">
            <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-12 text-white">
              <h3 className="text-3xl font-bold mb-4">
                Ready to Start Your Trading Journey?
              </h3>
              <p className="text-xl mb-8 opacity-90">
                Join thousands of traders who have transformed their approach with the Dipae Method
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-primary-500 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
                  View Membership Plans
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-500 transition-colors">
                  Download Free eBook
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section id="who-we-are" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-secondary-500 mb-8">
                Who We Are
              </h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  Founded by experienced traders and financial educators, Dipae Stock Trading was born from a simple belief: 
                  that successful trading is not about luck or complex algorithms, but about mastering the fundamentals of 
                  discipline, patience, and emotional control.
                </p>
                <p>
                  Our team combines decades of market experience with proven educational methodologies to create a learning 
                  environment where novice and beginner traders can develop real skills and achieve consistent results.
                </p>
                <p>
                  We believe that with the right guidance, dedication, and systematic approach, anyone can learn to trade 
                  successfully. Our mission is to democratize trading education and help our community build lasting wealth 
                  through disciplined market participation.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-500 mb-2">10K+</div>
                  <div className="text-gray-600">Active Members</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-500 mb-2">95%</div>
                  <div className="text-gray-600">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary-500 mb-2">5+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>

            {/* Founder Image Placeholder */}
            <div className="lg:order-first">
              <div className="relative">
                <div className="bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl p-8">
                  <div className="aspect-square bg-white rounded-xl shadow-lg flex items-center justify-center">
                    <img 
                      src="/founder-placeholder.jpg" 
                      alt="Dipae Founder" 
                      className="w-full h-full object-cover rounded-xl"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = '<div class="flex flex-col items-center justify-center h-full text-gray-400"><Users size="64" /><p class="mt-4 text-lg">Founder Photo</p><p class="text-sm">Coming Soon</p></div>';
                        }
                      }}
                    />
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-accent-500 to-primary-500 rounded-full opacity-20"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-secondary-500 to-primary-500 rounded-full opacity-20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-secondary-500 mb-4">
              Our Core Values
            </h3>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="text-primary-500" size={32} />
              </div>
              <h4 className="text-xl font-bold text-secondary-500 mb-4">Discipline</h4>
              <p className="text-gray-600">
                We teach systematic approaches and rule-based trading to eliminate emotional decision-making.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="text-accent-500" size={32} />
              </div>
              <h4 className="text-xl font-bold text-secondary-500 mb-4">Integrity</h4>
              <p className="text-gray-600">
                Honest education with realistic expectations and transparent methodologies.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-secondary-500" size={32} />
              </div>
              <h4 className="text-xl font-bold text-secondary-500 mb-4">Community</h4>
              <p className="text-gray-600">
                Building a supportive environment where traders learn from each other and grow together.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
