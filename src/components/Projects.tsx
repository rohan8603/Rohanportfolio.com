import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Tic-Tac-Toe Game',
    description:
      'A fully functional Tic-Tac-Toe game with two-player mode, win detection, draw handling, and a clean, responsive UI.',
    image: 'https://raw.githubusercontent.com/rohan8603/portfolio-assest/main/Screenshot%20(30).png',
    tags: ['html','css','js'],

    liveUrl: 'https://rohan8603.github.io/Ranatictactoc.com/',
    githubUrl: 'https://github.com/rohan8603/Ranatictactoc.com',

    featured: true,
  },
  {
    title: 'AgroMentorAi',
    description:
      'AgroMentor AI – Smart farming insights powered by data and intelligence.',
    image: 'https://raw.githubusercontent.com/rohan8603/portfolio-assest/main/Screenshot%20(32).png',
    tags: ['React', 'TypeScript', 'Firebase', 'Tailwind'],

    liveUrl: 'https://agromentorai.onrender.com/',
    githubUrl:' https://github.com/rohan8603/AgroMentorAi-',

    featured: true,
  },
  {
    title: 'Weather Dashboard',
    description:
      'A responsive Weather App that fetches real-time weather data.',
    image: 'https://raw.githubusercontent.com/rohan8603/portfolio-assest/main/Screenshot%20(31).png',
    tags: ['html','css','js'],

    liveUrl: 'https://rohan8603.github.io/weather2/',
    githubUrl: 'https://github.com/rohan8603/weather2',
    featured: false,
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A selection of projects that showcase my skills and passion for web development
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Hover Buttons */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 space-x-4">
                  
                  {/* LIVE DEMO */}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>

                  {/* CODE */}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 flex items-center space-x-2"
                  >
                    <Github className="w-4 h-4" />
                    <span>Code</span>
                  </a>
                </div>

                {/* FEATURED BADGE */}
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </div>
                )}
              </div>

              {/* Card Bottom */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
