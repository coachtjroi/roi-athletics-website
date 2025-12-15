import { Star, GraduationCap, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";

const testimonials = [
  {
    quote: "ROI Athletics changed my son's entire approach to the game. The mentorship goes way beyond football. Coach TJ has been instrumental in helping him become a better young man.",
    author: "Marcus Williams",
    role: "Parent",
    highlight: false,
  },
  {
    quote: "The coaches here truly invest in you as a person. I wouldn't be where I am without ROI. They helped me get recruited and prepared me for the college game.",
    author: "DeShawn Carter",
    role: "University of Nebraska, Class of 2023",
    highlight: true,
  },
  {
    quote: "Faith, discipline, and hard work — that's what ROI is about. It's a family. The relationships I've built here will last a lifetime.",
    author: "Jaylen Thompson",
    role: "High School Senior",
    highlight: false,
  },
  {
    quote: "As a parent, finding a program that develops character alongside athletic skills is invaluable. ROI Athletics delivers on both fronts.",
    author: "Lisa Anderson",
    role: "Parent",
    highlight: false,
  },
  {
    quote: "The 7v7 competition prepared me for Friday nights like nothing else. Going against top talent every week made the game slow down for me.",
    author: "Tre'von Mitchell",
    role: "College Commit, Class of 2024",
    highlight: true,
  },
  {
    quote: "Coach TJ believed in me when I didn't believe in myself. He pushed me to be better and never let me settle. That's what sets ROI apart.",
    author: "Anthony Davis Jr.",
    role: "D1 Scholarship Recipient",
    highlight: true,
  },
  {
    quote: "My daughter has grown so much through the girls program. She's not just a better athlete — she's more confident, more disciplined, and more focused.",
    author: "Michelle Roberts",
    role: "Parent",
    highlight: false,
  },
  {
    quote: "The skills training is elite level. The attention to detail on footwork, technique, and film study really separates ROI from other programs.",
    author: "Kevin Johnson",
    role: "High School Junior, QB",
    highlight: false,
  },
];

const collegeCommits = [
  { name: "DeShawn Carter", school: "University of Nebraska", year: "2023" },
  { name: "Tre'von Mitchell", school: "Iowa State", year: "2024" },
  { name: "Anthony Davis Jr.", school: "Kansas State", year: "2023" },
  { name: "Marcus Williams Jr.", school: "Missouri", year: "2024" },
  { name: "Jordan Smith", school: "Nebraska-Kearney", year: "2023" },
  { name: "Chris Thompson", school: "North Dakota State", year: "2024" },
];

const Testimonials = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-primary-foreground mb-6">Success Stories</h1>
            <p className="text-xl text-primary-foreground/80">
              Hear from the athletes, parents, and families who have experienced the ROI difference.
            </p>
          </div>
        </div>
      </section>

      {/* College Commits */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-4 mb-8">
            <GraduationCap className="text-secondary-foreground" size={32} />
            <h2 className="text-3xl font-bold text-secondary-foreground">College Commits</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {collegeCommits.map((commit, index) => (
              <div key={index} className="bg-secondary-foreground/10 px-6 py-3">
                <p className="font-semibold text-secondary-foreground">{commit.name}</p>
                <p className="text-sm text-secondary-foreground/80">{commit.school} • {commit.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">What Our Family Says</h2>
            <p className="text-muted-foreground text-lg">Real stories from real people</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className={`border-border hover:border-secondary/50 transition-colors ${
                  testimonial.highlight ? "bg-primary text-primary-foreground" : "bg-card"
                }`}
              >
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={testimonial.highlight ? "text-secondary fill-secondary" : "text-secondary fill-secondary"} 
                      />
                    ))}
                  </div>
                  <div className={`text-5xl font-serif mb-4 ${testimonial.highlight ? "text-secondary" : "text-secondary"}`}>
                    "
                  </div>
                  <p className={`mb-6 italic ${testimonial.highlight ? "text-primary-foreground" : "text-card-foreground"}`}>
                    {testimonial.quote}
                  </p>
                  <div className="flex items-center gap-3">
                    {testimonial.highlight && (
                      <Trophy className="text-secondary" size={20} />
                    )}
                    <div>
                      <p className={`font-semibold ${testimonial.highlight ? "text-primary-foreground" : "text-card-foreground"}`}>
                        {testimonial.author}
                      </p>
                      <p className={`text-sm ${testimonial.highlight ? "text-secondary" : "text-muted-foreground"}`}>
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Share Your Story */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-card-foreground mb-6">Share Your Story</h2>
            <p className="text-muted-foreground text-lg mb-8">
              Have you or your athlete been impacted by ROI Athletics? We'd love to hear your story and share it with our community.
            </p>
            <a 
              href="/contact" 
              className="inline-flex items-center justify-center px-8 py-3 bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Testimonials;
