import { Heart, Target, Flame, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";

const coreValues = [
  { icon: Heart, title: "Faith", description: "We ground our athletes in faith, building character that transcends sports and guides them through life's challenges." },
  { icon: Target, title: "Discipline", description: "Success requires commitment to the process. We instill the discipline needed to achieve greatness in every area of life." },
  { icon: Flame, title: "Effort", description: "Maximum effort, every rep, every day. We believe that consistent hard work separates good from great." },
  { icon: Award, title: "Commitment", description: "We're committed to our athletes' long-term success, building relationships that last well beyond their playing days." },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-primary-foreground mb-6">About ROI Athletics</h1>
            <p className="text-xl text-primary-foreground/80">
              More than training — we're building leaders, champions, and men & women of character.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-8 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-lg leading-relaxed mb-6">
                ROI Athletics was founded with a simple but powerful vision: to create an environment where young athletes could develop not just their physical skills, but their character, faith, and future.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                Coach TJ Robertson, having experienced firsthand the transformative power of mentorship in sports, recognized that too many talented athletes were slipping through the cracks — not because of lack of ability, but because they lacked guidance, structure, and someone who believed in them.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                ROI — Return On Investment — represents our core philosophy. When you invest in your development with us, you're not just improving your 40-time or route-running. You're investing in education, building connections, learning financial literacy, and competing at the highest level. These are the returns that last a lifetime.
              </p>
              <p className="text-lg leading-relaxed">
                Today, ROI Athletics has grown into a community of athletes, coaches, and families united by a common goal: to see our young people succeed in everything they pursue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-card-foreground mb-8">Our Mission</h2>
            <p className="text-2xl text-muted-foreground leading-relaxed font-light italic">
              "To develop the complete athlete — physically, mentally, and spiritually — through elite training, authentic mentorship, and meaningful competition, preparing young men and women for success on the field and in life."
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {coreValues.map((value, index) => (
              <Card key={index} className="bg-card border-border hover:border-secondary/50 transition-colors">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <value.icon className="text-secondary" size={28} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold text-card-foreground mb-2">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Coach TJ Bio */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-primary-foreground mb-12 text-center">Meet the Founder</h2>
            <div className="bg-primary-foreground/5 border border-primary-foreground/10 p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-48 h-48 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-6xl font-bold text-secondary">TJ</span>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-primary-foreground mb-2">Coach TJ Robertson</h3>
                  <p className="text-secondary font-semibold mb-4">Founder & Head Coach</p>
                  <p className="text-primary-foreground/80 leading-relaxed mb-4">
                    Coach TJ brings over a decade of experience in athlete development, combining elite football knowledge with a passion for mentoring young people. His coaching philosophy centers on building relationships and developing the whole athlete.
                  </p>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    A former collegiate athlete himself, Coach TJ understands the challenges and opportunities that come with pursuing athletic excellence. He founded ROI Athletics to provide the guidance and support he wished he had growing up.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
