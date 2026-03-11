import Link from 'next/link';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Hero() {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none animate-pulse duration-1000"></div>

      <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center space-y-8 z-10">
        
        {/* Main Heading Text */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white drop-shadow-lg">
            Sambhav Jain
          </h1>
          <h2 className="text-2xl md:text-4xl font-semibold text-gradient tracking-wide">
            AI • Machine Learning Engineer
          </h2>
        </div>

        {/* Description */}
        <p className="max-w-2xl text-lg md:text-xl text-gray-400 font-light leading-relaxed">
          Engineering student specializing in AI systems, machine learning applications, and intelligent automation. 
          Passionate about building practical ML solutions and quickly learning new technologies.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <a 
            href="#projects"
            className="px-8 py-3 rounded-full bg-primary hover:bg-primary/90 text-white font-medium transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-primary/30"
          >
            View Projects
          </a>
          <a 
            href="#contact"
            className="px-8 py-3 rounded-full glass border border-primary/50 hover:bg-white/10 text-white font-medium transition-all duration-300 transform hover:-translate-y-1"
          >
            Contact Me
          </a>
        </div>

        {/* Social Links */}
        <div className="flex gap-6 pt-12 items-center justify-center">
          <a
            href="https://github.com/SambhavDjain"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110"
            aria-label="GitHub"
          >
            <FaGithub size={28} />
          </a>
          <a
            href="https://www.linkedin.com/in/sambhav-jain-b8b072362/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#0A66C2] transition-colors duration-300 transform hover:scale-110"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={28} />
          </a>
          <a
            href="mailto:sambhavjain4620@gmail.com"
            className="text-gray-400 hover:text-red-500 transition-colors duration-300 transform hover:scale-110"
            aria-label="Email"
          >
            <FaEnvelope size={28} />
          </a>
        </div>
      </div>
    </section>
  );
}
