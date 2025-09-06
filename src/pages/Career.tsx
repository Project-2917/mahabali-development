import { useState } from "react";
import { MapPin, Clock, Users, Briefcase, GraduationCap, Award, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const Career = () => {
  const { toast } = useToast();
  const [applicationData, setApplicationData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "", 
    experience: "",
    coverLetter: ""
  });

  const jobListings = [
    {
      id: 1,
      title: "Senior CNC Machinist",
      department: "Production",
      location: "New Delhi",
      type: "Full-time",
      experience: "5+ years",
      description: "We're looking for an experienced CNC machinist to operate and maintain our advanced CNC machines. The ideal candidate will have expertise in precision machining and quality control.",
      requirements: [
        "5+ years experience in CNC machining",
        "Proficiency in CAD/CAM software",
        "Knowledge of GD&T and blueprint reading",
        "Experience with quality control procedures",
        "ITI or Diploma in Mechanical Engineering"
      ],
      responsibilities: [
        "Set up and operate CNC machines",
        "Perform quality inspections",
        "Maintain production schedules",
        "Troubleshoot machine issues",
        "Mentor junior machinists"
      ],
      salary: "₹5,00,000 - ₹8,00,000 per annum"
    },
    {
      id: 2,
      title: "Fabrication Engineer",
      department: "Engineering",
      location: "New Delhi", 
      type: "Full-time",
      experience: "3+ years",
      description: "Join our fabrication team to design and oversee the manufacturing of custom metal structures and components for various industrial applications.",
      requirements: [
        "B.Tech in Mechanical Engineering",
        "3+ years in metal fabrication",
        "Welding certification (AWS preferred)",
        "AutoCAD and SolidWorks proficiency",
        "Knowledge of structural design"
      ],
      responsibilities: [
        "Design fabrication processes",
        "Oversee welding operations",
        "Ensure quality standards",
        "Coordinate with project teams",
        "Prepare technical documentation"
      ],
      salary: "₹6,00,000 - ₹10,00,000 per annum"
    },
    {
      id: 3,
      title: "Quality Control Inspector",
      department: "Quality Assurance",
      location: "New Delhi",
      type: "Full-time",
      experience: "2+ years",
      description: "Ensure all products meet our high-quality standards through comprehensive inspection and testing procedures.",
      requirements: [
        "Diploma in Mechanical Engineering",
        "2+ years in quality inspection",
        "Knowledge of measurement tools",
        "Understanding of ISO standards",
        "Attention to detail"
      ],
      responsibilities: [
        "Inspect finished products",
        "Document quality reports",
        "Calibrate measuring instruments",
        "Implement quality procedures",
        "Train production staff on quality"
      ],
      salary: "₹3,50,000 - ₹5,50,000 per annum"
    },
    {
      id: 4,
      title: "Project Manager",
      department: "Management",
      location: "New Delhi",
      type: "Full-time", 
      experience: "7+ years",
      description: "Lead engineering projects from conception to completion, ensuring timely delivery and client satisfaction.",
      requirements: [
        "B.Tech/MBA with relevant experience",
        "7+ years in project management",
        "PMP certification preferred",
        "Experience in engineering industry",
        "Strong leadership skills"
      ],
      responsibilities: [
        "Manage project timelines",
        "Coordinate cross-functional teams",
        "Client communication",
        "Budget management",
        "Risk assessment and mitigation"
      ],
      salary: "₹12,00,000 - ₹18,00,000 per annum"
    },
    {
      id: 5,
      title: "Maintenance Technician",
      department: "Maintenance",
      location: "New Delhi",
      type: "Full-time",
      experience: "2+ years",
      description: "Maintain and repair industrial equipment to ensure optimal performance and minimize downtime.",
      requirements: [
        "ITI in relevant trade",
        "2+ years maintenance experience",
        "Electrical and mechanical skills",
        "Troubleshooting abilities",
        "Safety certification"
      ],
      responsibilities: [
        "Preventive maintenance",
        "Equipment troubleshooting",
        "Repair and replacement",
        "Maintenance documentation",
        "Safety compliance"
      ],
      salary: "₹3,00,000 - ₹5,00,000 per annum"
    },
    {
      id: 6,
      title: "Design Engineer Intern",
      department: "Engineering",
      location: "New Delhi",
      type: "Internship",
      experience: "Fresh Graduate",
      description: "6-month internship program for fresh engineering graduates to gain hands-on experience in industrial design and engineering.",
      requirements: [
        "B.Tech in Mechanical Engineering",
        "Fresh graduate or final year student",
        "CAD software knowledge",
        "Eager to learn and grow",
        "Good communication skills"
      ],
      responsibilities: [
        "Assist in design projects",
        "Create technical drawings",
        "Support senior engineers",
        "Learn industry practices",
        "Participate in training programs"
      ],
      salary: "₹15,000 - ₹25,000 per month"
    }
  ];

  const benefits = [
    { icon: Award, title: "Competitive Salary", description: "Industry-leading compensation packages" },
    { icon: GraduationCap, title: "Skill Development", description: "Continuous learning and training programs" },
    { icon: Users, title: "Team Environment", description: "Collaborative and supportive workplace" },
    { icon: Briefcase, title: "Career Growth", description: "Clear advancement opportunities" }
  ];

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Application Submitted Successfully!",
      description: "Thank you for your interest. We'll review your application and get back to you soon.",
    });
    setApplicationData({
      name: "",
      email: "",
      phone: "",
      position: "",
      experience: "",
      coverLetter: ""
    });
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
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container-max">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Join Our <span className="text-gradient-primary">Team</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Build your career with Mahabali Development. We're looking for passionate engineers 
              and skilled professionals to join our growing team.
            </p>
            <div className="text-black sm:flex-row gap-4 justify-center">
              <Button className="btn-hero" asChild>
                <a href="#open-positions">View Open Positions</a>
              </Button>
              
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Work With Us?</h2>
            <p className="text-muted-foreground text-lg">Great benefits and opportunities for professional growth</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
  {benefits.map((benefit, index) => (
    <Card
      key={index}
      className="rounded-2xl p-6 text-center overflow-hidden transition-all duration-500 hover:shadow-lg group"
      style={{
        background: `radial-gradient(circle at 20% 20%, rgba(255,140,0,0.03), rgba(0,0,0,0.95))`,
        boxShadow: "0 0 6px rgba(255,140,0,0.08)",
        border: "1px solid rgba(255,140,0,0.08)",
      }}
    >
      <benefit.icon className="w-12 h-12 text-orange-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
      <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
      <p className="text-sm text-gray-400">{benefit.description}</p>
    </Card>
  ))}
