import AnimatedButton from "../animations/AnimatedButton"

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="hero-content text-center mb-16">
          <div className="status-badge">
            <span className="status-dot"></span>
            Available for work
          </div>
          <h1 className="hero-title">
            Elevate Your Brand with
            <br />
            <span className="text-gray-600">Custom Software and</span>
            <br />
            Smart Digital Solutions.
          </h1>
          <p className="hero-description">
            ACT provides businesses with cutting-edge custom software development and innovative digital solutions. Our
            commitment is to craft impactful technology that enables startups and industry leaders alike to achieve
            their vision for measurable growth and lasting success.
          </p>
          <AnimatedButton className="mb-4">Start Your Project</AnimatedButton>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="mockup-container">
            <div className="mockup-browser">
              <div className="browser-header">
                <div className="browser-controls">
                  <div className="browser-dot bg-red-400"></div>
                  <div className="browser-dot bg-yellow-400"></div>
                  <div className="browser-dot bg-green-400"></div>
                </div>
                <div className="flex-1 mx-4">
                  <div className="browser-url">avyuktcore.com</div>
                </div>
              </div>

              <div className="p-4 md:p-8 bg-white">
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <img src="/assets/act-logo.png" alt="ACT Logo" className="w-6 h-6 md:w-8 md:h-8 object-contain" />
                    <span className="font-bold text-base md:text-lg tracking-tight">ACT</span>
                  </div>
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 tracking-tight">
                    Transform Your Business with Technology
                  </h2>
                  <p className="text-sm md:text-base text-gray-600 mb-6 font-normal">
                    Custom software development, eCommerce solutions, and digital innovation.
                  </p>
                  <div className="mockup-cta text-xs md:text-sm">Get Started Today</div>
                </div>
              </div>

              <div className="partners-section">
                <div className="text-center mb-6">
                  <p className="text-gray-400 text-xs md:text-sm mb-6 font-medium">
                    We've worked with innovative startups and enterprises
                  </p>
                  <div className="partners-grid">
                    <div className="partner-logo text-sm md:text-lg">DETAIL.CO</div>
                    <div className="partner-logo text-sm md:text-lg">PIZZAHOME</div>
                    <div className="partner-logo text-sm md:text-lg">YOSHI</div>
                    <div className="partner-logo text-sm md:text-lg">JOINWEB</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
