import { useState } from "react";
import { ArrowRight, Cpu, Settings, Upload, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import emailjs from "emailjs-com"; // 🔥 EmailJS
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Autoplay } from "swiper/modules";


// 🔥 Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation as SwiperNav, Pagination, } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const CncVmcServices = () => {
  const [loading, setLoading] = useState(false);
  const [orderForm, setOrderForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    material: "",
    quantity: "",
    description: "",
    urgency: "",
    file: null
  });

  const services = [
    {
      title: "CNC Machining",
      icon: Cpu,
      description: "High-precision 3-axis and 5-axis CNC machining for complex components",
      features: ["±0.001\" tolerance", "Multiple materials", "Complex geometries", "Quick turnaround"]
    },
    {
      title: "VMC Operations",
      icon: Settings,
      description: "Vertical Machining Center operations for precision milling and drilling",
      features: ["Large part capacity", "Multi-axis capability", "Surface finishing", "Tool automation"]
    }
  ];

  // 🔥 Image Gallery
  const galleryImages = [
    "/assets/cnc.png",
    "/assets/conver.png",
    "/assets/hydrolic.png",
    "/assets/wheel-exel.png",
    "/assets/wheel-exel2.png",
    "/assets/wheel.png"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrderForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("name", orderForm.name);
    formData.append("email", orderForm.email);
    formData.append("phone", orderForm.phone);
    formData.append("service", orderForm.service);
    formData.append("material", orderForm.material);
    formData.append("quantity", orderForm.quantity);
    formData.append("description", orderForm.description);
    formData.append("urgency", orderForm.urgency);
    if (orderForm.file) formData.append("file", orderForm.file);

    try {
      await emailjs.sendForm(
        "YOUR_SERVICE_ID", 
        "YOUR_TEMPLATE_ID", 
        e.target,
        "YOUR_PUBLIC_KEY"
      );

      toast.success("Order submitted successfully! Check your email.");
      setOrderForm({
        name: "",
        email: "",
        phone: "",
        service: "",
        material: "",
        quantity: "",
        description: "",
        urgency: "",
        file: null
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit order. Try again!");
    } finally {
      setLoading(false);
    }
  };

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
      <section className="relative pt-20 pb-16">
        <div className="container-max">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 px-2">
              CNC & VMC <span className="text-yellow-400">Machine Services</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed px-3">
              Precision machining services with online ordering system. Upload your designs and get instant quotes.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding py-4">
        <div className="container-max">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="rounded-2xl transition-all duration-500 hover:shadow-lg" style={cardStyle}>
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-orange-500/20 rounded-lg">
                      <service.icon className="w-8 h-8 text-yellow-400" />
                    </div>
                    <CardTitle className="text-2xl text-white">{service.title}</CardTitle>
                  </div>
                  <p className="text-gray-300">{service.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 🔥 Image Gallery Slider */}
<section className="section-padding py-4">
  <div className="container-max">
    <Swiper
      modules={[SwiperNav, Pagination, Autoplay]} // 👈 Added Autoplay
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 2000, disableOnInteraction: false }} // 👈 Auto slide every 2s
      spaceBetween={20}
      slidesPerView={1}
      breakpoints={{
        640: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
      className="rounded-2xl overflow-hidden"
    >
      {galleryImages.map((img, index) => (
        <SwiperSlide key={index}>
          <img
            src={img}
            alt={`Gallery ${index + 1}`}
            className="w-full h-64 object-cover rounded-2xl"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
</section>

      {/* Online Order Form */}
      <section className="section-padding">
        <div className="container-max">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Upload a drawing to get the best price for your program!
              </h2>
              <p className="text-gray-300 text-lg">
                Upload your designs, specify requirements, and get instant quotes
              </p>
            </div>

            <Card className="rounded-2xl" style={cardStyle}>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name & Email */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="text-gray-200">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={orderForm.name}
                        onChange={handleInputChange}
                        required
                        className="mt-2 bg-black/40 border-gray-700 text-gray-100"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-gray-200">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={orderForm.email}
                        onChange={handleInputChange}
                        required
                        className="mt-2 bg-black/40 border-gray-700 text-gray-100"
                      />
                    </div>
                  </div>

                  {/* Phone & Service */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone" className="text-gray-200">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={orderForm.phone}
                        onChange={handleInputChange}
                        required
                        className="mt-2 bg-black/40 border-gray-700 text-gray-100"
                      />
                    </div>
                    <div>
                      <Label htmlFor="service" className="text-gray-200">Service Type *</Label>
                      <Select
                        name="service"
                        onValueChange={(value) =>
                          setOrderForm((prev) => ({ ...prev, service: value }))
                        }
                      >
                        <SelectTrigger
                          className="mt-2 bg-black/40 border-gray-700 text-white hover:bg-yellow-400 focus:bg-yellow-400 focus:ring-2 focus:ring-yellow-300"
                        >
                          <SelectValue placeholder="Select service type" />
                        </SelectTrigger>
                        <SelectContent className="bg-black/90 border border-gray-700">
                          <SelectItem value="cnc-machining" className="hover:bg-yellow-400 text-white">CNC Machining</SelectItem>
                          <SelectItem value="vmc-operations" className="hover:bg-yellow-400 text-white">VMC Operations</SelectItem>
                          <SelectItem value="both" className="hover:bg-yellow-400 text-white">Both Services</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Material & Quantity */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="material" className="text-gray-200">Material Type</Label>
                      <Select
                        name="material"
                        onValueChange={(value) =>
                          setOrderForm((prev) => ({ ...prev, material: value }))
                        }
                      >
                        <SelectTrigger className="mt-2 bg-black/40 border-gray-700 text-white hover:bg-yellow-400 focus:bg-yellow-400 focus:ring-2 focus:ring-yellow-300">
                          <SelectValue placeholder="Select material" />
                        </SelectTrigger>
                        <SelectContent className="bg-black/90 border border-gray-700">
                          <SelectItem value="aluminum" className="hover:bg-yellow-400 text-white">Aluminum</SelectItem>
                          <SelectItem value="steel" className="hover:bg-yellow-400 text-white">Steel</SelectItem>
                          <SelectItem value="brass" className="hover:bg-yellow-400 text-white">Brass</SelectItem>
                          <SelectItem value="plastic" className="hover:bg-yellow-400 text-white">Plastic</SelectItem>
                          <SelectItem value="other" className="hover:bg-yellow-400 text-white">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="quantity" className="text-gray-200">Quantity</Label>
                      <Input
                        id="quantity"
                        name="quantity"
                        type="number"
                        value={orderForm.quantity}
                        onChange={handleInputChange}
                        className="mt-2 bg-black/40 border-gray-700 text-gray-100"
                        placeholder="e.g., 100 pieces"
                      />
                    </div>
                  </div>

                  {/* Urgency */}
                  <div>
                    <Label htmlFor="urgency" className="text-gray-200">Urgency Level</Label>
                    <Select
                      name="urgency"
                      onValueChange={(value) =>
                        setOrderForm((prev) => ({ ...prev, urgency: value }))
                      }
                    >
                      <SelectTrigger className="mt-2 bg-black/40 border-gray-700 text-white hover:bg-yellow-400 focus:bg-yellow-400 focus:ring-2 focus:ring-yellow-300">
                        <SelectValue placeholder="Select urgency level" />
                      </SelectTrigger>
                      <SelectContent className="bg-black/90 border border-gray-700">
                        <SelectItem value="standard" className="hover:bg-yellow-400 text-white">Standard (7-14 days)</SelectItem>
                        <SelectItem value="expedited" className="hover:bg-yellow-400 text-white">Expedited (3-7 days)</SelectItem>
                        <SelectItem value="rush" className="hover:bg-yellow-400 text-white">Rush (1-3 days)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* File Upload */}
                  <div>
                    <Label htmlFor="file" className="text-gray-200">Upload Design Files</Label>
                    <div className="mt-2 border-2 border-dashed border-gray-600 rounded-lg p-6 text-center">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-400 mb-2">Drag & drop files here or click to browse (Max 10MB)</p>
                      <Input
                        id="file"
                        name="file"
                        type="file"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file && file.size > 10 * 1024 * 1024) {
                            alert("File size must be under 10MB");
                            e.target.value = "";
                            return;
                          }
                          setOrderForm((prev) => ({ ...prev, file }));
                        }}
                        accept=".dwg,.dxf,.step,.pdf,.jpg,.png"
                        className="max-w-xs mx-auto text-gray-100"
                      />
                      {orderForm.file && (
                        <div className="mt-4 flex justify-center items-center gap-4">
                          <span className="text-gray-300 text-sm">{orderForm.file.name}</span>
                          <button
                            type="button"
                            className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded-md"
                            onClick={() => setOrderForm((prev) => ({ ...prev, file: null }))}
                          >
                            Remove
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <Label htmlFor="description" className="text-gray-200">Project Description</Label>
                    <Textarea
                      id="description"
                      name="description"
                      value={orderForm.description}
                      onChange={handleInputChange}
                      rows={4}
                      className="mt-2 bg-black/40 border-gray-700 text-gray-100"
                      placeholder="Describe your project requirements..."
                    />
                  </div>

                  {/* Submit */}
                  <div className="flex gap-4 pt-6">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="bg-yellow-500 hover:bg-yellow-600 text-black flex-1"
                    >
                      {loading ? "Submitting..." : "Submit Order"}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CncVmcServices;
