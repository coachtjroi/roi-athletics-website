import { Link } from "react-router-dom";
import { Users, Zap, Trophy, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/Layout";

const positionTraining = [
  { position: "Quarterback", focus: "Footwork, arm mechanics, reading defenses, leadership" },
  { position: "Wide Receiver", focus: "Route running, catching technique, release moves, body control" },
  { position: "Defensive Back", focus: "Coverage technique, ball skills, hip fluidity, tackling" },
  { position: "Running Back", focus: "Vision, patience, burst, pass protection" },
  { position: "Linebacker", focus: "Gap integrity, pursuit angles, pass coverage, instincts" },
];

const teamPrograms = [
  {
    title: "High School 7v7 Team",
    age: "15-18",
    description: "Our flagship program featuring elite competition against top 7v7 teams across the region. Athletes develop in high-pressure situations while gaining exposure to college recruiters.",
    features: ["Tournament competition", "College exposure events", "Film review sessions", "Position-specific development"],
  },
  {
    title: "Junior Program (10U-14U)",
    age: "10-14",
    description: "Building the foundation for future success. Our junior program focuses on fundamentals, teamwork, and developing a love for the game while instilling core values.",
    features: ["Fundamentals-focused training", "Age-appropriate competition", "Character development", "Teamwork and sportsmanship"],
  },
  {
    title: "Girls Program",
    age: "All ages",
    description: "Expanding opportunities for female athletes in flag football and skills training. We're committed to growing women's football and providing elite training for female athletes.",
    features: ["Flag football competition", "Skills development", "Leadership training", "Community building"],
  },
];

const Programs = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-primary-foreground mb-6">Our Programs</h1>
            <p className="text-xl text-primary-foreground/80">
              Elite training for every level — from foundational skills to tournament competition.
            </p>
          </div>
        </div>
      </section>

      {/* Position Training */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Position-Specific Training</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Master your craft with focused training from experienced position coaches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {positionTraining.map((item, index) => (
              <Card key={index} className="bg-card border-border hover:border-secondary/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-xl text-card-foreground">{item.position}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.focus}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Speed & Agility */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1">
                <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                  <Zap className="text-secondary" size={40} />
                </div>
                <h2 className="text-4xl font-bold text-card-foreground mb-6">Speed & Agility Training</h2>
                <p className="text-muted-foreground text-lg mb-6">
                  Explosive performance training designed to make you faster, quicker, and more agile on the field. Our speed program combines cutting-edge techniques with proven fundamentals.
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-3">
                    <Star className="text-secondary" size={20} />
                    Linear speed development
                  </li>
                  <li className="flex items-center gap-3">
                    <Star className="text-secondary" size={20} />
                    Change of direction drills
                  </li>
                  <li className="flex items-center gap-3">
                    <Star className="text-secondary" size={20} />
                    Reaction time training
                  </li>
                  <li className="flex items-center gap-3">
                    <Star className="text-secondary" size={20} />
                    Sport-specific conditioning
                  </li>
                </ul>
              </div>
              <div className="flex-1">
                <div className="bg-primary/10 p-8 border border-border">
                  <h3 className="text-2xl font-semibold text-card-foreground mb-4">Session Details</h3>
                  <div className="space-y-4 text-muted-foreground">
                    <p><strong className="text-card-foreground">Duration:</strong> 60-90 minutes</p>
                    <p><strong className="text-card-foreground">Frequency:</strong> 2-3x per week recommended</p>
                    <p><strong className="text-card-foreground">Group Size:</strong> Small groups for personalized attention</p>
                    <p><strong className="text-card-foreground">Location:</strong> Festersen Park & Kathy Lund Park</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7v7 Teams */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary-foreground mb-4">7v7 Team Programs</h2>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
              Competitive team environments that prepare athletes for the next level.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {teamPrograms.map((program, index) => (
              <div key={index} className="bg-primary-foreground/5 border border-primary-foreground/10 p-8 hover:border-secondary/50 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <Trophy className="text-secondary" size={28} />
                  <span className="text-secondary font-semibold">Ages {program.age}</span>
                </div>
                <h3 className="text-2xl font-bold text-primary-foreground mb-4">{program.title}</h3>
                <p className="text-primary-foreground/70 mb-6">{program.description}</p>
                <ul className="space-y-2">
                  {program.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-primary-foreground/80">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-6">Ready to Get Started?</h2>
            <p className="text-muted-foreground text-lg mb-8">
              Contact us for current pricing and session schedules. We offer flexible options to fit your training goals and budget.
            </p>
            <Link to="/signup">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold">
                Sign Up Now
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Programs;
