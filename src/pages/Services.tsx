import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Services = () => {
  const mainServices = [
    {
      id: "cnc-vmc-services",
      title: "CNC & VMC Machine Services",
      description:
        "High-precision computer-controlled machining services with online ordering system for custom parts and components.",
      features: [
        "3-axis & 5-axis CNC",
        "VMC Operations",
        "Online Ordering",
        "Quick Turnaround",
      ],
      image: "/assets/cnc-machine.jpg", // ✅ Now served from public folder
      route: "/services/cnc-vmc",
    },
    {
      id: "car-services",
      title: "Car Services",
      description:
        "Comprehensive automotive services including maintenance, repairs, and custom design solutions for all vehicle types.",
      features: [
        "Car Maintenance",
        "Custom Design",
        "Repair Services",
        "Performance Upgrades",
      ],
      image: "/assets/car.jpg", // ✅
      route: "/services/car-services",
    },
    {
      id: "tours-travelling",
      title: "Tours & Travelling",
      description:
        "Complete travel solutions with taxi booking, round trips, one-way journeys, and self-driving car rentals.",
      features: [
        "Round Trip",
        "One Way",
        "Self Drive",
        "Professional Drivers",
      ],
      image: "/assets/tour-travell.jpg", // ✅
      route: "/services/tours-travelling",
    },
  ];

  const cardStyle = {
    background: `radial-gradient(circle at 20% 20%, rgba(255,140,0,0.03), rgba(0,0,0,0.95))`,
    boxShadow: "0 0 6px rgba(255,140,0,0.08)",
    border: "1px solid rgba(255,140,0,0.08)",
  };

  return (
    <div
      className="min-h-screen text-white"
      style={{
        background: `radial-gradient(circle at 20% 30%, rgba(255, 120, 0, 0.08), transparent 60%),
                     radial-gradient(circle at 80% 70%, rgba(255, 200, 0, 0.05), transparent 70%),
                     linear-gradient(135deg, #0a0a0a 0%, #000 100%)`,
      }}
    >
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16">
        <div className="container-max text-center max-w-4xl mx-auto">
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our <span className="text-gradient-primary">Services</span>
          </motion.h1>
          <motion.p
            className="text-xl text-gray-300 leading-relaxed"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Comprehensive engineering and fabrication solutions tailored to meet
            your industrial needs with precision and excellence.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding py-4">
        <div className="container-max">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card
                  className="rounded-2xl overflow-hidden group transition-all duration-500 hover:shadow-lg h-full flex flex-col"
                  style={cardStyle}
                >
                  {/* Banner image */}
                  <div className="relative h-56 lg:h-64 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  <CardContent className="p-6 flex flex-col flex-1">
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-yellow-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-300 mb-6 leading-relaxed flex-1">
                      {service.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="font-semibold mb-3 text-yellow-400">
                        Key Features:
                      </h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-center text-sm text-gray-400"
                          >
                            <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mr-3"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex gap-4 mt-auto">
                      <Button
                        asChild
                        className="btn-primary flex-1 text-black font-semibold"
                      >
                        <Link to={service.route}>
                          View Services <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                      <Button
                        className="bg-orange-500 text-white px-6 font-semibold rounded-md border-0"
                        style={{ boxShadow: "none" }}
                      >
                        Get Quote
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-max text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Need a Custom Solution?
          </motion.h2>
          <motion.p
            className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Our engineering team can develop tailored solutions to meet your
            specific requirements. Contact us to discuss your project needs.
          </motion.p>
<motion.div
  className="flex flex-col sm:flex-row gap-4 justify-center"
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8, delay: 0.3 }}
  viewport={{ once: true }}
>
  {/* Start Your Project button (black text) */}
  <Button asChild className="btn-primary text-black font-semibold">
    <Link to="/contact">Start Your Project</Link>
  </Button>

  {/* Schedule Consultation (orange, no hover) */}
  <a href="tel:+911234567890">
  <Button
    className="bg-orange-500 text-white px-8 font-semibold rounded-md border-0"
    style={{ boxShadow: "none" }}
  >
    Schedule Consultation
  </Button>
</a>

</motion.div>


        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
