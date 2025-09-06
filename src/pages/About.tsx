import { Calendar, Users, Award, Target, Eye, Heart } from "lucide-react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const timelineEvents = [
    { year: "2023", event: "Founded Mahabali Development", description: "Started with a vision to provide quality engineering solutions" },
    { year: "2023", event: "First Major Contract", description: "Secured our first large-scale industrial fabrication project" },
    { year: "2024", event: "Facility Expansion", description: "Expanded workshop with advanced CNC and VMC machines" },
    { year: "2024", event: "100+ Projects Milestone", description: "Successfully completed over 100 engineering projects" },
    { year: "2025", event: "ISO Certification", description: "Achieved ISO 9001:2015 quality management certification" },
    { year: "2025", event: "Digital Transformation", description: "Launched our modern digital platform and enhanced services" }
  ];

  const team = [
    { name: "Ankur Parmar", role: "Founder & CEO", experience: "15+ Years" },
    { name: "Krisha Parmar", role: "Co - Founder", experience: "12+ Years" },
    
  ];

  const values = [
    { icon: Target, title: "Precision", description: "Every project delivered with meticulous attention to detail and accuracy" },
    { icon: Heart, title: "Integrity", description: "Building trust through honest communication and reliable service" },
    { icon: Users, title: "Collaboration", description: "Working closely with clients to achieve their vision and goals" },
    { icon: Award, title: "Excellence", description: "Striving for the highest standards in every aspect of our work" }
  ];

  // Animation Variants
  const fadeLeft = {
    hidden: { opacity: 0, x: -100 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8 } }
  };
  const fadeRight = {
    hidden: { opacity: 0, x: 100 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8 } }
  };

  // Card style (match glowing cards in "Why Choose Us")
const cardStyle = {
  background: `radial-gradient(circle at 20% 20%, rgba(255,140,0,0.03), rgba(0,0,0,0.95))`,
  boxShadow: "0 0 4px rgba(255,140,0,0.05)",
  border: "1px solid rgba(255,140,0,0.05)",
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
      <section className="relative h-screen flex items-center justify-center group overflow-hidden">
  <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
    <img src="/assets/cnc2.jpg" alt="CNC" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
    <img src="/assets/cnc.png" alt="VMC" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
    <img src="/assets/tour-travell.jpg" alt="Tour & Travel" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
    <img src="/assets/car.jpg" alt="Car" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
  </div>


        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center max-w-4xl mx-auto text-white px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            About <span className="text-gradient-primary">Mahabali Development</span>
          </h1>
          <p className="text-xl leading-relaxed">
            With over a decade of engineering excellence, we've been at the forefront of 
            industrial innovation, delivering precision-crafted solutions that power modern industry.
          </p>
        </div>
      </section>

      
      {/* Mission, Vision, Values */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[ 
              { icon: Eye, title: "Our Vision", text: "To be the most trusted partner in engineering and fabrication, setting new standards for quality and innovation." },
              { icon: Target, title: "Our Mission", text: "Delivering exceptional engineering services through cutting-edge technology and skilled craftsmanship." },
              { icon: Heart, title: "Our Promise", text: "Every project is a testament to excellence, precision, and the trust of our clients." }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                variants={i % 2 === 0 ? fadeLeft : fadeRight} 
                initial="hidden" 
                whileInView="show" 
                viewport={{ once: true, amount: 0.3 }}
                className="h-full"
              >
                <Card className="shadow-md hover:shadow-lg transition-all duration-500 rounded-2xl text-white h-full flex flex-col" style={cardStyle}>
                  <CardContent className="p-6 space-y-3 flex-1 flex flex-col justify-between text-center">
                    <item.icon className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold">{item.title}</h3>
                    <p className="text-gray-300">{item.text}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Values */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground text-lg">The principles that guide everything we do</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20 auto-rows-fr">
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={index % 2 === 0 ? fadeLeft : fadeRight}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="h-full"
              >
                <Card className="shadow-md hover:shadow-lg transition-all duration-500 rounded-2xl text-white h-full flex flex-col" style={cardStyle}>
                  <CardContent className="p-6 space-y-3 flex-1 flex flex-col justify-between text-center">
                    <value.icon className="w-10 h-10 text-yellow-400 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold">{value.title}</h4>
                    <p className="text-sm text-gray-400">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding py-0">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-muted-foreground text-lg">A decade of growth, innovation, and success</p>
          </div>
          
          <div className="relative">
            <div className="absolute md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-yellow-400"></div>
            
            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                variants={index % 2 === 0 ? fadeLeft : fadeRight}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <Card className="shadow-md hover:shadow-lg transition-all duration-500 rounded-2xl text-white" style={cardStyle}>
                    <CardContent className="p-6">
                      <div className="flex items-center mb-2">
                        <Calendar className="w-5 h-5 text-yellow-400 mr-2" />
                        <span className="text-sm font-semibold text-yellow-400">{event.year}</span>
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-yellow-400">{event.event}</h3>
                      <p className="text-gray-300">{event.description}</p>
                    </CardContent>
                  </Card>
                </div>
                
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding py-9">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground text-lg">The experts behind our success</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 auto-rows-fr">
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={index % 2 === 0 ? fadeLeft : fadeRight}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="h-full"
              >
                <Card className="shadow-md hover:shadow-lg transition-all duration-500 rounded-2xl text-white h-full flex flex-col" style={cardStyle}>
                  <CardContent className="p-6 text-center flex flex-col items-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full mb-4 flex items-center justify-center text-white text-2xl font-bold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                    <p className="text-yellow-400 font-medium mb-2">{member.role}</p>
                    <p className="text-sm text-gray-400">{member.experience}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
