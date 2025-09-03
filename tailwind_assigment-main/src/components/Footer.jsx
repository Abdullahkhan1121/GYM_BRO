import React from 'react'

const Footer = () => {
  return (
    <>
      <footer className="bg-black text-gray-400 body-font border-t border-gray-800">
        <div className="container px-5 py-16 mx-auto flex md:items-start md:flex-row md:flex-nowrap flex-wrap flex-col">
          {/* Brand */}
          <div className="w-64 flex-shrink-0 mx-auto text-center md:text-left">
            <a className="flex title-font font-bold items-center md:justify-start justify-center text-red-500 text-2xl">
              <img
                src="https://img.icons8.com/ios-filled/50/ff0000/dumbbell.png"
                alt="IronFit Logo"
                className="h-8 w-auto mr-2"
              />
              IronFit
            </a>
            <p className="mt-4 text-sm text-gray-400">
              Train hard, stay strong. Your ultimate destination for fitness,
              strength, and transformation.
            </p>
          </div>

          {/* Links */}
          <div className="flex-grow flex flex-wrap md:pl-20 mt-10 md:mt-0 text-center md:text-left">
            <div className="lg:w-1/4 md:w-1/2 w-full px-4">
              <h2 className="title-font font-bold text-white tracking-widest text-sm mb-3 uppercase">
                Programs
              </h2>
              <nav className="list-none mb-6">
                <li>
                  <a className="text-gray-400 hover:text-red-500">Strength Training</a>
                </li>
                <li>
                  <a className="text-gray-400 hover:text-red-500">Cardio</a>
                </li>
                <li>
                  <a className="text-gray-400 hover:text-red-500">CrossFit</a>
                </li>
                <li>
                  <a className="text-gray-400 hover:text-red-500">Yoga</a>
                </li>
              </nav>
            </div>

            <div className="lg:w-1/4 md:w-1/2 w-full px-4">
              <h2 className="title-font font-bold text-white tracking-widest text-sm mb-3 uppercase">
                About
              </h2>
              <nav className="list-none mb-6">
                <li>
                  <a className="text-gray-400 hover:text-red-500">Our Trainers</a>
                </li>
                <li>
                  <a className="text-gray-400 hover:text-red-500">Facilities</a>
                </li>
                <li>
                  <a className="text-gray-400 hover:text-red-500">Membership</a>
                </li>
                <li>
                  <a className="text-gray-400 hover:text-red-500">Careers</a>
                </li>
              </nav>
            </div>

            <div className="lg:w-1/4 md:w-1/2 w-full px-4">
              <h2 className="title-font font-bold text-white tracking-widest text-sm mb-3 uppercase">
                Support
              </h2>
              <nav className="list-none mb-6">
                <li>
                  <a className="text-gray-400 hover:text-red-500">Contact Us</a>
                </li>
                <li>
                  <a className="text-gray-400 hover:text-red-500">FAQs</a>
                </li>
                <li>
                  <a className="text-gray-400 hover:text-red-500">Privacy Policy</a>
                </li>
                <li>
                  <a className="text-gray-400 hover:text-red-500">Terms</a>
                </li>
              </nav>
            </div>

            <div className="lg:w-1/4 md:w-1/2 w-full px-4">
              <h2 className="title-font font-bold text-white tracking-widest text-sm mb-3 uppercase">
                Follow Us
              </h2>
              <div className="flex justify-center md:justify-start space-x-4">
                <a className="text-gray-400 hover:text-red-500">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a className="text-gray-400 hover:text-red-500">
                  <i className="fab fa-twitter"></i>
                </a>
                <a className="text-gray-400 hover:text-red-500">
                  <i className="fab fa-instagram"></i>
                </a>
                <a className="text-gray-400 hover:text-red-500">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="bg-gray-900 border-t border-gray-800">
          <div className="container mx-auto py-4 px-5 flex flex-wrap flex-col sm:flex-row">
            <p className="text-gray-500 text-sm text-center sm:text-left">
              © 2025 IronFit Gym — All Rights Reserved
            </p>
            <span className="inline-flex sm:ml-auto sm:mt-0 mt-2 justify-center sm:justify-start text-sm text-gray-400">
              Built with ❤️ & 💪 by IronFit
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
