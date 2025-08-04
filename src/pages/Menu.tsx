import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";

const Menu = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Coffee" },
    { id: "espresso", name: "Espresso" },
    { id: "latte", name: "Latte" },
    { id: "cold", name: "Cold Coffee" },
    { id: "specialty", name: "Specialty" }
  ];

  const coffeeProducts = [
    {
      id: 1,
      name: "Classic Espresso",
      description: "Rich, bold shot of premium coffee beans",
      price: "$3.50",
      category: "espresso",
      image: "/api/placeholder/300/200",
      strength: "Strong",
      size: "2oz"
    },
    {
      id: 2,
      name: "Vanilla Latte",
      description: "Smooth espresso with steamed milk and vanilla syrup",
      price: "$4.75",
      category: "latte",
      image: "/api/placeholder/300/200",
      strength: "Medium",
      size: "12oz"
    },
    {
      id: 3,
      name: "Caramel Macchiato",
      description: "Espresso with steamed milk, vanilla, and caramel drizzle",
      price: "$5.25",
      category: "specialty",
      image: "/api/placeholder/300/200",
      strength: "Medium",
      size: "12oz"
    },
    {
      id: 4,
      name: "Cold Brew",
      description: "Smooth, refreshing cold-steeped coffee",
      price: "$4.00",
      category: "cold",
      image: "/api/placeholder/300/200",
      strength: "Medium",
      size: "16oz"
    },
    {
      id: 5,
      name: "Cappuccino",
      description: "Perfect balance of espresso, steamed milk, and foam",
      price: "$4.50",
      category: "espresso",
      image: "/api/placeholder/300/200",
      strength: "Strong",
      size: "8oz"
    },
    {
      id: 6,
      name: "Iced Mocha",
      description: "Rich chocolate and espresso over ice with whipped cream",
      price: "$5.50",
      category: "cold",
      image: "/api/placeholder/300/200",
      strength: "Medium",
      size: "16oz"
    },
    {
      id: 7,
      name: "Hazelnut Latte",
      description: "Creamy latte with aromatic hazelnut flavor",
      price: "$4.95",
      category: "latte",
      image: "/api/placeholder/300/200",
      strength: "Medium",
      size: "12oz"
    },
    {
      id: 8,
      name: "Signature Blend",
      description: "Our exclusive house blend with notes of chocolate and nuts",
      price: "$6.00",
      category: "specialty",
      image: "/api/placeholder/300/200",
      strength: "Strong",
      size: "12oz"
    }
  ];

  const filteredProducts = coffeeProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case "Strong": return "bg-red-100 text-red-800";
      case "Medium": return "bg-yellow-100 text-yellow-800";
      case "Mild": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Our Coffee Menu
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated selection of premium coffee beverages, 
            each crafted with the finest beans and expert technique.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4 animate-slide-in">
          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search coffee..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={`${
                  selectedCategory === category.id
                    ? "bg-primary text-primary-foreground"
                    : "border-primary/20 text-foreground hover:bg-primary/10"
                }`}
              >
                <Filter className="mr-2 h-4 w-4" />
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-bounce-in">
          {filteredProducts.map((product, index) => (
            <Card key={product.id} className="hover:shadow-lg transition-all duration-300 hover:scale-105 border-border/50">
              <div className="aspect-video bg-gradient-coffee rounded-t-lg flex items-center justify-center">
                <div className="text-6xl opacity-20">☕</div>
              </div>
              
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-lg font-serif">{product.name}</CardTitle>
                  <span className="text-xl font-bold text-primary">{product.price}</span>
                </div>
                <CardDescription className="text-sm">
                  {product.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className={getStrengthColor(product.strength)}>
                    {product.strength}
                  </Badge>
                  <Badge variant="outline">
                    {product.size}
                  </Badge>
                </div>
                
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No results message */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4 opacity-20">☕</div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No coffee found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;