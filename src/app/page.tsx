export default function Home() {
  return (
    <div className="min-h-screen bg-[#fefefe] text-gray-900 font-sans flex flex-col">
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-6 border-b border-gray-200">
        <h1 className="text-2xl font-extrabold tracking-tight">TechNova</h1>
        <nav className="flex space-x-6 text-gray-600 font-medium">
          <a href="#" className="hover:text-black">Home</a>
          <a href="#" className="hover:text-black">Products</a>
          <a href="#" className="hover:text-black">Services</a>
          <a href="#" className="hover:text-black">Contact</a>
        </nav>
        <button className="px-4 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-800">
          Get Started
        </button>
      </header>

      {/* Hero Section Split Layout */}
      <section className="flex flex-col md:flex-row flex-grow">
        {/* Left Content */}
        <div className="flex flex-col justify-center px-10 py-16 md:w-1/2 space-y-6">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Build the Future with <span className="text-blue-600">TechNova</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-lg">
            We create cutting-edge digital solutions for startups and enterprises. 
            Empower your business with our innovative technology and seamless experiences.
          </p>
          <div className="flex space-x-4">
            <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">
              Learn More
            </button>
            <button className="px-6 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-100">
              Contact Us
            </button>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="md:w-1/2 bg-[#f5f7ff] flex items-center justify-center p-10">
          <img 
            src="paras.jfif" 
            alt="Tech Illustration" 
            className="max-w-md w-full"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} TechNova. All rights reserved.
      </footer>
    </div>
  );
}
