import { ArrowRight, Coffee, Heart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import CoffeeCarousel from "@/components/CoffeeCarousel";
import Navigation from "@/components/Navigation";

const Home = () => {
  const features = [
    {
      icon: <Coffee className="h-8 w-8 text-accent" />,
      title: "Premium Quality",
      description: "Sourced from the finest coffee farms around the world",
    },
    {
      icon: <Heart className="h-8 w-8 text-accent" />,
      title: "Made with Love",
      description: "Every cup is crafted with passion and attention to detail",
    },
    {
      icon: <Star className="h-8 w-8 text-accent" />,
      title: "Expert Roasting",
      description: "Perfectly roasted to bring out the unique flavors",
    },
  ];

  return (
    <div className="min-h-screen bg-primary">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-Inter font-bold text-primary-foreground mb-6">
              First Sip Coffee
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Experience the perfect blend of tradition and innovation in every
              cup
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center font-Inter">
              <Link to="/menu">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-3"
                >
                  Explore Menu
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-white text-black hover:bg-primary-foreground hover:text-accent text-lg px-8 py-3"
                >
                  Our Story
                </Button>
              </Link>
            </div>
          </div>

          {/* Carousel */}
          <div className="mb-20 animate-slide-in">
            <CoffeeCarousel />
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 animate-bounce-in">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="p-8 font-Inter text-center bg-coffee-cream/10 border-coffee-light/20 hover:bg-coffee-cream/20 transition-all duration-300 hover:scale-105"
              >
                <div className="flex justify-center mb-4 font-Inter">
                  {feature.icon}
                </div>
                <h3 className="text-xl  font-semibold text-primary-foreground mb-3 font-Inter">
                  {feature.title}
                </h3>
                <p className="text-primary-foreground/70 font-Inter">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-warm">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-Inter font-bold text-foreground mb-6">
            Ready for Your First Sip?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto font-Inter">
            Join thousands of coffee lovers who start their day with our premium
            blends
          </p>
          <Link to="/signup">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-3 font-Inter"
            >
              Get Started
              <Coffee className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
      <a
        href="https://wa.me/919876543210" // Replace with your number
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 z-50"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/5/5e/WhatsApp_icon.png"
          alt="WhatsApp"
          className="h-12 w-12 bg-white rounded-lg hover:scale-110 transition-transform duration-300"
        />
      </a>
    </div>
  );
};

export default Home;