</div>

        </div>
      </section>

      {/* Open Positions */}
      <section id="open-positions" className="section-padding bg-muted/50 py-0">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Open Positions</h2>
            <p className="text-muted-foreground text-lg">Find your perfect role and start your journey with us</p>
          </div>
          
          <div className="space-y-6">
            {jobListings.map((job) => (
              <Card
  key={job.id}
  className="rounded-2xl p-8 overflow-hidden transition-all duration-500 hover:shadow-lg group"
  style={{
    background: `radial-gradient(circle at 20% 20%, rgba(255,140,0,0.03), rgba(0,0,0,0.95))`,
    boxShadow: "0 0 6px rgba(255,140,0,0.08)",
    border: "1px solid rgba(255,140,0,0.08)",
  }}
>
  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
    <div>
      <h3 className="text-2xl font-bold mb-2">{job.title}</h3>

      {/* Department, Location, Type, Experience */}
      <div className="flex flex-wrap gap-2 mb-3">
        <Badge variant="secondary">{job.department}</Badge>

        {/* Location - Orange Badge */}
        <Badge
          className="flex items-center gap-1 bg-orange-500 text-black border-none"
        >
          <MapPin className="w-3 h-3 text-black" />
          {job.location}
        </Badge>

        {/* Type - Orange Badge */}
        <Badge
          className="flex items-center gap-1 bg-orange-500 text-black border-none"
        >
          <Clock className="w-3 h-3 text-black" />
          {job.type}
        </Badge>

        {/* Experience - Orange Badge */}
        <Badge
          className="flex items-center gap-1 bg-orange-500 text-black border-none"
        >
          <Briefcase className="w-3 h-3 text-black" />
          {job.experience}
        </Badge>
      </div>

      <p className="text-muted-foreground mb-2">{job.description}</p>
      <p className="font-semibold text-primary">{job.salary}</p>
    </div>

    {/* Buttons */}
    <div className="flex gap-3 mt-4 lg:mt-0">
      {/* View Details Button - Orange */}
      <Dialog>
  <DialogTrigger asChild>
    <Button
      className="bg-orange-500 text-white border-none shadow-none hover:bg-orange-500"
    >
      View Details
    </Button>
  </DialogTrigger>
  <DialogContent
    className="max-w-4xl max-h-[80vh] overflow-y-auto"
    style={{
      backgroundColor: "#111", // Dark modal background
      color: "#fff", // White text
    }}
  >
    <DialogHeader>
      <DialogTitle className="text-2xl text-white">{job.title}</DialogTitle>
    </DialogHeader>

    <div className="space-y-6">
      {/* Badges */}
      <div className="flex flex-wrap gap-2">
        <Badge className="bg-gray-700 text-white border-none">{job.department}</Badge>
        <Badge className="bg-orange-500 text-black border-none">{job.location}</Badge>
        <Badge className="bg-orange-500 text-black border-none">{job.type}</Badge>
        <Badge className="bg-orange-500 text-black border-none">{job.experience}</Badge>
      </div>

      {/* Job Description */}
      <div>
        <h4 className="font-semibold mb-2 text-white">Job Description</h4>
        <p className="text-gray-300">{job.description}</p>
      </div>

      {/* Requirements */}
      <div>
        <h4 className="font-semibold mb-2 text-white">Requirements</h4>
        <ul className="list-disc list-inside space-y-1 text-gray-300">
          {job.requirements.map((req, idx) => (
            <li key={idx}>{req}</li>
          ))}
        </ul>
      </div>

      {/* Responsibilities */}
      <div>
        <h4 className="font-semibold mb-2 text-white">Key Responsibilities</h4>
        <ul className="list-disc list-inside space-y-1 text-gray-300">
          {job.responsibilities.map((resp, idx) => (
            <li key={idx}>{resp}</li>
          ))}
        </ul>
      </div>

      {/* Compensation */}
      <div className="bg-gray-800 p-4 rounded-lg">
        <h4 className="font-semibold mb-2 text-white">Compensation</h4>
        <p className="text-orange-400 font-semibold">{job.salary}</p>
      </div>
    </div>
  </DialogContent>
</Dialog>


      {/* Apply Now Button - Black Text */}
      <Dialog>
  <DialogTrigger asChild>
    <Button className=" text-black font-semibold border-none bg-yellow-500">
      Apply Now
    </Button>
  </DialogTrigger>
  <DialogContent
    className="max-w-2xl max-h-[80vh] overflow-y-auto"
    style={{
      backgroundColor: "#111", // Dark modal background
      color: "#fff", // White text
    }}
  >
    <DialogHeader>
      <DialogTitle className="text-white">Apply for {job.title}</DialogTitle>
    </DialogHeader>

    <form onSubmit={handleApplicationSubmit} className="space-y-4">
      {/* Name & Email */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name" className="text-white">Full Name *</Label>
          <Input
            id="name"
            className="bg-gray-800 text-white border-gray-700"
            value={applicationData.name}
            onChange={(e) =>
              setApplicationData({
                ...applicationData,
                name: e.target.value,
              })
            }
            required
          />
        </div>
        <div>
          <Label htmlFor="email" className="text-white">Email Address *</Label>
          <Input
            id="email"
            type="email"
            className="bg-gray-800 text-white border-gray-700"
            value={applicationData.email}
            onChange={(e) =>
              setApplicationData({
                ...applicationData,
                email: e.target.value,
              })
            }
            required
          />
        </div>
      </div>

      {/* Phone & Experience */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="phone" className="text-white">Phone Number *</Label>
          <Input
            id="phone"
            className="bg-gray-800 text-white border-gray-700"
            value={applicationData.phone}
            onChange={(e) =>
              setApplicationData({
                ...applicationData,
                phone: e.target.value,
              })
            }
            required
          />
        </div>
        <div>
          <Label htmlFor="experience" className="text-white">Years of Experience</Label>
          <Select
            value={applicationData.experience}
            onValueChange={(value) =>
              setApplicationData({
                ...applicationData,
                experience: value,
              })
            }
          >
            <SelectTrigger className="bg-gray-800 text-white border-gray-700">
              <SelectValue placeholder="Select experience" />
            </SelectTrigger>
            <SelectContent className="bg-gray-900 text-white border-gray-700">
              <SelectItem value="0-1">0-1 years</SelectItem>
              <SelectItem value="2-3">2-3 years</SelectItem>
              <SelectItem value="4-5">4-5 years</SelectItem>
              <SelectItem value="6-10">6-10 years</SelectItem>
              <SelectItem value="10+">10+ years</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Cover Letter */}
      <div>
        <Label htmlFor="coverLetter" className="text-white">Cover Letter</Label>
        <Textarea
          id="coverLetter"
          placeholder="Tell us why you're interested..."
          className="min-h-[100px] bg-gray-800 text-white border-gray-700"
          value={applicationData.coverLetter}
          onChange={(e) =>
            setApplicationData({
              ...applicationData,
              coverLetter: e.target.value,
            })
          }
        />
      </div>

      {/* Resume Upload */}
<div className="border-2 border-dashed border-gray-700 rounded-lg p-6 text-center">
  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
  <p className="text-sm text-gray-300 mb-2">
    Upload your resume (Required)
  </p>
  <p className="text-xs text-gray-400">
    Max file size: 5MB. Supported formats: PDF, DOC, DOCX
  </p>

  {/* Hidden File Input */}
  <input
    type="file"
    accept=".pdf,.doc,.docx"
    className="hidden"
    id="resumeUpload"
    onChange={(e) => {
      const file = e.target.files[0];
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          alert("File size must be less than 5MB!");
          e.target.value = "";
          return;
        }
        setApplicationData({
          ...applicationData,
          resume: file,
        });
      }
    }}
    required
  />

  {/* Choose & Remove Buttons */}
  <div className="flex justify-center gap-2 mt-2">
    <Button
      variant="outline"
      size="sm"
      className="bg-gray-800 text-white border-gray-700 hover:bg-gray-700"
      onClick={() => document.getElementById("resumeUpload").click()}
      type="button"
    >
      {applicationData.resume ? "Change File" : "Choose File"}
    </Button>

    {applicationData.resume && (
      <Button
        variant="destructive"
        size="sm"
        className="bg-red-600 text-white border-none hover:bg-red-700"
        type="button"
        onClick={() =>
          setApplicationData({
            ...applicationData,
            resume: null,
          })
        }
      >
        Remove
      </Button>
    )}
  </div>

  {/* Highlighted Selected File Name */}
  {applicationData.resume && (
    <p className="mt-3 text-sm font-semibold text-orange-400 bg-gray-800 py-1 px-2 rounded inline-block">
      Selected: {applicationData.resume.name}
    </p>
  )}
</div>


      {/* Submit */}
      <Button
        type="submit"
        className="w-full bg-orange-500 text-black font-semibold border-none bg-orange-500"
      >
        Submit Application
      </Button>
    </form>
  </DialogContent>
</Dialog>

    </div>
  </div>
</Card>

            ))}
          </div>
        </div>
      </section>

      {/* HR Contact */}
      <section className="section-padding">
        <div className="container-max">
          <Card
  className="rounded-2xl p-8 text-center overflow-hidden transition-all duration-500 hover:shadow-lg group"
  style={{
    background: `radial-gradient(circle at 20% 20%, rgba(255,140,0,0.03), rgba(0,0,0,0.95))`,
    boxShadow: "0 0 6px rgba(255,140,0,0.08)",
    border: "1px solid rgba(255,140,0,0.08)",
  }}
>
  <h2 className="text-2xl font-bold mb-4">Don't See the Right Position?</h2>
  <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
    We're always looking for talented individuals to join our team. 
    Send us your resume and we'll keep you in mind for future opportunities.
  </p>
  <div className="flex flex-col sm:flex-row gap-4 justify-center">
    {/* Submit Resume Button (Black text) */}
    <Button className="btn-primary text-black">
      <Upload className="w-4 h-4 mr-2" />
      Submit Resume
    </Button>

    {/* Contact HR Button (Static Orange, Click-to-Call) */}
    <Button
      className="bg-orange-500 text-white hover:bg-orange-500"
      asChild
    >
      <a href="tel:+919876543210">Contact HR Team</a>
    </Button>
  </div>
  <div className="mt-6 pt-6 border-t border-border">
    <p className="text-sm text-muted-foreground">
      <strong>HR Contact:</strong> mahabaly2001@gmail.com | +91 90231 27149
    </p>
  </div>
</Card>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Career;