import { FaGithub } from 'react-icons/fa';

export default function Projects() {
  const projects = [
    {
      title: 'Customer Segmentation',
      description: 'Machine learning model used to group customers based on behavioral patterns.',
      tech: 'Python • Machine Learning',
      githubLink: 'https://github.com/SambhavDjain',
    },
    {
      title: 'Object Detection System',
      description: 'Computer vision system using YOLO and OpenCV for real-time object detection.',
      tech: 'YOLO • OpenCV • Python',
      githubLink: 'https://github.com/SambhavDjain',
    },
    {
      title: 'Handwritten Digit Recognition',
      description: 'Deep learning model recognizing digits using TensorFlow.',
      tech: 'TensorFlow • Python • OpenCV',
      githubLink: 'https://github.com/SambhavDjain', 
    },
    {
      title: 'Color Detection System',
      description: 'Image processing system detecting colors in real time.',
      tech: 'OpenCV • Python',
      githubLink: 'https://github.com/SambhavDjain',
    },
  ];

  return (
    <section id="projects" className="py-24 relative bg-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Featured Projects
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="glass rounded-2xl p-8 flex flex-col justify-between border border-white/5 hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div>
                <h3 className="text-2xl font-semibold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 font-light leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="mt-auto space-y-6">
                <div className="text-sm font-medium text-primary tracking-wide">
                  {project.tech}
                </div>
                
                <a 
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-white bg-white/10 hover:bg-primary/20 hover:text-primary border border-white/10 hover:border-primary/50 transition-all duration-300 rounded-full px-5 py-2 font-medium"
                >
                  <FaGithub className="text-xl" />
                  <span>View Code</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
