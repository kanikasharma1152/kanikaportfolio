import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import Layout from "@/components/layout/Layout";
import VideoModal from "@/components/VideoModal";

import project4Video from "@/assets/videos/project4.mp4";
import project5Video from "@/assets/videos/project5.mp4";
import project6Video from "@/assets/videos/project6.mp4";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Designer",
    description: "A modern e-commerce website with intuitive shopping experience, smooth animations, and responsive design for all devices.",
    video: project4Video,
    tags: ["Web Design", "E-Commerce", "Responsive"],
  },
  {
    id: 2,
    title: "Portfolio Website",
    category: "Programmer",
    description: "Creative portfolio design showcasing modern programming principles with beautiful visual elements and clean code architecture.",
    video: project5Video,
    tags: ["Programming", "Portfolio", "Modern"],
  },
  {
    id: 3,
    title: "Business Dashboard",
    category: "Data Science",
    description: "Data-driven dashboard design with intuitive interface and comprehensive analytics visualization for business insights.",
    video: project6Video,
    tags: ["Dashboard", "Data Viz", "Analytics"],
  },
];

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const openVideoModal = () => {
    setIsModalOpen(true);
  };

  return (
    <Layout>
      <section className="min-h-screen section-padding pt-32 relative overflow-hidden">
        {/* Background */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

        <div className="container mx-auto relative z-10">
          {/* Header */}
          <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="text-primary font-medium tracking-wider uppercase text-sm">My Work</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mt-4 mb-6">
              Featured <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Click the play button to watch full video with sound
            </p>
          </div>

          {/* Project Slider */}
          <div className={`relative transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            {/* Main Slider */}
            <div className="relative h-[60vh] md:h-[70vh] rounded-3xl overflow-hidden glass-effect glow-effect">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className={`absolute inset-0 transition-all duration-700 ${
                    index === activeIndex 
                      ? "opacity-100 scale-100 z-10" 
                      : "opacity-0 scale-105 z-0"
                  }`}
                >
                  <video
                    src={project.video}
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent" />
                </div>
              ))}

              {/* Project Info */}
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-20">
                <div className="max-w-2xl">
                  <span className="inline-block px-4 py-1.5 rounded-full glass-effect text-sm text-primary mb-4">
                    {projects[activeIndex].category}
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">
                    {projects[activeIndex].title}
                  </h2>
                  <p className="text-muted-foreground mb-6 text-lg">
                    {projects[activeIndex].description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {projects[activeIndex].tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs glass-effect border border-border/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Play Button - Opens Modal */}
              <button
                onClick={openVideoModal}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
              >
                <div className="w-24 h-24 rounded-full glass-effect flex items-center justify-center glow-effect group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                  <Play className="w-10 h-10 text-primary group-hover:text-primary-foreground ml-1 transition-colors" />
                </div>
                <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-sm text-muted-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  Watch with sound
                </span>
              </button>

              {/* Navigation Arrows */}
              <button
                onClick={handlePrev}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full glass-effect flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 z-20"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full glass-effect flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 z-20"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex justify-center gap-4 mt-8">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  onClick={() => setActiveIndex(index)}
                  className={`relative w-28 h-20 md:w-40 md:h-24 rounded-xl overflow-hidden transition-all duration-300 ${
                    index === activeIndex
                      ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-105 glow-effect-subtle"
                      : "opacity-50 hover:opacity-80"
                  }`}
                >
                  <video
                    src={project.video}
                    className="w-full h-full object-cover"
                    muted
                  />
                  <div className={`absolute inset-0 ${index === activeIndex ? 'bg-primary/10' : 'bg-background/30'}`} />
                </button>
              ))}
            </div>

            {/* Dots Navigation */}
            <div className="flex justify-center gap-3 mt-6">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`transition-all duration-300 ${
                    index === activeIndex
                      ? "w-10 h-3 rounded-full gradient-bg glow-effect-subtle"
                      : "w-3 h-3 rounded-full bg-muted hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Project Counter */}
          <div className={`text-center mt-12 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <span className="text-6xl md:text-7xl font-bold gradient-text">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="text-2xl text-muted-foreground mx-3">/</span>
            <span className="text-2xl text-muted-foreground">
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Video Modal */}
        <VideoModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          videoSrc={projects[activeIndex].video}
          title={projects[activeIndex].title}
        />
      </section>
    </Layout>
  );
};

export default Projects;
