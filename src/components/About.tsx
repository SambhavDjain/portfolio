export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            About Me
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="glass p-10 md:p-14 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -z-10 pointer-events-none"></div>
          
          <div className="space-y-6 text-lg md:text-xl text-gray-300 font-light leading-relaxed">
            <p>
              I am <strong className="font-semibold text-white">Sambhav Jain</strong>, a computer science engineering student 
              with a strong interest in Artificial Intelligence and Machine Learning.
            </p>
            <p>
              I enjoy building practical machine learning systems and computer vision projects. 
              My biggest strength is the ability to quickly learn new technologies and adapt to new challenges.
            </p>
            <p>
              I focus on developing intelligent systems that combine AI, automation, and real-world problem solving.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
