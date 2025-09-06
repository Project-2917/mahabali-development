import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle, Clock, DollarSign, Upload, Calendar } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectDescription: "",
    timeline: "",
    budget: ""
  });

  const serviceDetails = {
    "cnc-machining": {
      title: "CNC Machining Services",
      description: "State-of-the-art CNC machining capabilities for precision manufacturing of complex components with exceptional accuracy and repeatability.",
      workflow: [
        { step: "Design Review", description: "Analyze your CAD files and specifications" },
        { step: "Material Selection", description: "Choose optimal materials for your application" },
        { step: "Programming", description: "Create precision CNC programs" },
        { step: "Machining", description: "Execute precision manufacturing process" },
        { step: "Quality Control", description: "Inspect and verify all specifications" },
        { step: "Delivery", description: "Package and ship your completed parts" }
      ],
      pricing: [
        { name: "Prototype", price: "₹5,000", features: ["Single part", "Standard materials", "Basic finishing", "5-day delivery"] },
        { name: "Small Batch", price: "₹15,000", features: ["Up to 50 parts", "Material options", "Custom finishing", "7-day delivery"] },
        { name: "Production", price: "Custom Quote", features: ["Large quantities", "Premium materials", "Advanced finishing", "Flexible delivery"] }
      ]
    },
    "vmc-machining": {
      title: "VMC Machining Services", 
      description: "Advanced Vertical Machining Center operations for complex milling, drilling, and surface finishing with multi-axis capabilities.",
      workflow: [
        { step: "Project Assessment", description: "Evaluate complexity and requirements" },
        { step: "Setup Planning", description: "Plan optimal machine setup and tooling" },
        { step: "Programming", description: "Create efficient machining programs" },
        { step: "Production", description: "Execute precision VMC operations" },
        { step: "Finishing", description: "Apply required surface treatments" },
        { step: "Final Inspection", description: "Complete quality assurance testing" }
      ],
      pricing: [
        { name: "Basic", price: "₹8,000", features: ["Simple geometries", "Standard tolerances", "Basic setup", "Standard delivery"] },
        { name: "Advanced", price: "₹20,000", features: ["Complex shapes", "Tight tolerances", "Multi-axis work", "Priority delivery"] },
        { name: "Premium", price: "Custom Quote", features: ["Extreme precision", "Exotic materials", "Complex fixtures", "Express delivery"] }
      ]
    },
    "fabrication": {
      title: "Metal Fabrication Services",
      description: "Complete metal fabrication solutions including cutting, welding, forming, and assembly of structural components and custom metalwork.",
      workflow: [
        { step: "Design Consultation", description: "Review drawings and specifications" },
        { step: "Material Procurement", description: "Source quality materials" },
        { step: "Cutting & Forming", description: "Precision cutting and shaping" },
        { step: "Welding & Assembly", description: "Expert welding and assembly" },
        { step: "Finishing", description: "Surface treatment and coating" },
        { step: "Installation Support", description: "On-site installation assistance" }
      ],
      pricing: [
        { name: "Light Fabrication", price: "₹12,000", features: ["Sheet metal work", "Basic welding", "Standard finishes", "Workshop pickup"] },
        { name: "Structural Work", price: "₹35,000", features: ["Heavy fabrication", "Certified welding", "Custom finishes", "Delivery included"] },
        { name: "Complete Project", price: "Custom Quote", features: ["Full project management", "Installation support", "Warranty included", "Maintenance plans"] }
      ]
    },
    "maintenance": {
      title: "Equipment Maintenance Services",
      description: "Comprehensive maintenance and repair services to ensure optimal performance and longevity of your industrial equipment and machinery.",
      workflow: [
        { step: "Equipment Assessment", description: "Thorough inspection and diagnosis" },
        { step: "Maintenance Plan", description: "Develop customized maintenance schedule" },
        { step: "Parts & Materials", description: "Source genuine replacement parts" },
        { step: "Service Execution", description: "Perform maintenance procedures" },
        { step: "Testing & Validation", description: "Verify equipment performance" },
        { step: "Documentation", description: "Provide detailed service reports" }
      ],
      pricing: [
        { name: "Basic Service", price: "₹3,000", features: ["Routine maintenance", "Basic inspection", "Standard parts", "Service report"] },
        { name: "Comprehensive", price: "₹8,000", features: ["Deep maintenance", "Full inspection", "Premium parts", "Performance analysis"] },
        { name: "Annual Contract", price: "Custom Quote", features: ["Scheduled maintenance", "Emergency support", "Parts warranty", "Performance guarantee"] }
      ]
    },
    "custom-development": {
      title: "Custom Development Services",
      description: "Innovative engineering solutions and custom machinery development tailored to your unique industrial requirements and specifications.",
      workflow: [
        { step: "Requirements Analysis", description: "Understand your specific needs" },
        { step: "Concept Development", description: "Create initial design concepts" },
        { step: "Design Engineering", description: "Detailed engineering and CAD work" },
        { step: "Prototype Build", description: "Build and test prototype" },
        { step: "Refinement", description: "Optimize design based on testing" },
        { step: "Production Support", description: "Support full-scale implementation" }
      ],
      pricing: [
        { name: "Consultation", price: "₹5,000", features: ["Initial assessment", "Concept review", "Feasibility study", "Proposal document"] },
        { name: "Development", price: "₹50,000", features: ["Complete design", "Prototype build", "Testing & validation", "Documentation"] },
        { name: "Full Project", price: "Custom Quote", features: ["End-to-end development", "Production support", "Training included", "Ongoing support"] }
      ]
    }
  };

  const service = serviceDetails[serviceId as keyof typeof serviceDetails];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Submitted Successfully!",
      description: "We'll contact you within 24 hours to discuss your project requirements.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      projectDescription: "",
      timeline: "",
      budget: ""
    });
  };

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Service Not Found</h1>
          <Link to="/services" className="text-primary hover:underline">
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-8 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container-max">
          <Link to="/services" className="inline-flex items-center text-primary hover:text-primary-dark mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Services
          </Link>
          
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              {service.title}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="section-padding">
        <div className="container-max">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="workflow">How It Works</TabsTrigger>
              <TabsTrigger value="pricing">Pricing</TabsTrigger>
              <TabsTrigger value="request">Request Service</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="card-industrial p-8">
                  <h3 className="text-2xl font-bold mb-4">Service Features</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-accent mr-3" />
                      <span>High precision manufacturing</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-accent mr-3" />
                      <span>Quality assurance testing</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-accent mr-3" />
                      <span>Fast turnaround times</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-accent mr-3" />
                      <span>Competitive pricing</span>
                    </li>
                  </ul>
                </Card>
                
                <Card className="card-industrial p-8">
                  <h3 className="text-2xl font-bold mb-4">Why Choose Us</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-primary mr-3" />
                      <span>10+ years of experience</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-primary mr-3" />
                      <span>State-of-the-art equipment</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-primary mr-3" />
                      <span>Certified quality processes</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-primary mr-3" />
                      <span>Dedicated project support</span>
                    </li>
                  </ul>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="workflow" className="space-y-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-4">Our Process</h3>
                <p className="text-muted-foreground">Step-by-step workflow for your project</p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {service.workflow.map((step, index) => (
                  <Card key={index} className="card-industrial p-6 text-center">
                    <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                      {index + 1}
                    </div>
                    <h4 className="text-lg font-semibold mb-2">{step.step}</h4>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="pricing" className="space-y-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-4">Service Packages</h3>
                <p className="text-muted-foreground">Choose the package that best fits your needs</p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {service.pricing.map((plan, index) => (
                  <Card key={index} className={`card-industrial p-8 text-center ${index === 1 ? 'ring-2 ring-primary scale-105' : ''}`}>
                    {index === 1 && (
                      <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                        Most Popular
                      </div>
                    )}
                    <h4 className="text-xl font-bold mb-2">{plan.name}</h4>
                    <div className="text-3xl font-bold text-primary mb-6">{plan.price}</div>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm">
                          <CheckCircle className="w-4 h-4 text-accent mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full btn-primary">
                      Select Package
                    </Button>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="request" className="space-y-8">
              <div className="max-w-2xl mx-auto">
                <Card className="card-industrial p-8">
                  <h3 className="text-2xl font-bold mb-6 text-center">Request This Service</h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="company">Company Name</Label>
                        <Input
                          id="company"
                          value={formData.company}
                          onChange={(e) => setFormData({...formData, company: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="description">Project Description *</Label>
                      <Textarea
                        id="description"
                        placeholder="Please describe your project requirements, specifications, and any special considerations..."
                        className="min-h-[120px]"
                        value={formData.projectDescription}
                        onChange={(e) => setFormData({...formData, projectDescription: e.target.value})}
                        required
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="timeline">Preferred Timeline</Label>
                        <Select value={formData.timeline} onValueChange={(value) => setFormData({...formData, timeline: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="asap">ASAP</SelectItem>
                            <SelectItem value="1-week">Within 1 week</SelectItem>
                            <SelectItem value="2-weeks">Within 2 weeks</SelectItem>
                            <SelectItem value="1-month">Within 1 month</SelectItem>
                            <SelectItem value="flexible">Flexible</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="budget">Budget Range</Label>
                        <Select value={formData.budget} onValueChange={(value) => setFormData({...formData, budget: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select budget range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="under-10k">Under ₹10,000</SelectItem>
                            <SelectItem value="10k-25k">₹10,000 - ₹25,000</SelectItem>
                            <SelectItem value="25k-50k">₹25,000 - ₹50,000</SelectItem>
                            <SelectItem value="50k-100k">₹50,000 - ₹1,00,000</SelectItem>
                            <SelectItem value="over-100k">Over ₹1,00,000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground mb-2">Upload project files (CAD, drawings, specifications)</p>
                      <p className="text-xs text-muted-foreground">Max file size: 10MB. Supported formats: PDF, DWG, STEP, JPG, PNG</p>
                    </div>
                    
                    <Button type="submit" className="w-full btn-hero">
                      Submit Request
                    </Button>
                  </form>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceDetail;