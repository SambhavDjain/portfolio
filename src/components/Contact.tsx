import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[400px] bg-primary/5 rounded-[100%] blur-[100px] -z-10 pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
        
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Let's Connect
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-8"></div>
          
          <p className="text-lg text-gray-400 font-light leading-relaxed">
            If you want to collaborate on AI or machine learning projects or discuss opportunities, feel free to reach out.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-6 mt-10">
          <a 
            href="https://github.com/SambhavDjain"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl glass border border-white/10 hover:border-primary/50 hover:bg-white/5 text-white transition-all duration-300 transform hover:-translate-y-1 group"
          >
            <FaGithub className="text-2xl group-hover:text-white transition-colors" />
            <span className="font-medium tracking-wide">GitHub</span>
          </a>

          <a 
            href="https://www.linkedin.com/in/sambhav-jain-b8b072362/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl glass border border-white/10 hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/10 text-white transition-all duration-300 transform hover:-translate-y-1 group"
          >
            <FaLinkedin className="text-2xl group-hover:text-[#0A66C2] transition-colors" />
            <span className="font-medium tracking-wide">LinkedIn</span>
          </a>

          <a 
            href="mailto:sambhavjain4620@gmail.com"
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl glass border border-white/10 hover:border-red-500/50 hover:bg-red-500/10 text-white transition-all duration-300 transform hover:-translate-y-1 group"
          >
            <FaEnvelope className="text-2xl group-hover:text-red-500 transition-colors" />
            <span className="font-medium tracking-wide">Send Email</span>
          </a>
        </div>

      </div>
    </section>
  );
}
