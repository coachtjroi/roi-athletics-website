import { useState } from "react";
import { Mail, Users, Heart, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";

const Connect = () => {
  const { toast } = useToast();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  
  const [volunteerForm, setVolunteerForm] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    experience: "",
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) {
      toast({
        title: "Please enter your email",
        variant: "destructive",
      });
      return;
    }
    setNewsletterSubmitted(true);
    toast({
      title: "You're subscribed!",
      description: "Welcome to the ROI Athletics family.",
    });
  };

  const handleVolunteerChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setVolunteerForm({ ...volunteerForm, [e.target.name]: e.target.value });
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volunteerForm.name || !volunteerForm.email) {
      toast({
        title: "Please fill in required fields",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Application Submitted!",
      description: "Thank you for your interest in volunteering with ROI Athletics.",
    });
    setVolunteerForm({ name: "", email: "", phone: "", interest: "", experience: "" });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-primary-foreground mb-6">Connect With Us</h1>
            <p className="text-xl text-primary-foreground/80">
              Stay updated with ROI Athletics and discover ways to get involved in our community.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 bg-secondary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="text-secondary-foreground" size={32} />
            </div>
            <h2 className="text-4xl font-bold text-secondary-foreground mb-4">Stay In The Loop</h2>
            <p className="text-secondary-foreground/80 text-lg mb-8">
              Subscribe to our newsletter for training tips, event announcements, and updates from the ROI Athletics family.
            </p>
            
            {newsletterSubmitted ? (
              <div className="flex items-center justify-center gap-3 text-secondary-foreground">
                <CheckCircle size={24} />
                <span className="text-lg font-semibold">You're subscribed! Check your inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50"
                />
                <Button 
                  type="submit" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold whitespace-nowrap"
                >
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Ways to Get Involved */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Ways to Get Involved</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
            <Card className="bg-card border-border text-center">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-secondary" size={28} />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Volunteer Coach</h3>
                <p className="text-muted-foreground">
                  Share your knowledge and help develop the next generation of athletes.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border text-center">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="text-secondary" size={28} />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Community Support</h3>
                <p className="text-muted-foreground">
                  Help with events, fundraising, and building our athletic community.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border text-center">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="text-secondary" size={28} />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Internship</h3>
                <p className="text-muted-foreground">
                  Gain experience in sports management and athletic development.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Volunteer Form */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-card-foreground mb-8 text-center">
              Volunteer & Intern Interest Form
            </h2>
            
            <form onSubmit={handleVolunteerSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    Full Name *
                  </label>
                  <Input
                    name="name"
                    value={volunteerForm.name}
                    onChange={handleVolunteerChange}
                    placeholder="Your name"
                    className="bg-background border-border"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={volunteerForm.email}
                    onChange={handleVolunteerChange}
                    placeholder="email@example.com"
                    className="bg-background border-border"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  Phone Number
                </label>
                <Input
                  type="tel"
                  name="phone"
                  value={volunteerForm.phone}
                  onChange={handleVolunteerChange}
                  placeholder="(555) 555-5555"
                  className="bg-background border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  Area of Interest
                </label>
                <Input
                  name="interest"
                  value={volunteerForm.interest}
                  onChange={handleVolunteerChange}
                  placeholder="e.g., Coaching, Event Support, Marketing, etc."
                  className="bg-background border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  Relevant Experience
                </label>
                <Textarea
                  name="experience"
                  value={volunteerForm.experience}
                  onChange={handleVolunteerChange}
                  placeholder="Tell us about your background and why you want to get involved..."
                  className="bg-background border-border min-h-[120px]"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold"
              >
                Submit Interest Form
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Connect;
