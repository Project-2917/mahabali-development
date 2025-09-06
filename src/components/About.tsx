import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Hammer, Cpu, Car, Truck, Wrench } from "lucide-react";
import { motion } from "framer-motion";

const About = () => {
  const whyChooseUs = [
    { title: "Accelerated Product Development", description: "We help businesses reduce time-to-market with efficient processes and reliable execution." },
    { title: "Engineering & Fabrication Expertise", description: "Specialized in CNC/VMC machining, structural fabrication, and precision manufacturing for diverse industries." },
    { title: "Cutting-Edge Technology", description: "Leveraging modern equipment and digital tools to deliver flawless results every time." },
    { title: "Unmatched Service", description: "Professional project management, transparent communication, and a customer-first approach." },
    { title: "Guaranteed Quality", description: "Every project is backed by our commitment to durability, accuracy, and performance." },
    { title: "Full Lifecycle Support", description: "From design consultation to fabrication, installation, and after-sales service, we ensure smooth execution at every stage." },
  ];

  const specializations = [
    { icon: <Cpu className="w-6 h-6" />, title: "Precision Machining (CNC/VMC)" },
    { icon: <Hammer className="w-6 h-6" />, title: "Industrial & Structural Fabrication" },
    { icon: <Wrench className="w-6 h-6" />, title: "Custom Engineering Projects" },
    { icon: <Car className="w-6 h-6" />, title: "Automotive & Transportation Solutions" },
    { icon: <Truck className="w-6 h-6" />, title: "Tour & Travel Vehicle Fabrication" },
    { icon: <CheckCircle className="w-6 h-6" />, title: "Specialized Materials Handling & Processing" },
  ];

  const fadeInLeft = {
    hidden: { opacity: 0, x: -80 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 80 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  // Minimal darkish glow for all cards
  const cardStyle = {
    background: `radial-gradient(circle at 20% 20%, rgba(255,140,0,0.03), rgba(0,0,0,0.95))`,
    boxShadow: "0 0 4px rgba(255,140,0,0.05)",
    border: "1px solid rgba(255,140,0,0.05)",
  };

  return (
    <section
      id="about"
      className="py-8 relative overflow-hidden"
      style={{
        background: `radial-gradient(circle at 20% 30%, rgba(255, 120, 0, 0.08), transparent 60%),
                     radial-gradient(circle at 80% 70%, rgba(255, 200, 0, 0.05), transparent 70%),
                     linear-gradient(135deg, #0a0a0a 0%, #000 100%)`,
      }}
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-white">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Save Your Heart & Rest Assured –{" "}
            <span className="text-gradient-primary">A One-Stop Engineering & Fabrication Partner</span>
          </h2>
          <p className="text-lg text-white/90 max-w-4xl mx-auto leading-relaxed">
            Mahabali Development is your trusted one-stop provider for end-to-end engineering,
            fabrication, and industrial solutions, transforming ideas and designs into reality with
            speed, precision, and reliability.
          </p>
        </div>

{/* Stats Section */}
<div className="mb-20">
  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
    {[
      { value: "10+", label: "Years in Business" },
      { value: "50+", label: "Team Members" },
      { value: "200+", label: "Projects Completed" },
      { value: "95%", label: "Employee Satisfaction" },
    ].map((stat, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.2 }}
        whileHover={{ scale: 1.05 }}
      >
        <Card
          className="rounded-2xl p-6 text-center overflow-hidden transition-all duration-500"
          style={{
            background: `radial-gradient(circle at 20% 20%, rgba(255,140,0,0.03), rgba(0,0,0,0.95))`,
            boxShadow: "0 0 6px rgba(255,140,0,0.08)",
            border: "1px solid rgba(255,140,0,0.08)",
          }}
        >
          <div className="text-3xl font-bold text-orange-400 mb-2">{stat.value}</div>
          <p className="text-sm text-gray-400">{stat.label}</p>
        </Card>
      </motion.div>
    ))}
  </div>
</div>


        {/* Why Choose Us */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold mb-10 text-center">Why Choose Mahabali Development?</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                variants={index % 2 === 0 ? fadeInLeft : fadeInRight}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="h-full"
              >
                <Card className="shadow-md hover:shadow-lg transition-all duration-500 rounded-2xl text-white h-full flex flex-col" style={cardStyle}>
                  <CardContent className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xl font-semibold text-primary">{item.title}</h4>
                      <p className="text-white/80 leading-relaxed mt-3">{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Specializations */}
        <div className="mt-12">
          <h3 className="text-3xl font-bold mb-10 text-center">Our Specialization</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
            {specializations.map((spec, index) => (
              <motion.div
                key={index}
                variants={index % 2 === 0 ? fadeInRight : fadeInLeft}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="h-full"
              >
                <Card className="shadow-md hover:shadow-lg transition-all duration-500 text-white text-center h-full flex flex-col rounded-2xl" style={cardStyle}>
                  <CardContent className="p-8 space-y-4 flex-1 flex flex-col justify-center">
                    <div className="flex justify-center text-primary">{spec.icon}</div>
                    <h4 className="text-lg font-semibold">{spec.title}</h4>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Closing Statement */}
        <motion.div
          className="mt-6 text-center max-w-3xl mx-auto"
          variants={fadeInLeft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <p className="text-xl font-medium leading-relaxed">
            Mahabali Development is more than just a service provider – we are your{" "}
            <span className="text-gradient-primary font-semibold">engineering growth partner</span>,
            delivering solutions that combine innovation, quality, and reliability.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
