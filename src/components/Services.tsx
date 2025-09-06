import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Clock, Award, Zap, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Services = () => {
  const services = [
    {
      title: "CNC Machining",
      description: "High-precision CNC machining for complex components with tight tolerances.",
      image: "/assets/cnc-machining.jpg", // ✅ PUBLIC PATH
      features: [
        { icon: <Star className="w-5 h-5" />, text: "±0.001 precision" },
        { icon: <Clock className="w-5 h-5" />, text: "24/7 operation" },
        { icon: <Zap className="w-5 h-5" />, text: "Multi-axis capability" }
      ],
      benefits: [
        { icon: <CheckCircle className="w-5 h-5" />, text: "Zero-defect manufacturing" },
        { icon: <Clock className="w-5 h-5" />, text: "Faster production cycles" },
        { icon: <Award className="w-5 h-5" />, text: "Industry-leading precision" },
        { icon: <Zap className="w-5 h-5" />, text: "Cost-effective solutions" }
      ]
    },
    {
      title: "VMC Machining",
      description: "Vertical machining center operations for efficient production of parts and components.",
      image: "/assets/vmc-machining.jpg", // ✅ PUBLIC PATH
      features: [
        { icon: <Star className="w-5 h-5" />, text: "3-5 axis machining" },
        { icon: <Clock className="w-5 h-5" />, text: "Large part capacity" },
        { icon: <Zap className="w-5 h-5" />, text: "Fast turnaround" }
      ],
      benefits: [
        { icon: <CheckCircle className="w-5 h-5" />, text: "Handles complex geometry" },
        { icon: <Clock className="w-5 h-5" />, text: "Reduced setup time" },
        { icon: <Award className="w-5 h-5" />, text: "Superior surface finish" },
        { icon: <Zap className="w-5 h-5" />, text: "High-volume production" }
      ]
    },
    {
      title: "Quality Assurance",
      description: "Rigorous quality control and testing procedures to meet the highest standards.",
      image: "/assets/quality-assurence.jpg", // ✅ PUBLIC PATH
      features: [
        { icon: <Star className="w-5 h-5" />, text: "ISO certified" },
        { icon: <Clock className="w-5 h-5" />, text: "CMM inspection" },
        { icon: <Zap className="w-5 h-5" />, text: "Material testing" }
      ],
      benefits: [
        { icon: <CheckCircle className="w-5 h-5" />, text: "100% quality guarantee" },
        { icon: <Clock className="w-5 h-5" />, text: "Real-time monitoring" },
        { icon: <Award className="w-5 h-5" />, text: "International standards" },
        { icon: <Zap className="w-5 h-5" />, text: "Continuous improvement" }
      ]
    }
  ];

  const slideIn = (direction) => ({
    hidden: { opacity: 0, x: direction === "left" ? -80 : 80 },
    show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
  });

  // Minimal darkish glow card style
  const cardStyle = {
    background: `radial-gradient(circle at 20% 20%, rgba(255,140,0,0.03), rgba(0,0,0,0.95))`,
    boxShadow: "0 0 4px rgba(255,140,0,0.05)",
    border: "1px solid rgba(255,140,0,0.05)",
  };

  return (
    <section
      id="services"
      className="py-12 text-white"
      style={{
        background: `radial-gradient(circle at 20% 30%, rgba(255, 120, 0, 0.08), transparent 60%),
                     radial-gradient(circle at 80% 70%, rgba(255, 200, 0, 0.05), transparent 70%),
                     linear-gradient(135deg, #0a0a0a 0%, #000 100%)`,
      }}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient-primary">Engineering</span> Services
          </h2>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Comprehensive engineering and fabrication solutions tailored to your industrial needs with 
            <span className="font-semibold text-primary"> precision</span>, 
            <span className="font-semibold text-accent"> quality</span>, and 
            <span className="font-semibold text-primary"> reliability</span>.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={slideIn(index % 2 === 0 ? "left" : "right")}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <Card className="shadow-md hover:shadow-lg transition-all duration-500 rounded-2xl overflow-hidden" style={cardStyle}>
                <CardHeader className="relative pb-6">
                  {service.image && (
                    <div className="w-full h-full rounded-xl overflow-hidden mb-6 ring-1 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300 mx-auto">
                      <img 
                        src={service.image} 
                        alt={`${service.title} icon`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardTitle className="text-2xl font-bold text-center mb-3 text-primary">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base text-center leading-relaxed text-white/80">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-6 px-6 pb-8">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Key Features</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-sm text-white/80">
                          <span className="text-primary">{feature.icon}</span>
                          {feature.text}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-accent mb-2">Benefits</h4>
                    <ul className="space-y-2">
                      {service.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-sm text-white/80">
                          <span className="text-accent">{benefit.icon}</span>
                          {benefit.text}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4">
                    <Link to="/about">
                      <Button
                        variant="outline"
                        className="w-full font-semibold py-3 rounded-xl border-primary/40 bg-primary/90 hover:bg-primary text-black hover:shadow-md transition-all duration-300"
                      >
                        Learn More About Us
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/services">
            <Button className="bg-primary hover:bg-primary/90 text-black text-lg px-10 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              View All Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
