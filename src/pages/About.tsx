import { useEffect, useState } from "react";
import { ArrowRight, Download, Code, Database, Palette, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import heroVideo from "@/assets/videos/hero.mp4";

const skills = [
  { name: "Data Science", icon: Database },
  { name: "Python", icon: Code },
  { name: "Machine Learning", icon: Database },
  { name: "Web Design", icon: Palette },
  { name: "Programmer", icon: Code },
  { name: "Dashboard Design", icon: Globe },
  { name: "Data Analysis", icon: Database },
  { name: "Graphic Design", icon: Palette },
];

const stats = [
  { value: "50+", label: "Projects Completed" },
  { value: "20+", label: "Happy Clients" },
  { value: "3+", label: "Years Experience" },
];

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <Layout>
      <section className="min-h-screen section-padding pt-32 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-20 left-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />

        <div className="container mx-auto relative z-10">
          {/* Header */}
          <div className={`text-center max-w-3xl mx-auto mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="text-primary font-medium tracking-wider uppercase text-sm">About Me</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mt-4 mb-6">
              Who <span className="gradient-text">Am I?</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              A passionate Data Science Specialist & Web Designer
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Video */}
            <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
              <div className="relative max-w-lg mx-auto lg:mx-0">
                {/* Decorative shapes */}
                <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-primary/30 rounded-full animate-rotate-slow" />
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent/20 rounded-full animate-float" />
                <div className="absolute top-1/2 -right-10 w-16 h-16 border-2 border-accent/30 rounded-lg animate-float" style={{ animationDelay: "1s" }} />
                <div className="absolute -top-3 right-1/4 w-6 h-6 bg-primary rounded-full animate-pulse-glow" />
                
                {/* Background shape */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/10 rounded-[3rem] rotate-3 scale-95" />
                
                {/* Main Card */}
                <div className="relative bg-card rounded-[3rem] p-4 glass-effect overflow-hidden glow-effect">
                  <div className="relative rounded-[2.5rem] overflow-hidden">
                    <video
                      src={heroVideo}
                      className="w-full h-auto aspect-[4/5] object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                  </div>
                  
                  {/* Floating stats */}
                  <div className="absolute bottom-8 left-4 right-4 grid grid-cols-3 gap-2">
                    {stats.map((stat, index) => (
                      <div
                        key={stat.label}
                        className={`glass-effect rounded-xl p-3 text-center transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                        style={{ transitionDelay: `${index * 100 + 500}ms` }}
                      >
                        <div className="text-lg md:text-xl font-bold gradient-text">{stat.value}</div>
                        <div className="text-xs text-muted-foreground">{stat.label.split(' ')[0]}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Content */}
            <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`} style={{ transitionDelay: "200ms" }}>
              <div className="space-y-6">
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Hi, I'm <span className="text-primary font-semibold">Kanika</span> — a passionate 
                  <span className="text-primary font-semibold"> Data Science Specialist</span> and 
                  <span className="text-primary font-semibold"> Web Designer</span>.
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  I specialize in transforming complex data into meaningful insights and creating stunning 
                  digital experiences. With expertise in Python, Machine Learning, and modern web technologies, 
                  I bring a unique blend of analytical thinking and creative design to every project.
                </p>

                <p className="text-muted-foreground leading-relaxed">
                  Whether it's building data-driven dashboards or crafting beautiful websites, I'm dedicated 
                  to delivering exceptional results that exceed expectations and help businesses grow.
                </p>
              </div>

              {/* Skills Grid */}
              <div>
                <h3 className="text-xl font-bold font-heading mb-6">My Expertise</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {skills.map((skill, index) => (
                    <div
                      key={skill.name}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl glass-effect border border-border/50 hover:border-primary hover:glow-effect-subtle transition-all duration-300 cursor-default group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                      style={{ transitionDelay: `${index * 50 + 400}ms` }}
                    >
                      <skill.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="btn-primary flex items-center gap-2 group">
                  Download CV
                  <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
                </button>
                <Link
                  to="/projects"
                  className="btn-outline flex items-center gap-2"
                >
                  View Portfolio
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Quote Section */}
          <div className={`mt-24 text-center max-w-3xl mx-auto transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="glass-effect rounded-3xl p-8 md:p-12">
              <blockquote className="text-2xl md:text-3xl font-heading font-medium italic text-muted-foreground">
                "Design is not just what it looks like and feels like. Design is how it works."
              </blockquote>
              <p className="mt-4 text-primary font-medium">— Steve Jobs</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
