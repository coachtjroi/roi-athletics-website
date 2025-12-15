import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";

const coaches = [
  {
    name: "Coach TJ Robertson",
    role: "Founder & Head Coach",
    initials: "TJ",
    bio: "Over a decade of experience in athlete development. Former collegiate athlete with a passion for mentoring young people and building character through sports.",
    specialties: ["Program Development", "Quarterback Training", "Leadership"],
  },
  {
    name: "Coach Marcus Johnson",
    role: "Wide Receiver Coach",
    initials: "MJ",
    bio: "Former Division I wide receiver with 8 years of coaching experience. Known for developing elite route runners and helping athletes earn college scholarships.",
    specialties: ["Route Running", "Catching Technique", "Release Moves"],
  },
  {
    name: "Coach David Williams",
    role: "Defensive Backs Coach",
    initials: "DW",
    bio: "Played professionally for 3 years before transitioning to coaching. Brings real-world experience and technical expertise to develop lockdown corners and ball-hawking safeties.",
    specialties: ["Coverage Technique", "Ball Skills", "Film Study"],
  },
  {
    name: "Coach Anthony Davis",
    role: "Speed & Agility Coach",
    initials: "AD",
    bio: "Certified strength and conditioning specialist with a background in track and field. Helps athletes unlock their explosive potential through science-based training.",
    specialties: ["Speed Development", "Agility Training", "Athletic Performance"],
  },
  {
    name: "Coach Sarah Mitchell",
    role: "Girls Program Director",
    initials: "SM",
    bio: "Pioneer in women's football with experience coaching at multiple levels. Dedicated to growing opportunities for female athletes and developing the next generation of leaders.",
    specialties: ["Flag Football", "Skills Development", "Team Building"],
  },
  {
    name: "Coach James Thompson",
    role: "Junior Program Coordinator",
    initials: "JT",
    bio: "Specializes in youth development with a focus on building fundamentals and fostering a love for the game. Creates positive, encouraging environments for young athletes.",
    specialties: ["Youth Development", "Fundamentals", "Character Building"],
  },
];

const Coaches = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-primary-foreground mb-6">Meet the Coaches</h1>
            <p className="text-xl text-primary-foreground/80">
              Our experienced coaching staff is dedicated to developing athletes both on and off the field.
            </p>
          </div>
        </div>
      </section>

      {/* Coaches Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {coaches.map((coach, index) => (
              <Card key={index} className="bg-card border-border hover:border-secondary/50 transition-colors overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-primary p-8 text-center">
                    <div className="w-24 h-24 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl font-bold text-secondary">{coach.initials}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-primary-foreground">{coach.name}</h3>
                    <p className="text-secondary font-semibold">{coach.role}</p>
                  </div>
                  <div className="p-6">
                    <p className="text-muted-foreground mb-4">{coach.bio}</p>
                    <div>
                      <p className="text-sm font-semibold text-card-foreground mb-2">Specialties:</p>
                      <div className="flex flex-wrap gap-2">
                        {coach.specialties.map((specialty, i) => (
                          <span 
                            key={i} 
                            className="text-xs bg-secondary/10 text-secondary px-3 py-1 rounded-full"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join the Team */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-card-foreground mb-6">Join Our Team</h2>
            <p className="text-muted-foreground text-lg mb-8">
              We're always looking for passionate coaches and mentors who share our vision for athlete development. 
              If you have experience and a heart for helping young people succeed, we'd love to hear from you.
            </p>
            <a 
              href="/connect" 
              className="inline-flex items-center justify-center px-8 py-3 bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold transition-colors"
            >
              Apply to Coach
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Coaches;
