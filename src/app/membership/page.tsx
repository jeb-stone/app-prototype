'use client'

import { Check, Star } from 'lucide-react'

const MembershipPage = () => {
  const membershipTiers = [
    {
      name: 'Basic',
      price: 29,
      period: 'month',
      description: 'Perfect for beginners starting their trading journey',
      features: [
        'Access to fundamental trading courses',
        'Basic market analysis tools',
        'Weekly market updates',
        'Community forum access',
        'Email support',
        'Mobile app access'
      ],
      popular: false,
      buttonText: 'Start Basic Plan',
      color: 'primary'
    },
    {
      name: 'Standard',
      price: 79,
      period: 'month',
      description: 'Most popular choice for serious traders',
      features: [
        'Everything in Basic',
        'Advanced trading strategies',
        'Live trading sessions',
        'Technical analysis tools',
        'Risk management calculator',
        'Priority support',
        'Exclusive webinars',
        'Trading journal templates'
      ],
      popular: true,
      buttonText: 'Start Standard Plan',
      color: 'accent'
    },
    {
      name: 'Premium',
      price: 149,
      period: 'month',
      description: 'Complete trading mastery with personal guidance',
      features: [
        'Everything in Standard',
        'One-on-one mentoring sessions',
        'Custom trading strategies',
        'Real-time trade alerts',
        'Advanced portfolio analytics',
        'Direct access to founder',
        'VIP community access',
        'Quarterly strategy reviews',
        'Custom indicator development'
      ],
      popular: false,
      buttonText: 'Start Premium Plan',
      color: 'secondary'
    }
  ]

  const handleSelectPlan = (planName: string) => {
    // This will integrate with Stripe later
    console.log(`Selected plan: ${planName}`)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary-500 mb-6">
            Choose Your Trading Journey
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select the membership tier that fits your trading goals. All plans include access to the Dipae Method fundamentals and our supportive community.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {membershipTiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${
                tier.popular ? 'ring-2 ring-accent-500 scale-105' : ''
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-accent-500 to-primary-500 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center">
                    <Star size={16} className="mr-1" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                {/* Plan Name and Price */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-secondary-500 mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{tier.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-secondary-500">
                      ${tier.price}
                    </span>
                    <span className="text-gray-500 ml-2">/{tier.period}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check 
                        size={20} 
                        className={`${
                          tier.color === 'primary' ? 'text-primary-500' :
                          tier.color === 'accent' ? 'text-accent-500' :
                          'text-secondary-500'
                        } mr-3 mt-0.5 flex-shrink-0`}
                      />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  onClick={() => handleSelectPlan(tier.name)}
                  className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 ${
                    tier.popular
                      ? 'bg-gradient-to-r from-accent-500 to-primary-500 text-white hover:from-accent-600 hover:to-primary-600 shadow-lg hover:shadow-xl'
                      : tier.color === 'primary'
                      ? 'bg-primary-500 text-white hover:bg-primary-600'
                      : 'bg-secondary-500 text-white hover:bg-secondary-600'
                  }`}
                >
                  {tier.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-secondary-500 mb-4">
              All Plans Include
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-gray-600">
              <div>
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Check className="text-primary-500" size={24} />
                </div>
                <p className="font-medium">30-Day Money Back Guarantee</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Check className="text-accent-500" size={24} />
                </div>
                <p className="font-medium">Cancel Anytime</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Check className="text-secondary-500" size={24} />
                </div>
                <p className="font-medium">Lifetime Access to Materials</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MembershipPage
