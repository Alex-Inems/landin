import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-12">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        
        {/* About Section */}
        <div>
          <h3 className="text-xl font-bold mb-4">About Us</h3>
          <p className="text-gray-400">
            We create exceptional experiences across fashion, construction, education, and beauty. Your satisfaction is our priority.
          </p>
        </div>
        
        {/* Links Section */}
        <div>
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">Home</a></li>
            <li><a href="/landing-pages/fashion" className="hover:text-white transition">Fashion</a></li>
            <li><a href="/landing-pages/construction" className="hover:text-white transition">Construction</a></li>
            <li><a href="/landing-pages/education" className="hover:text-white transition">Education</a></li>
            <li><a href="/landing-pages/beauty" className="hover:text-white transition">Beauty</a></li>
          </ul>
        </div>
        
        {/* Social Section */}
        <div>
          <h3 className="text-xl font-bold mb-4">Follow Us</h3>
          <div className="flex space-x-4 text-2xl">
            <a href="#" className="hover:text-white transition">🌐</a>
            <a href="#" className="hover:text-white transition">🐦</a>
            <a href="#" className="hover:text-white transition">📸</a>
            <a href="#" className="hover:text-white transition">💼</a>
          </div>
        </div>
      </div>
      
      <div className="mt-12 text-center text-gray-500">
        &copy; {new Date().getFullYear()} All Rights Reserved
      </div>
    </footer>
  );
}
