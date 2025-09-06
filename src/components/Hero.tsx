import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    type: "video",
    src: "/assets/syncromill d.mp4",
    title: "Precision Engineering",
    subtitle: "High-accuracy machining & fabrication solutions",
  },
  {
    type: "image",
    src: "/assets/Quality.jpg",
    title: "Quality Assurance",
    subtitle: "Strict inspections & accuracy at every step",
  },
  {
    type: "image",
    src: "/assets/cnc4.jpg",
    title: "Advanced CNC Machining",
    subtitle: "State-of-the-art CNC technology for perfect results",
  },
  {
    type: "image",
    src: "/assets/cnc.png",
    title: "VMC Operations",
    subtitle: "Efficient & reliable vertical machining services",
  },
  {
    type: "image",
    src: "/assets/cnc3.jpg",
    title: "Custom Fabrication",
    subtitle: "Tailored solutions to meet your project needs",
  },
  {
    type: "image",
    src: "/assets/car.jpg",
    title: "Industrial Maintenance",
    subtitle: "Ensuring smooth & continuous operations",
  },
];

const rotatingWords = ["Fabrication", "Innovation", "Excellence", "Growth"];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(true);
  const [wordIndex, setWordIndex] = useState(0);
  const [wordFade, setWordFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 7000);
    return () => clearInterval(timer);
  }, [current]);

  useEffect(() => {
    const wordTimer = setInterval(() => {
      setWordFade(false);
      setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % rotatingWords.length);
        setWordFade(true);
      }, 400);
    }, 3000);
    return () => clearInterval(wordTimer);
  }, []);

  const prevSlide = () => {
    setFade(false);
    setTimeout(() => {
      setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setFade(true);
    }, 400);
  };

  const nextSlide = () => {
    setFade(false);
    setTimeout(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      setFade(true);
    }, 400);
  };

  const currentSlide = slides[current];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Media */}
      <div className="absolute inset-0">
        {currentSlide.type === "video" ? (
          <video
            src={fade ? currentSlide.src : undefined} // lazy load only active video
            autoPlay={fade}
            muted
            loop
            preload="none"
            className={`w-full h-full object-cover transition-opacity duration-700 ${
              fade ? "opacity-100" : "opacity-0"
            } animate-zoom-in`}
          />
        ) : (
          <img
            src={currentSlide.src}
            alt={currentSlide.title}
            loading="lazy"
            className={`w-full h-full object-cover transition-opacity duration-700 ${
              fade ? "opacity-100" : "opacity-0"
            } animate-zoom-in`}
          />
        )}

        {/* Overlays */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>
          <div className="absolute inset-0 bg-black/40 [mask-image:radial-gradient(circle,white,transparent)]"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container-max section-padding text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            <span className="text-orange-500 font-semibold">
              Mahabali Development
            </span>
          </h1>

          <h2 className="text-3xl md:text-5xl font-semibold mb-6 animate-fade-in-up">
            {currentSlide.title} &{" "}
            <span
              className={`text-accent inline-block transition-opacity duration-500 ${
                wordFade ? "opacity-100" : "opacity-0"
              }`}
            >
              {rotatingWords[wordIndex]}
            </span>
          </h2>

          <p className="text-xl md:text-2xl mb-8 text-white/90 animate-fade-in-up">
            {currentSlide.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up">
            <Link to="/services">
              <Button className="btn-hero group text-black font-semibold">
                Explore our services
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>

            <Link to="/contact">
              <Button
                variant="outline"
                className="bg-white/10 text-white border-white/30 hover:bg-white/20 px-8 py-4"
              >
                Get Free Quote
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full z-20"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full z-20"
      >
        <ChevronRight size={28} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
              index === current ? "bg-accent scale-125" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
