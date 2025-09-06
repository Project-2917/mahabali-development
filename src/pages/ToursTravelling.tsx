import { useState } from "react";
import {MapPin, Calendar, Clock, Users, Car, ArrowRight, Star, Phone,} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

const ToursTravelling = () => {
  const [bookingForm, setBookingForm] = useState({
    tripType: "round-trip",
    pickupLocation: "",
    dropLocation: "",
    pickupDate: "",
    returnDate: "",
    pickupTime: "",
    passengers: "1",
    carType: "",
    name: "",
    phone: "",
    email: "",
  });

  const carTypes = [
    {
      type: "Sedan",
      capacity: "4 Passengers",
      price: "₹14/km",
      features: ["AC", "Music System", "Professional Driver", "Luggage Space"],
    },
    {
      type: "SUV",
      capacity: "6-7 Passengers",
      price: "₹14/km",
      features: ["AC", "Extra Space", "Professional Driver", "Luggage Space"],
    },
    {
      type: "Luxury",
      capacity: "4 Passengers",
      price: "₹22/km",
      features: [
        "Premium AC",
        "Leather Seats",
        "Premium Driver",
        "Refreshments",
      ],
    },
  ];

  const popularRoutes = [
    { from: "Ahmedabad", to: "Rajkot", distance: "220 km", duration: "3.5 hours" },
    { from: "Surat", to: "Mumbai", distance: "280 km", duration: "4.5 hours" },
    { from: "Vadodara", to: "Udaipur", distance: "180 km", duration: "3 hours" },
    { from: "Gandhinagar", to: "Mount Abu", distance: "250 km", duration: "4 hours" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setBookingForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(
      "Booking request submitted! We'll contact you within 15 minutes to confirm."
    );
    setBookingForm({
      tripType: "round-trip",
      pickupLocation: "",
      dropLocation: "",
      pickupDate: "",
      returnDate: "",
      pickupTime: "",
      passengers: "1",
      carType: "",
      name: "",
      phone: "",
      email: "",
    });
  };

  // Services-style background and glowing card style
  const pageBackground = {
    background: `radial-gradient(circle at 20% 30%, rgba(255, 120, 0, 0.08), transparent 60%),
                 radial-gradient(circle at 80% 70%, rgba(255, 200, 0, 0.05), transparent 70%),
                 linear-gradient(135deg, #0a0a0a 0%, #000 100%)`,
  };

  const cardStyle = {
    background: `radial-gradient(circle at 20% 20%, rgba(255,140,0,0.03), rgba(0,0,0,0.95))`,
    boxShadow: "0 0 6px rgba(255,140,0,0.08)",
    border: "1px solid rgba(255,140,0,0.08)",
  };

  return (
    <div className="min-h-screen text-white" style={pageBackground}>
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-20 pb-16">
        <div className="container-max">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Your Trusted{" "}
              <span className="text-yellow-400">Travel Partner</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8 px-2">
              Perfect cabs & Self-Drive Cars at Your Fingertips. Experience
              seamless travel with our premium fleet and professional drivers.
            </p>
            <a href="tel:+919023127149">
  <Button className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 font-semibold rounded-lg">
    Book a Cab Now
  </Button>
</a>

          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section-padding py-4">
        <div className="container-max">
          <Card className="max-w-6xl mx-auto rounded-2xl" style={cardStyle}>
            <CardContent className="p-8">
              <Tabs
                value={bookingForm.tripType}
                onValueChange={(value) => handleSelectChange("tripType", value)}
                className="mb-8"
              >
                <TabsList className="grid w-full grid-cols-2 bg-yellow-500 text-black font-semibold">
                  <TabsTrigger value="round-trip">Round Trip</TabsTrigger>
                  <TabsTrigger value="one-way">One Way</TabsTrigger>
                </TabsList>

                <TabsContent value={bookingForm.tripType} className="mt-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Pickup/Drop Inputs */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {/* Pickup Location */}
<div>
  <Label htmlFor="pickupLocation" className="flex items-center gap-2">
    <MapPin className="w-4 h-4" /> Pick-up Location *
  </Label>
  <Input
    id="pickupLocation"
    name="pickupLocation"
    type="text"
    placeholder="Enter your city"
    value={bookingForm.pickupLocation}
    onChange={handleInputChange}
    required
    className="mt-2 text-white bg-black/40"
  />
</div>

{/* Drop Location */}
{bookingForm.tripType !== "self-drive" && (
  <div>
    <Label htmlFor="dropLocation" className="flex items-center gap-2">
      <MapPin className="w-4 h-4" /> Drop Location *
    </Label>
    <Input
      id="dropLocation"
      name="dropLocation"
      type="text"
      placeholder="Enter your destination"
      value={bookingForm.dropLocation}
      onChange={handleInputChange}
      required
      className="mt-2 text-white bg-black/40"
    />
  </div>
)}

                      {/* Pickup Date */}
<div onClick={() => document.getElementById("pickupDate").showPicker()}>
  <Label htmlFor="pickupDate" className="flex items-center gap-2">
    <Calendar className="w-4 h-4" /> Date *
  </Label>
  <Input
    id="pickupDate"
    name="pickupDate"
    type="date"
    value={bookingForm.pickupDate}
    onChange={handleInputChange}
    required
    className="mt-2 text-white bg-black/40 cursor-pointer"
  />
</div>

{/* Return Date */}
{(bookingForm.tripType === "round-trip" ||
  bookingForm.tripType === "self-drive") && (
  <div onClick={() => document.getElementById("returnDate").showPicker()}>
    <Label htmlFor="returnDate" className="flex items-center gap-2">
      <Calendar className="w-4 h-4" /> Return Date *
    </Label>
    <Input
      id="returnDate"
      name="returnDate"
      type="date"
      value={bookingForm.returnDate}
      onChange={handleInputChange}
      required
      className="mt-2 bg-black/40 cursor-pointer"
    />
  </div>

                      )}
                    </div>

                    {/* Time, Passengers, Car */}
                    <div className="grid md:grid-cols-3 gap-6">
                     <div
  onClick={(e) => {
    if (e.target.tagName !== "BUTTON") { 
      document.getElementById("pickupTime").showPicker();
    }
  }}
  className="relative"
>
  <Label htmlFor="pickupTime" className="flex items-center gap-2">
    <Clock className="w-4 h-4" /> Pick-up Time *
  </Label>
  <Input
    id="pickupTime"
    name="pickupTime"
    type="time"
    value={bookingForm.pickupTime}
    onChange={handleInputChange}
    required
    className="mt-2 bg-black/40 cursor-pointer pr-10"
  />
  {bookingForm.pickupTime && (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation(); 
        handleInputChange({
          target: { name: "pickupTime", value: "" }
        });
      }}
      className="absolute right-3 top-8 text-gray-400 hover:text-white"
    >
      ✕
    </button>
  )}
</div>


                      <div>
                        <Label htmlFor="passengers" className="flex items-center gap-2 ">
                          <Users className="w-4 h-4 " /> Passengers
                        </Label>
                        <Select
                          name="passengers"
                          value={bookingForm.passengers}
                          onValueChange={(value) =>
                            handleSelectChange("passengers", value)
                          }
                        >
                          <SelectTrigger className="mt-2 bg-black/40">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                              <SelectItem key={num} value={num.toString()}>
                                {num} Passenger{num > 1 ? "s" : ""}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

<div>
  <Label htmlFor="carType" className="flex items-center gap-2">
    <Car className="w-4 h-4" /> Car Type *
  </Label>
  <Select
    name="carType"
    onValueChange={(value) => handleSelectChange("carType", value)}
  >
    <SelectTrigger className="mt-2 bg-black/40 text-white">
      <SelectValue placeholder="Select car type" />
    </SelectTrigger>
    <SelectContent className="bg-orange-500 text-black">
      <SelectItem
        value="sedan"
        className="hover:bg-yellow-400 focus:bg-yellow-400 cursor-pointer"
      >
        Sedan (4 seats)
      </SelectItem>
      <SelectItem
        value="suv"
        className="hover:bg-yellow-400 focus:bg-yellow-400 cursor-pointer"
      >
        SUV (6-7 seats)
      </SelectItem>
      <SelectItem
        value="luxury"
        className="hover:bg-yellow-400 focus:bg-yellow-400 cursor-pointer"
      >
        Luxury (4 seats)
      </SelectItem>
    </SelectContent>
  </Select>
</div>

                    </div>

                    {/* Name, Phone, Email */}
                    <div className="grid md:grid-cols-3 gap-6">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={bookingForm.name}
                          onChange={handleInputChange}
                          required
                          className="mt-2 bg-black/40"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          value={bookingForm.phone}
                          onChange={handleInputChange}
                          required
                          className="mt-2 bg-black/40"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={bookingForm.email}
                          onChange={handleInputChange}
                          className="mt-2 bg-black/40"
                        />
                      </div>
                    </div>

                    <div className="flex gap-4 pt-6">
                      <Button
                        type="submit"
                        className="bg-yellow-500 hover:bg-yellow-600 text-black flex-1"
                      >
                        Search & Book <ArrowRight className="w-4 h-4" />
                      </Button>

                      <Button
                       type="button"
                       variant="outline"
                       className=" flex items-center gap-2 bg-orange-500 text-black border-white"
                       onClick={() => window.location.href = "tel:+919023127149"}
                      >
                      <Phone className="w-4 h-4" /> Call Now
                      </Button>

                    </div>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Car Types */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Choose Your Perfect Ride
            </h2>
            <p className="text-gray-300 text-lg">
              Select from our premium fleet of vehicles
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {carTypes.map((car, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-shadow rounded-2xl"
                style={cardStyle}
              >
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-yellow-500/10 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <Car className="w-8 h-8 text-yellow-400" />
                  </div>
                  <CardTitle className="text-xl">{car.type}</CardTitle>
                  <p className="text-gray-400">{car.capacity}</p>
                  <p className="text-2xl font-bold text-yellow-400">{car.price}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {car.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-sm text-gray-400"
                      >
                        <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="section-padding py-4">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Popular Routes
            </h2>
            <p className="text-gray-300 text-lg">
              Frequently traveled destinations with estimated time and distance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRoutes.map((route, index) => (
              <Card
                key={index}
                className="group cursor-pointer hover:shadow-lg transition-shadow rounded-2xl"
                style={cardStyle}
              >
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold">{route.from}</span>
                    <ArrowRight className="w-4 h-4 text-yellow-400"  />
                    <span className="font-semibold">{route.to}</span>
                  </div>
                  <div className="text-sm text-gray-400 space-y-1">
                    <p>{route.distance}</p>
                    <p>{route.duration}</p>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full mt-4 border-yellow-400 text-white bg-yellow-500/10"
                  >
                    Book This Route
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      

      {/* Why Choose Us */}
      <section className="section-padding bg-muted/50">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Mahabali Travels?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Star className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">1500+ Professional Drivers</h3>
              <p className="text-muted-foreground text-sm">Experienced and verified drivers for safe travel</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Car className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Premium Fleet</h3>
              <p className="text-muted-foreground text-sm">Well-maintained vehicles with modern amenities</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">24/7 Support</h3>
              <p className="text-muted-foreground text-sm">Round-the-clock customer assistance</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">GPS Tracking</h3>
              <p className="text-muted-foreground text-sm">Real-time location tracking for safety</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ToursTravelling;