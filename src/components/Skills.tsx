export default function Skills() {
  const skillCategories = [
    {
      title: 'Machine Learning',
      skills: ['TensorFlow', 'YOLO', 'Scikit-learn'],
    },
    {
      title: 'Computer Vision',
      skills: ['OpenCV', 'Object Detection', 'Image Processing'],
    },
    {
      title: 'Programming',
      skills: ['Python', 'Web Development'],
    },
    {
      title: 'Frontend',
      skills: ['TailwindCSS'],
    },
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Technical Skills
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="glass p-8 rounded-2xl border border-white/5 hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-2 group"
            >
              {/* Category Title */}
              <h3 className="text-xl font-semibold text-white mb-6 group-hover:text-primary transition-colors duration-300">
                {category.title}
              </h3>

              {/* Skills List */}
              <ul className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <li 
                    key={skillIndex}
                    className="flex items-center text-gray-300 group-hover:text-white transition-colors duration-300"
                  >
                    <span className="w-2 h-2 bg-primary rounded-full mr-3 shadow-[0_0_8px_rgba(168,85,247,0.8)]"></span>
                    <span className="font-medium tracking-wide">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
