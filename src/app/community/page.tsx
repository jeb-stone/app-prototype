const CommunityPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary-500 mb-6">
            Trading Community
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Connect with fellow traders, share insights, and learn together.
          </p>
          <div className="bg-white rounded-lg p-12 shadow-sm">
            <div className="text-6xl mb-4">👥</div>
            <h2 className="text-2xl font-bold text-secondary-500 mb-4">
              Community Platform Coming Soon
            </h2>
            <p className="text-gray-600 mb-8">
              We&apos;re building an exclusive community platform where members can connect, share strategies, and support each other&apos;s trading journey.
            </p>
            <button className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-200">
              Join the Waitlist
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CommunityPage
