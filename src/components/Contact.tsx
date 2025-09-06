import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="section-padding text-white"
      style={{
        background: `radial-gradient(circle at 20% 30%, rgba(255, 120, 0, 0.08), transparent 60%),
                     radial-gradient(circle at 80% 70%, rgba(255, 200, 0, 0.05), transparent 70%),
                     linear-gradient(135deg, #0a0a0a 0%, #000 100%)`,
      }}
    >
      <div className="container-max text-center">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to <span className="text-gradient-primary">Start Your Project?</span>
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          Let’s bring your engineering vision to life. Get a free consultation or connect with us instantly.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Button
            size="lg"
            className="btn-primary px-8 py-6 text-lg"
            onClick={() => (window.location.href = "/contact")}
          >
            Get Free Quote
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="px-8 py-6 text-lg border-accent text-accent hover:bg-accent hover:text-accent-foreground"
            onClick={() => (window.location.href = "tel:+919023127149")}
          >
            <Phone className="w-5 h-5 mr-2" />
            Call Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
