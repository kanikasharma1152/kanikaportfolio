import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Play } from "lucide-react";
import heroVideo from "@/assets/videos/hero.mp4";
import project2Video from "@/assets/videos/project2.mp4";
import project3Video from "@/assets/videos/project3.mp4";
import VideoModal from "@/components/VideoModal";
import Layout from "@/components/layout/Layout";

const projects = [
  {
    id: 1,
    title: "Mobile App Design",
    category: "Web Design",
    video: project2Video,
  },
  {
    id: 2,
    title: "Website Development",
    category: "Web Designer",
    video: project3Video,
  },
];

const Index = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(projects[0]);
  const projectsRef = useRef<HTMLElement>(null);
  const [projectsVisible, setProjectsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setProjectsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (projectsRef.current) {
      observer.observe(projectsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const openVideoModal = (project: typeof projects[0]) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Content */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              {/* Badge */}
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-8 transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
                }`}
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Data Science Specialist & Web Designer</span>
              </div>

              {/* Main Heading */}
              <h1
                className={`text-4xl md:text-5xl lg:text-6xl font-bold font-heading leading-tight mb-6 transition-all duration-700 delay-200 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                Hi, I'm <span className="gradient-text">Kanika</span>
                <br />
                <span className="text-3xl md:text-4xl lg:text-5xl text-muted-foreground">
                  Web Designer & Programmer
                </span>
              </h1>

              {/* Description */}
              <p
                className={`text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 transition-all duration-700 delay-300 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                I transform data into insights and ideas into stunning digital experiences. 
                Specializing in Python, Machine Learning, and modern web design to bring your vision to life.
              </p>

              {/* CTAs */}
              <div
                className={`flex flex-wrap items-center justify-center lg:justify-start gap-4 transition-all duration-700 delay-400 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <Link to="/projects" className="btn-primary flex items-center gap-2 group">
                  View My Work
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/contact" className="btn-outline">
                  Get In Touch
                </Link>
              </div>

              {/* Stats */}
              <div
                className={`flex flex-wrap justify-center lg:justify-start gap-8 mt-12 transition-all duration-700 delay-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">50+</div>
                  <div className="text-sm text-muted-foreground">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">20+</div>
                  <div className="text-sm text-muted-foreground">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">3+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
              </div>
            </div>

            {/* Right - Video */}
            <div className={`order-1 lg:order-2 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}>
              <div className="relative max-w-md mx-auto">
                {/* Decorative elements */}
                <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-primary/40 rounded-full animate-rotate-slow" />
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-primary/20 rounded-full animate-float" />
                <div className="absolute top-1/2 -left-8 w-4 h-4 bg-primary rounded-full animate-pulse-glow" />
                <div className="absolute top-1/4 -right-6 w-3 h-3 bg-accent rounded-full animate-pulse-glow" style={{ animationDelay: "1s" }} />
                
                {/* Glow effect behind video */}
                <div className="absolute inset-4 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/30 rounded-[2rem] blur-2xl animate-pulse-glow" />
                
                {/* Video Container */}
                <div className="relative glass-effect rounded-[2rem] p-3 overflow-hidden">
                  <div className="relative rounded-[1.5rem] overflow-hidden">
                    <video
                      src={heroVideo}
                      className="w-full h-auto aspect-square object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
                  </div>
                  
                  {/* Floating badge */}
                  <div className="absolute bottom-6 left-6 right-6 glass-effect rounded-xl px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-sm font-medium">Available for Projects</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/3 left-10 w-3 h-3 rounded-full bg-primary animate-pulse-glow" />
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 rounded-full bg-primary/60 animate-pulse-glow" style={{ animationDelay: "0.5s" }} />
      </section>

      {/* Featured Projects Section */}
      <section ref={projectsRef} className="section-padding relative overflow-hidden">
        {/* Background */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />

        <div className="container mx-auto relative z-10">
          {/* Header */}
          <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${projectsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <span className="text-primary font-medium tracking-wider uppercase text-sm">Featured Work</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mt-4 mb-6">
              My Latest <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-muted-foreground">
              Click on play button to watch full video with sound
            </p>
          </div>

          {/* Projects Grid */}
          <div className={`grid md:grid-cols-2 gap-8 transition-all duration-700 delay-200 ${projectsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="relative group rounded-3xl overflow-hidden glass-effect card-hover cursor-pointer"
                onClick={() => openVideoModal(project)}
              >
                <div className="relative h-[400px] md:h-[500px]">
                  <video
                    src={project.video}
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                  
                  {/* Play Button */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-100 scale-75">
                    <div className="w-20 h-20 rounded-full glass-effect flex items-center justify-center glow-effect">
                      <Play className="w-8 h-8 text-primary ml-1" />
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block px-4 py-1 rounded-full glass-effect text-sm text-primary mb-3">
                      {project.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold">{project.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Link */}
          <div className={`text-center mt-12 transition-all duration-700 delay-400 ${projectsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <Link to="/projects" className="btn-outline inline-flex items-center gap-2 group">
              View All Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Video Modal */}
        <VideoModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          videoSrc={selectedProject.video}
          title={selectedProject.title}
        />
      </section>
    </Layout>
  );
};

export default Index;
