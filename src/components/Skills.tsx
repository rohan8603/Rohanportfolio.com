const skillCategories = [
  {
    title: 'Frontend Development',
    skills: [
      { name: 'React / Next.js', level: 65},
      { name: 'javascript',level:60},
      { name: 'Tailwind CSS', level:65},
      { name: 'HTML5 / CSS3', level: 75 },
    ],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Backend Development',
    skills: [
      { name: 'Node.js / Express', level: 60},
      { name: 'python',level:50},
      { name: 'MongoDB', level: 55},
      { name: ' APIs', level: 60},
    ],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Tools & Technologies',
    skills: [
      { name: 'Git / GitHub', level:75},
      { name: 'Docker', level: 60},
      { name: 'AWS / Cloud Services', level: 55},
    ],
    color: 'from-indigo-500 to-blue-500',
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
           A growing toolkit built through consistent learning and real project practice.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {category.title}
                </h3>
                <div className={`w-16 h-1 bg-gradient-to-r ${category.color} rounded-full`}></div>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 font-medium">{skill.name}</span>
                      <span className="text-gray-500 text-sm font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 md:p-12 text-white text-center shadow-2xl">
            <h3 className="text-3xl font-bold mb-4">Always Learning</h3>
            <p className="text-blue-100 text-lg leading-relaxed mb-6">
              Technology evolves rapidly, and so do I. Currently exploring WebAssembly,
              Three.js, and advanced React patterns to stay at the cutting edge of web
              development.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold border border-white/30">
                WebAssembly
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold border border-white/30">
                Three.js
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold border border-white/30">
                GraphQL
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold border border-white/30">
                Rust
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold border border-white/30">
                Web3
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
