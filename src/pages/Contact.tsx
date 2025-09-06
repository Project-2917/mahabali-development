import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent Successfully!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: ""
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Workshop",
      details: ["B840/3 atmiya industri", "near wago company", "India, Vadodara - 391243"],
      action: "Get Directions",
      link: "https://maps.app.goo.gl/yY1TyC1n6RHQFUWg6"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+91 90231 27149", "+91 70967 61097", "Mon-Sat: 7:00 AM - 5:00 PM"],
      action: "Call Now",
      link: "tel:+919023127149"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["mahabaly2001@gmail.com", "projects@mahabalidevelopment.com", "Quick response within 2 hours"],
      action: "Send Email",
      link: "mailto:info@mahabalidevelopment.com"
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Mon-Sat: 7:00 AM - 5:00 PM", "Sat: 7:00 AM - 5:00 PM", "Sun: Closed"],
      action: "Schedule Visit",
      link: "tel:+919023127149"
    }
  ];

  const cardStyle = {
    background: `radial-gradient(circle at 20% 20%, rgba(255,140,0,0.03), rgba(0,0,0,0.95))`,
    boxShadow: "0 0 6px rgba(255,140,0,0.08)",
    border: "1px solid rgba(255,140,0,0.08)",
  };

  const buttonStyle = "bg-yellow-500 font-semibold text-black w-full hover:bg-orange-500";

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
      <section className="relative pt-20 pb-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="container-max px-4 text-center max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-gradient-primary">Touch</span>
          </h1>
          <p className="text-lg text-gray-300">
            Contact our engineering experts today for a free consultation and custom quote.
          </p>
        </motion.div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          >
            {contactInfo.map((info, index) => (
              <motion.div key={index} variants={fadeUp}>
                <Card
                  className="p-5 text-center rounded-2xl group hover:scale-105 transition-all"
                  style={cardStyle}
                >
                  <info.icon className="w-10 h-10 text-orange-400 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-2">{info.title}</h3>
                  <div className="space-y-1 mb-3">
                    {info.details.map((d, i) => (
                      <p key={i} className="text-sm text-gray-400">{d}</p>
                    ))}
                  </div>
                  <a href={info.link} target="_blank" rel="noopener noreferrer">
                    <Button className={buttonStyle}>{info.action}</Button>
                  </a>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Contact Form */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.3 }}>
              <Card className="p-6 md:p-8 rounded-2xl" style={cardStyle}>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-2">Send Us a Message</h2>
                  <p className="text-gray-400 text-sm">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        className="text-white bg-black/40"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        className="text-white bg-black/40"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        className="text-white bg-black/40"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="service">Service Interested In</Label>
                      <Select value={formData.service} onValueChange={(val) => setFormData({ ...formData, service: val })}>
                        <SelectTrigger className="bg-yellow-500 text-white bg-black/40">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent className="bg-yellow-500 text-black">
                          <SelectItem value="cnc-machining">CNC Machining</SelectItem>
                          <SelectItem value="vmc-machining">VMC Machining</SelectItem>
                          <SelectItem value="fabrication">Metal Fabrication</SelectItem>
                          <SelectItem value="maintenance">Equipment Maintenance</SelectItem>
                          <SelectItem value="custom-development">Custom Development</SelectItem>
                          <SelectItem value="consultation">Consultation</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project..."
                      className="min-h-[100px] text-white bg-black/40"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>

                  <Button type="submit" className={buttonStyle}>
                    <Send className="w-4 h-4 mr-2" /> Send Message
                  </Button>
                </form>
              </Card>
            </motion.div>

            {/* Right Side Cards */}
            <motion.div
              className="space-y-6"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
            >
              {[ 
               {
    title: "Find Our Workshop",
    content: (
      <div>
        {/* Google Map Embed */}
        <div className="rounded-lg overflow-hidden mb-3">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7024.721835196847!2d73.1878792!3d22.1566046!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc3e24b191153%3A0xe2076905630a5d35!2sAATMIYA%20INDUSTRIAL%20PARK-9!5e1!3m2!1sen!2sin!4v1756810729921!5m2!1sen!2sin" 
            width="100%" 
            height="300" 
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Open in Google Maps Button */}
        <a
          href="https://maps.app.goo.gl/yY1TyC1n6RHQFUWg6"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button className={buttonStyle}>Open in Google Maps</Button>
        </a>
      </div>
    ),
  },
                {
  title: "Quick Contact",
  content: (
    <div className="space-y-4"> {/* Space between each box */}
      <div className="p-3 rounded-lg bg--100 dark:bg-gray-800 shadow-md">
        <a href="tel:+919023127149">
          <Button className={buttonStyle + " justify-start w-full"}>
            <Phone className="w-4 h-4 mr-2" /> Call: +91 90231 27149
          </Button>
        </a>
      </div>

      <div className="p-3 rounded-lg bg--100 dark:bg-gray-800 shadow-md">
        <a
          href="https://wa.me/919023127149"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button className={buttonStyle + " justify-start w-full"}>
            <MessageSquare className="w-4 h-4 mr-2" /> WhatsApp: +91 70967 61097
          </Button>
        </a>
      </div>

      <div className="p-3 rounded-lg bg--100 dark:bg-gray-800 shadow-md">
        <a href="mailto:mahabaly2001@gmail.com">
          <Button className={buttonStyle + " justify-start w-full"}>
            <Mail className="w-4 h-4 mr-2" /> mahabaly2001@gmail.com
          </Button>
        </a>
      </div>
    </div>
  ),
}
,
                {
                  title: "Need Assistance?",
                  content: (
                    <>
                      <p className="text-sm text-gray-400 mb-4">
                        For urgent inquiries or emergency services, call our direct line.
                      </p>
                      <a href="tel:+919023127149">
                        <Button className={buttonStyle}>
                          <Phone className="w-4 h-4 mr-2" /> Emergency: +91 90231 27149
                        </Button>
                      </a>
                    </>
                  )
                }
              ].map((card, i) => (
                <motion.div key={i} variants={fadeUp}>
                  <Card className="p-4 md:p-8 rounded-2xl" style={cardStyle}>
                    <h3 className="text-lg font-bold mb-3">{card.title}</h3>
                    {card.content}
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
