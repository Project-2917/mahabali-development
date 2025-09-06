import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Star, Plus, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import useEmblaCarousel from "embla-carousel-react";

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  service: string;
}

const CustomerReviews = () => {
  const { toast } = useToast();
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "1",
      name: "Rajesh Kumar",
      rating: 5,
      comment:
        "Excellent CNC machining services! The precision and quality exceeded our expectations. Highly recommended for industrial components.",
      date: "2024-01-15",
      service: "CNC Machining",
    },
    {
      id: "2",
      name: "Priya Sharma",
      rating: 5,
      comment:
        "Outstanding car service! Professional team and great customer support. My car runs like new after their maintenance.",
      date: "2024-01-12",
      service: "Car Services",
    },
    {
      id: "3",
      name: "Amit Patel",
      rating: 4,
      comment:
        "Great travel booking experience. The taxi service was punctual and comfortable for our tour. Will book again!",
      date: "2024-01-10",
      service: "Tours & Travelling",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({
    name: "",
    rating: 5,
    comment: "",
    service: "CNC Machining",
  });

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const autoplay = useCallback(() => {
    if (!emblaApi) return;
    const timer = setInterval(() => {
      emblaApi.scrollNext();
    }, 3000);
    return () => clearInterval(timer);
  }, [emblaApi]);

  useEffect(() => {
    const stopAutoplay = autoplay();
    return stopAutoplay;
  }, [autoplay]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    });
  }, [emblaApi]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    const review: Review = {
      id: Date.now().toString(),
      name: newReview.name,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split("T")[0],
      service: newReview.service,
    };
    setReviews([review, ...reviews]);
    setNewReview({ name: "", rating: 5, comment: "", service: "CNC Machining" });
    setShowForm(false);
    toast({
      title: "Thank you!",
      description: "Your review has been submitted successfully.",
    });
  };

  const renderStars = (rating: number) =>
    [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? "fill-primary text-primary" : "text-white/50"
        }`}
      />
    ));

  return (
    <section
      className="section-padding text-white"
      style={{
        background: `radial-gradient(circle at 20% 30%, rgba(255, 120, 0, 0.08), transparent 60%),
                     radial-gradient(circle at 80% 70%, rgba(255, 200, 0, 0.05), transparent 70%),
                     linear-gradient(135deg, #0a0a0a 0%, #000 100%)`,
      }}
    >
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Customer <span className="text-gradient-primary">Reviews</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
            See what our satisfied customers have to say about our services
          </p>

          <Button onClick={() => setShowForm(!showForm)} className="btn-primary">
            <Plus className="w-5 h-5 mr-2" />
            Add Your Review
          </Button>
        </div>

        {/* Add Review Form */}
        {showForm && (
          <Card className="card-premium mb-12 max-w-2xl mx-auto bg-white/10 border border-white/20 text-white">
            <CardHeader>
              <h3 className="text-2xl font-bold text-center">
                Share Your Experience
              </h3>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitReview} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Your Name *"
                    value={newReview.name}
                    onChange={(e) =>
                      setNewReview({ ...newReview, name: e.target.value })
                    }
                    required
                  />
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background/10 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    value={newReview.service}
                    onChange={(e) =>
                      setNewReview({ ...newReview, service: e.target.value })
                    }
                  >
                    <option value="CNC Machining">CNC Machining</option>
                    <option value="Car Services">Car Services</option>
                    <option value="Tours & Travelling">Tours & Travelling</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Rating</label>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() =>
                          setNewReview({ ...newReview, rating: star })
                        }
                        className="p-1"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= newReview.rating
                              ? "fill-primary text-primary"
                              : "text-white/50"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <Textarea
                  placeholder="Share your experience... *"
                  value={newReview.comment}
                  onChange={(e) =>
                    setNewReview({ ...newReview, comment: e.target.value })
                  }
                  rows={4}
                  required
                  className="bg-background/10 text-white border border-white/20 placeholder-white/50"
                />

                <div className="flex space-x-4">
                  <Button type="submit" className="btn-primary flex-1">
                    Submit Review
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForm(false)}
                    className="flex-1 border-white/40 text-white"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Reviews Slider */}
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {reviews.map((review) => (
                <div className="min-w-full px-4" key={review.id}>
                  <Card className="bg-white/10 text-white shadow-lg rounded-xl border border-white/20">
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                          <User className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{review.name}</h4>
                          <p className="text-sm text-white/60">{review.service}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex space-x-1">
                          {renderStars(review.rating)}
                        </div>
                        <span className="text-sm text-white/60">
                          {review.date}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-white/80 leading-relaxed">
                        "{review.comment}"
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center mt-4 space-x-2">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === selectedIndex ? "bg-primary" : "bg-gray-400/60"
                }`}
                onClick={() => emblaApi && emblaApi.scrollTo(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
