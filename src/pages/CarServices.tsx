import { useState } from "react";
import { ArrowRight, Palette, CheckCircle, Star } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const CarServices = () => {
  const [serviceForm, setServiceForm] = useState({
    name: "",
    email: "",
    phone: "",
    carMake: "",
    carModel: "",
    year: "",
    serviceType: "",
    description: "",
    preferredDate: ""
  });

  const services = [
    {
      title: "Custom Design",
      icon: Palette,
      description: "Transform your vehicle with custom paint jobs and design modifications",
      features: ["Custom Paint", "Vinyl Wraps", "Interior Modification", "Performance Styling"],
      price: "Starting from ₹15,000"
    },
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      service: "Custom Paint Job",
      rating: 5,
      comment: "Excellent work on my car's custom design. The team was professional and delivered exactly what I wanted."
    },
    {
      name: "Priya Sharma",
      service: "Engine Repair",
      rating: 5,
      comment: "Quick and reliable service. My car runs like new after their engine repair work."
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setServiceForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Service request submitted! We'll contact you to schedule an appointment.");
    setServiceForm({
      name: "",
      email: "",
      phone: "",
      carMake: "",
      carModel: "",
      year: "",
      serviceType: "",
      description: "",
      preferredDate: ""
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-orange-500/10 to-yellow-500/10">
        <div className="container-max">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Professional <span className="text-yellow-400">Car Design Services</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed px-3">
              Complete automotive solutions from maintenance to custom design modifications
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-gradient-to-br from-orange-500/10 to-yellow-500/10">
        <div className="container-max">
          <div className="grid md:grid-cols-1 gap-8 mb-16 justify-center">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="bg-black/60 border border-yellow-500/40 shadow-lg hover:shadow-yellow-500/40 transition-shadow text-white rounded-2xl"
              >
                <CardHeader>
                  <div className="flex items-center justify-center w-16 h-16 bg-yellow-500/20 rounded-lg mx-auto mb-4">
                    <service.icon className="w-8 h-8 text-yellow-400" />
                  </div>
                  <CardTitle className="text-2xl text-center text-yellow-400">{service.title}</CardTitle>
                  <p className="text-gray-300 text-center">{service.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-center">
                    <p className="text-yellow-400 font-semibold mb-4">{service.price}</p>
                    <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold w-full">
                      Book Service
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Request Form */}
      <section className="section-padding bg-gradient-to-br from-orange-500/10 to-yellow-500/10">
        <div className="container-max">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-yellow-400">
                Request a Service
              </h2>
              <p className="text-gray-300 text-lg">
                Fill out the form below and we'll get back to you with a quote
              </p>
            </div>

            <Card className="bg-black/70 border border-yellow-500/40 rounded-2xl shadow-lg">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="text-gray-200">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={serviceForm.name}
                        onChange={handleInputChange}
                        required
                        className="mt-2 bg-black/50 border-yellow-500/40 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-gray-200">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={serviceForm.email}
                        onChange={handleInputChange}
                        required
                        className="mt-2 bg-black/50 border-yellow-500/40 text-white"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone" className="text-gray-200">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={serviceForm.phone}
                        onChange={handleInputChange}
                        required
                        className="mt-2 bg-black/50 border-yellow-500/40 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="serviceType" className="text-gray-200">Service Type *</Label>
                      <Select
                        name="serviceType"
                        onValueChange={(value) => setServiceForm(prev => ({ ...prev, serviceType: value }))}
                      >
                        <SelectTrigger className="mt-2 bg-black/50 border-yellow-500/40 text-white">
                          <SelectValue placeholder="Select service type" />
                        </SelectTrigger>
                        <SelectContent className="bg-black text-white border border-yellow-500/40">
                          <SelectItem value="maintenance">Car Maintenance</SelectItem>
                          <SelectItem value="custom-design">Custom Design</SelectItem>
                          <SelectItem value="repair">Repair Services</SelectItem>
                          <SelectItem value="multiple">Multiple Services</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <Label htmlFor="carMake" className="text-gray-200">Car Make</Label>
                      <Input
                        id="carMake"
                        name="carMake"
                        value={serviceForm.carMake}
                        onChange={handleInputChange}
                        className="mt-2 bg-black/50 border-yellow-500/40 text-white"
                        placeholder="e.g., Toyota, Honda"
                      />
                    </div>
                    <div>
                      <Label htmlFor="carModel" className="text-gray-200">Car Model</Label>
                      <Input
                        id="carModel"
                        name="carModel"
                        value={serviceForm.carModel}
                        onChange={handleInputChange}
                        className="mt-2 bg-black/50 border-yellow-500/40 text-white"
                        placeholder="e.g., Camry, Civic"
                      />
                    </div>
                    <div>
                      <Label htmlFor="year" className="text-gray-200">Year</Label>
                      <Input
                        id="year"
                        name="year"
                        type="number"
                        value={serviceForm.year}
                        onChange={handleInputChange}
                        className="mt-2 bg-black/50 border-yellow-500/40 text-white"
                        placeholder="e.g., 2020"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="preferredDate" className="text-gray-200">Preferred Service Date</Label>
                    <Input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      value={serviceForm.preferredDate}
                      onChange={handleInputChange}
                      className="mt-2 bg-black/50 border-yellow-500/40 text-white"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description" className="text-gray-200">
                      Service Description & Special Requirements
                    </Label>
                    <Textarea
                      id="description"
                      name="description"
                      value={serviceForm.description}
                      onChange={handleInputChange}
                      rows={4}
                      className="mt-2 bg-black/50 border-yellow-500/40 text-white"
                      placeholder="Describe the service you need, any specific issues, or custom requirements..."
                    />
                  </div>

                  <div className="flex gap-4 pt-6">
                    <Button type="submit" className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold flex-1">
                      Request Service <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <a href="tel:+919023127149">
  <Button
    type="button"
    variant="outline"
    className="border-white text-black bg-orange-500"
  >
    Call Now
  </Button>
</a>

                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gradient-to-br from-orange-500/10 to-yellow-500/10">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-yellow-400">
              What Our Customers Say
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-black/70 border border-yellow-500/40 rounded-2xl shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic">"{testimonial.comment}"</p>
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.service}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CarServices;
