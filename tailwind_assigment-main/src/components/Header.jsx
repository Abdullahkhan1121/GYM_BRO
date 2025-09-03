import React from 'react'

const Header = () => {
  return (
    <>
      <div className="bg-black">
        <header className="absolute inset-x-0 top-0 z-50">
          <nav
            aria-label="Global"
            className="flex items-center justify-between p-6 lg:px-12"
          >
            {/* Logo */}
            <div className="flex lg:flex-1 items-center">
              <a href="#" className="flex items-center gap-2">
                <img
                  src="https://img.icons8.com/ios-filled/50/ff0000/dumbbell.png"
                  alt="Gym Logo"
                  className="h-8 w-auto"
                />
                <span className="text-xl font-bold text-red-500">
                  IronFit
                </span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden">
              <button
                type="button"
                command="show-modal"
                commandfor="mobile-menu"
                className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-200"
              >
                <span className="sr-only">Open main menu</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="size-6"
                >
                  <path
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex lg:gap-x-10">
              <a href="#" className="text-sm font-semibold text-white hover:text-red-500">
                Programs
              </a>
              <a href="#" className="text-sm font-semibold text-white hover:text-red-500">
                Trainers
              </a>
              <a href="#" className="text-sm font-semibold text-white hover:text-red-500">
                Membership
              </a>
              <a href="#" className="text-sm font-semibold text-white hover:text-red-500">
                Contact
              </a>
            </div>

            {/* Login */}
            <div className="hidden lg:flex lg:flex-1 lg:justify-end">
              <a href="#" className="text-sm font-semibold text-red-500 hover:text-red-400">
                Login →
              </a>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <div className="relative isolate px-6 pt-24 lg:px-8">
          {/* Background Gradient */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
          >
            <div
              style={{
                clipPath:
                  "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"
              }}
              className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-red-600 to-gray-800 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[70rem]"
            />
          </div>

          <div className="mx-auto max-w-2xl py-32 sm:py-40 lg:py-52 text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl uppercase">
              Train Hard. Stay Strong.
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Push your limits with world-class trainers, modern equipment, and programs built to transform your body and mind.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#"
                className="rounded-md bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                Join Now
              </a>
              <a href="#" className="text-sm font-semibold text-white hover:text-red-500">
                View Plans →
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Header
