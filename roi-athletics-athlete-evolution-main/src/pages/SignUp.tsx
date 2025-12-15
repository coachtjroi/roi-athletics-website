import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";

const SignUp = () => {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    athleteName: "",
    parentName: "",
    email: "",
    phone: "",
    age: "",
    position: "",
    currentSchool: "",
    program: "",
    goals: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.athleteName || !formData.email || !formData.phone || !formData.age || !formData.program) {
      toast({
        title: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    // Simulate form submission
    setIsSubmitted(true);
    toast({
      title: "Registration Submitted!",
      description: "We'll be in touch soon to discuss next steps.",
    });
  };

  if (isSubmitted) {
    return (
      <Layout>
        <section className="py-20 bg-background min-h-[80vh] flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="text-secondary" size={48} />
              </div>
              <h1 className="text-4xl font-bold text-foreground mb-4">You're In!</h1>
              <p className="text-muted-foreground text-lg mb-8">
                Thank you for your interest in ROI Athletics. Our team will review your information and reach out within 24-48 hours to discuss next steps.
              </p>
              <Button 
                onClick={() => setIsSubmitted(false)}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
              >
                Submit Another Registration
              </Button>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-primary-foreground mb-6">Join ROI Athletics</h1>
            <p className="text-xl text-primary-foreground/80">
              Take the first step toward becoming the best version of yourself — on and off the field.
            </p>
          </div>
        </div>
      </section>

      {/* Sign Up Form */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Athlete Name *
                  </label>
                  <Input
                    name="athleteName"
                    value={formData.athleteName}
                    onChange={handleChange}
                    placeholder="Full name"
                    className="bg-card border-border"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Parent/Guardian Name
                  </label>
                  <Input
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleChange}
                    placeholder="Parent/Guardian name"
                    className="bg-card border-border"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    className="bg-card border-border"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Phone Number *
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(555) 555-5555"
                    className="bg-card border-border"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Athlete Age *
                  </label>
                  <Input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Age"
                    min="8"
                    max="19"
                    className="bg-card border-border"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Primary Position
                  </label>
                  <Select onValueChange={(value) => handleSelectChange("position", value)}>
                    <SelectTrigger className="bg-card border-border">
                      <SelectValue placeholder="Select position" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="qb">Quarterback</SelectItem>
                      <SelectItem value="rb">Running Back</SelectItem>
                      <SelectItem value="wr">Wide Receiver</SelectItem>
                      <SelectItem value="te">Tight End</SelectItem>
                      <SelectItem value="ol">Offensive Line</SelectItem>
                      <SelectItem value="dl">Defensive Line</SelectItem>
                      <SelectItem value="lb">Linebacker</SelectItem>
                      <SelectItem value="db">Defensive Back</SelectItem>
                      <SelectItem value="ath">Athlete</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Current School
                </label>
                <Input
                  name="currentSchool"
                  value={formData.currentSchool}
                  onChange={handleChange}
                  placeholder="School name"
                  className="bg-card border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Program Interest *
                </label>
                <Select onValueChange={(value) => handleSelectChange("program", value)}>
                  <SelectTrigger className="bg-card border-border">
                    <SelectValue placeholder="Select program" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hs-7v7">High School 7v7 Team</SelectItem>
                    <SelectItem value="junior">Junior Program (10U-14U)</SelectItem>
                    <SelectItem value="girls">Girls Program</SelectItem>
                    <SelectItem value="position">Position Training Only</SelectItem>
                    <SelectItem value="speed">Speed & Agility Training</SelectItem>
                    <SelectItem value="all">All Programs (Undecided)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Goals & Additional Information
                </label>
                <Textarea
                  name="goals"
                  value={formData.goals}
                  onChange={handleChange}
                  placeholder="Tell us about your athletic goals, experience, and what you hope to achieve with ROI Athletics..."
                  className="bg-card border-border min-h-[120px]"
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold"
              >
                Submit Registration
                <Send className="ml-2" size={20} />
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SignUp;
