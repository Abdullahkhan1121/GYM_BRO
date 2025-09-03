import React from 'react'

const Feature = () => {
  return (
    <>
      <section className="text-gray-300 body-font bg-black">
        <div className="container px-5 py-24 mx-auto">
          {/* Section Heading */}
          <div className="flex flex-col text-center w-full mb-20">
            <h2 className="text-xs text-red-500 tracking-widest font-semibold uppercase mb-1">
              Why Choose IronFit?
            </h2>
            <h1 className="sm:text-3xl text-2xl font-bold text-white mb-4">
              Everything you need to smash your fitness goals
            </h1>
            <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-gray-400">
              From beginners to pro athletes, IronFit provides the training, guidance, and environment to help you achieve peak performance.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="flex flex-wrap">
            <div className="xl:w-1/4 lg:w-1/2 md:w-full px-8 py-6 border-l-2 border-gray-800">
              <h2 className="text-lg sm:text-xl text-white font-bold mb-2">
                Strength Training Programs
              </h2>
              <p className="leading-relaxed text-base mb-4">
                Custom workout plans designed to build muscle, improve endurance, and transform your body.
              </p>
              <a href="#" className="text-red-500 hover:text-red-400 inline-flex items-center">
                Learn More
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  className="w-4 h-4 ml-2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="xl:w-1/4 lg:w-1/2 md:w-full px-8 py-6 border-l-2 border-gray-800">
              <h2 className="text-lg sm:text-xl text-white font-bold mb-2">
                Certified Personal Trainers
              </h2>
              <p className="leading-relaxed text-base mb-4">
                Train with expert coaches who guide you every step, keeping you motivated and safe.
              </p>
              <a href="#" className="text-red-500 hover:text-red-400 inline-flex items-center">
                Learn More
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  className="w-4 h-4 ml-2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="xl:w-1/4 lg:w-1/2 md:w-full px-8 py-6 border-l-2 border-gray-800">
              <h2 className="text-lg sm:text-xl text-white font-bold mb-2">
                Modern Equipment
              </h2>
              <p className="leading-relaxed text-base mb-4">
                Access the latest machines, free weights, and training zones designed for maximum efficiency.
              </p>
              <a href="#" className="text-red-500 hover:text-red-400 inline-flex items-center">
                Learn More
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  className="w-4 h-4 ml-2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="xl:w-1/4 lg:w-1/2 md:w-full px-8 py-6 border-l-2 border-gray-800">
              <h2 className="text-lg sm:text-xl text-white font-bold mb-2">
                Flexible Membership Plans
              </h2>
              <p className="leading-relaxed text-base mb-4">
                Choose from daily passes, monthly, or yearly plans that suit your lifestyle and goals.
              </p>
              <a href="#" className="text-red-500 hover:text-red-400 inline-flex items-center">
                Learn More
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  className="w-4 h-4 ml-2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* CTA Button */}
          <button className="flex mx-auto mt-16 text-white bg-red-600 border-0 py-3 px-10 focus:outline-none hover:bg-red-700 rounded-lg text-lg font-semibold">
            Join the Gym Today
          </button>
        </div>
      </section>
    </>
  )
}

export default Feature
