import { Users, Target, Eye, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";

const About = () => {
  const founders = [
    {
      name: "Sarah Johnson",
      role: "Co-Founder & CEO",
      bio: "A coffee enthusiast with 15 years in the industry, Sarah started her journey as a barista and worked her way up to become a certified Q Grader.",
      image: "/api/placeholder/300/300"
    },
    {
      name: "Marcus Chen",
      role: "Co-Founder & Head Roaster",
      bio: "Marcus brings expertise in coffee roasting and supply chain management, ensuring we source the finest beans from sustainable farms worldwide.",
      image: "/api/placeholder/300/300"
    }
  ];

  const values = [
    {
      icon: <Target className="h-8 w-8 text-accent" />,
      title: "Our Mission",
      description: "To provide exceptional coffee experiences that bring people together, supporting sustainable farming practices and creating meaningful connections one cup at a time."
    },
    {
      icon: <Eye className="h-8 w-8 text-accent" />,
      title: "Our Vision",
      description: "To be the leading coffee company that champions quality, sustainability, and community, inspiring coffee lovers to discover the perfect first sip every day."
    },
    {
      icon: <Award className="h-8 w-8 text-accent" />,
      title: "Our Values",
      description: "Quality, sustainability, community, and innovation guide everything we do. We believe in ethical sourcing, environmental responsibility, and exceptional customer service."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            About First Sip Coffee
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Founded in 2015, First Sip Coffee began as a small roastery with a big dream: 
            to share the world's finest coffee with passionate coffee lovers. Today, we're 
            proud to serve communities across the country with our commitment to quality, 
            sustainability, and exceptional taste.
          </p>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-20 animate-slide-in">
          {values.map((value, index) => (
            <Card key={index} className="text-center p-8 hover:shadow-lg transition-all duration-300 hover:scale-105 border-border/50">
              <CardHeader className="pb-4">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <CardTitle className="text-xl font-serif">{value.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {value.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Founders Section */}
        <section className="mb-20 animate-bounce-in">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground text-center mb-12">
            Meet Our Founders
          </h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {founders.map((founder, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50">
                <div className="aspect-square bg-gradient-coffee flex items-center justify-center">
                  <Users className="h-24 w-24 text-white/30" />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl font-serif">{founder.name}</CardTitle>
                  <CardDescription className="text-accent font-medium">
                    {founder.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {founder.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Coffee Video Section */}
        <section className="text-center animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-8">
            The Art of Coffee Making
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="aspect-video bg-gradient-coffee rounded-xl flex items-center justify-center shadow-2xl">
              <div className="text-center text-white">
                <div className="text-8xl mb-4 opacity-30">▶</div>
                <h3 className="text-2xl font-serif mb-2">Coffee Brewing Masterclass</h3>
                <p className="text-lg opacity-80">
                  Discover the secrets behind the perfect cup
                </p>
              </div>
            </div>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              Watch our master roasters and baristas demonstrate the artistry and precision 
              that goes into every cup of First Sip Coffee. From bean selection to the final pour, 
              experience the passion behind our craft.
            </p>
          </div>
        </section>

        {/* Company Stats */}
        <section className="mt-20 animate-slide-in">
          <div className="bg-primary/5 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-serif font-bold text-foreground text-center mb-12">
              Our Impact
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Coffee Varieties</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">15</div>
                <div className="text-muted-foreground">Partner Farms</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">10K+</div>
                <div className="text-muted-foreground">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">8</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;