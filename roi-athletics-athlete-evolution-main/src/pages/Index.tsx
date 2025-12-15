import { Link } from "react-router-dom";
import { ArrowRight, Target, Users, Trophy, BookOpen, Handshake, DollarSign, Swords } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import heroImage from "@/assets/hero-athlete.jpg";

const pillars = [
  { icon: BookOpen, title: "Education", description: "Academic excellence alongside athletic development" },
  { icon: Handshake, title: "Connections & Communication", description: "Building relationships that last a lifetime" },
  { icon: DollarSign, title: "Financial Literacy", description: "Preparing athletes for success beyond the field" },
  { icon: Swords, title: "Competition", description: "Elite training through competitive environments" },
];

const programs = [
  { title: "Position Training", description: "QB, WR, DB, and more with personalized coaching" },
  { title: "Speed & Agility", description: "Explosive performance training for all positions" },
  { title: "7v7 Teams", description: "High-level competition for middle and high school athletes" },
];

const testimonials = [
  {
    quote: "ROI Athletics changed my son's entire approach to the game. The mentorship goes way beyond football.",
    author: "Marcus Williams",
    role: "Parent",
  },
  {
    quote: "The coaches here truly invest in you as a person. I wouldn't be where I am without ROI.",
    author: "DeShawn Carter",
    role: "College Athlete, Class of 2023",
  },
  {
    quote: "Faith, discipline, and hard work — that's what ROI is about. It's a family.",
    author: "Jaylen Thompson",
    role: "High School Senior",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            One Great Year<br />
            <span className="text-secondary">Can Change Your Life</span>
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/80 max-w-3xl mx-auto mb-10">
            ROI Athletics develops athletes physically, mentally, and spiritually through elite training, mentorship, and competition.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold text-lg px-8">
                Train With Us
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link to="/programs">
              <Button size="lg" className="bg-primary-foreground/10 border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 font-semibold text-lg px-8">
                Explore Programs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Return On <span className="text-secondary">Investment</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              At ROI Athletics, we believe that investing in young athletes goes beyond the field. 
              Our mission is to develop well-rounded individuals through faith, discipline, effort, and commitment.
            </p>
          </div>

          {/* Four Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, index) => (
              <Card key={index} className="bg-card border-border hover:border-secondary/50 transition-colors">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <pillar.icon className="text-secondary" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-2">{pillar.title}</h3>
                  <p className="text-muted-foreground">{pillar.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary-foreground mb-4">Our Programs</h2>
            <p className="text-primary-foreground/70 text-lg">Elite training for every level</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {programs.map((program, index) => (
              <div key={index} className="bg-primary-foreground/5 border border-primary-foreground/10 p-8 hover:border-secondary/50 transition-colors">
                <h3 className="text-2xl font-semibold text-primary-foreground mb-3">{program.title}</h3>
                <p className="text-primary-foreground/70">{program.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/programs">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold">
                View All Programs
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">What Athletes Say</h2>
            <p className="text-muted-foreground text-lg">Hear from our ROI family</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card border-border">
                <CardContent className="p-8">
                  <div className="text-secondary text-5xl font-serif mb-4">"</div>
                  <p className="text-card-foreground mb-6 italic">{testimonial.quote}</p>
                  <div>
                    <p className="font-semibold text-card-foreground">{testimonial.author}</p>
                    <p className="text-muted-foreground text-sm">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/testimonials">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold">
                Read More Stories
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-secondary-foreground mb-6">Ready to Invest in Your Future?</h2>
          <p className="text-secondary-foreground/80 text-lg max-w-2xl mx-auto mb-10">
            Join the ROI Athletics family and take the first step toward becoming the best version of yourself — on and off the field.
          </p>
          <Link to="/signup">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-lg px-10">
              Get Started Today
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
