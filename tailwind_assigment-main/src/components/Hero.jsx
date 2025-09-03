import React from "react";

const Hero = () => {
  return (
    <section className="bg-black text-gray-300 body-font">
      <div className="container px-5 py-24 mx-auto">
        {/* Section Header */}
        <div className="flex flex-col text-center w-full mb-16">
          <h2 className="text-red-500 tracking-widest font-bold uppercase text-sm">
            The IronFit Method
          </h2>
          <h1 className="sm:text-4xl text-3xl font-extrabold text-white mt-2 uppercase">
            Your Journey to Strength
          </h1>
          <p className="lg:w-2/3 mx-auto leading-relaxed mt-4 text-gray-400">
            Follow our proven 3-step system to achieve lasting fitness results.
            Whether you’re just starting out or looking to level up, IronFit
            keeps you motivated and on track.
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-wrap lg:w-4/5 sm:mx-auto sm:mb-2 -mx-2">
          {/* Step 1 */}
          <div className="p-4 lg:w-1/3 sm:w-1/2 w-full">
            <div className="h-full bg-gray-900 px-8 pt-10 pb-12 rounded-2xl shadow-lg text-center border border-gray-800">
              <div className="w-16 h-16 inline-flex items-center justify-center rounded-full bg-red-600 text-white mb-6 shadow-md">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-8 h-8"
                  viewBox="0 0 24 24"
                >
                  <path d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-white mb-2">
                Step 1: Join the Gym
              </h2>
              <p className="leading-relaxed text-gray-400">
                Become a member and unlock access to state-of-the-art equipment
                and expert-led classes.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-4 lg:w-1/3 sm:w-1/2 w-full">
            <div className="h-full bg-gray-900 px-8 pt-10 pb-12 rounded-2xl shadow-lg text-center border border-gray-800">
              <div className="w-16 h-16 inline-flex items-center justify-center rounded-full bg-red-600 text-white mb-6 shadow-md">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-8 h-8"
                  viewBox="0 0 24 24"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-white mb-2">
                Step 2: Train with Experts
              </h2>
              <p className="leading-relaxed text-gray-400">
                Get guidance from professional trainers who will customize
                workouts to your goals.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="p-4 lg:w-1/3 sm:w-1/2 w-full">
            <div className="h-full bg-gray-900 px-8 pt-10 pb-12 rounded-2xl shadow-lg text-center border border-gray-800">
              <div className="w-16 h-16 inline-flex items-center justify-center rounded-full bg-red-600 text-white mb-6 shadow-md">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-8 h-8"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-white mb-2">
                Step 3: Transform Your Body
              </h2>
              <p className="leading-relaxed text-gray-400">
                Stay consistent and see the results — stronger, fitter, and more
                confident than ever.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <button className="flex mx-auto mt-16 text-white bg-red-600 border-0 py-3 px-10 focus:outline-none hover:bg-red-700 rounded-xl text-lg font-bold shadow-lg">
          Start Your Journey
        </button>
      </div>
    </section>
  );
};

export default Hero;
