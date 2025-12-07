import { Code2, Rocket, Users, Heart } from 'lucide-react';

const values = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable code that stands the test of time.',
  },
  {
    icon: Rocket,
    title: 'Innovation',
    description: 'Constantly exploring new technologies and creative solutions.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Working effectively with teams to achieve exceptional results.',
  },
  {
    icon: Heart,
    title: 'User-Centric',
    description: 'Designing with empathy, putting users at the heart of every decision.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 md:order-1">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
               Learning to Build Digital Experiences That Matter
              </h3>
              <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                <p> I’m a 3rd-year B.Tech student passionate about building clean, responsive, and user-friendly web experiences.</p>
                 <p>I focus on writing maintainable code, learning modern technologies, and building real-world projects that help me grow as a developer.</p>
                <p> I love exploring new tools, solving problems, and turning ideas into working applications.</p>
                <p>I enjoy working on projects that challenge me to think creatively and improve my technical skills.</p>
                <p>I love breaking complex problems into simple, elegant solutions.</p>
                <p>Every project I build is a step toward becoming a better developer than yesterday.</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="bg-blue-50 px-6 py-3 rounded-full border border-blue-200">
                  <span className="text-blue-700 font-semibold"> web developmen</span>
                </div>
                <div className="bg-green-50 px-6 py-3 rounded-full border border-green-200">
                  <span className="text-green-700 font-semibold">4+ Projects</span>
                </div>
              </div>
            </div>

           <div className="order-1 md:order-2">
             <div className="relative">
               <div className="ded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-2xl overflow-hidden"> 
                <div className="w-full h-full flex items-center justify-center text-white text-8xl font-bold"> 
                  <img src="https://raw.githubusercontent.com/rohan8603/portfolio-assest/main/rohanra.jpg"></img>
                  </div> </div> <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl -z-10"></div> 
                  <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-indigo-400 to-blue-500 rounded-2xl -z-10">
                  </div>
                </div> 
              </div> 
            </div>


          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 text-white mb-4">
                  <value.icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
