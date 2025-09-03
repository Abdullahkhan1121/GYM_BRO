import React from 'react'

const Contact = () => {
  return (
    <>
      <section className="bg-black text-gray-300 body-font relative">
        <div className="container px-5 py-24 mx-auto flex sm:flex-nowrap flex-wrap">
          {/* Map Section */}
          <div className="lg:w-2/3 md:w-1/2 bg-gray-900 rounded-lg overflow-hidden sm:mr-10 p-10 flex items-end justify-start relative shadow-lg shadow-red-900/20">
            <iframe
              width="100%"
              height="100%"
              title="map"
              className="absolute inset-0"
              frameBorder={0}
              marginHeight={0}
              marginWidth={0}
              scrolling="no"
              src="https://maps.google.com/maps?width=100%&height=600&hl=en&q=Gym%20Center&ie=UTF8&t=&z=14&iwloc=B&output=embed"
              style={{ filter: "grayscale(1) contrast(1.2) opacity(0.2)" }}
            />
            <div className="bg-black/80 relative flex flex-wrap py-6 rounded-lg">
              <div className="lg:w-1/2 px-6">
                <h2 className="title-font font-bold text-red-500 tracking-widest text-xs">
                  ADDRESS
                </h2>
                <p className="mt-1 text-gray-300">
                  123 Iron Street, Muscle City, Fitness World
                </p>
              </div>
              <div className="lg:w-1/2 px-6 mt-4 lg:mt-0">
                <h2 className="title-font font-bold text-red-500 tracking-widest text-xs">
                  EMAIL
                </h2>
                <a className="text-gray-300 leading-relaxed hover:text-red-400">
                  contact@ironfit.com
                </a>
                <h2 className="title-font font-bold text-red-500 tracking-widest text-xs mt-4">
                  PHONE
                </h2>
                <p className="leading-relaxed">+92 300 1234567</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-1/3 md:w-1/2 flex flex-col md:ml-auto w-full md:py-8 mt-8 md:mt-0 bg-gray-900 rounded-lg p-8 shadow-lg shadow-red-900/20">
            <h2 className="text-white text-2xl font-bold mb-5 uppercase">
              Get in Touch
            </h2>
            <p className="leading-relaxed mb-6 text-gray-400">
              Have questions about memberships or training programs? Drop us a
              message and we’ll get back to you.
            </p>
            <div className="relative mb-4">
              <label htmlFor="name" className="leading-7 text-sm text-gray-400">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full bg-black border border-gray-700 rounded focus:border-red-500 focus:ring-2 focus:ring-red-600 text-white py-2 px-3 outline-none transition"
              />
            </div>
            <div className="relative mb-4">
              <label htmlFor="email" className="leading-7 text-sm text-gray-400">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full bg-black border border-gray-700 rounded focus:border-red-500 focus:ring-2 focus:ring-red-600 text-white py-2 px-3 outline-none transition"
              />
            </div>
            <div className="relative mb-4">
              <label
                htmlFor="message"
                className="leading-7 text-sm text-gray-400"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                className="w-full bg-black border border-gray-700 rounded focus:border-red-500 focus:ring-2 focus:ring-red-600 text-white py-2 px-3 h-32 resize-none outline-none transition"
              />
            </div>
            <button className="text-white bg-red-600 hover:bg-red-700 rounded py-3 px-6 font-semibold transition">
              Send Message
            </button>
            <p className="text-xs text-gray-400 mt-4">
              We value your feedback — let’s build your strength together 💪
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
