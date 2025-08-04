import { useState } from "react";
import { User, Mail, Phone, MapPin, Edit, Save, X, Coffee, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main St, Coffee City, CC 12345",
    memberSince: "January 2022",
    favoriteOrder: "Vanilla Latte with extra shot"
  });

  const [editData, setEditData] = useState(profileData);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
    toast({
      title: "Profile updated successfully!",
      description: "Your changes have been saved."
    });
  };

  const handleCancel = () => {
    setEditData(profileData);
    setIsEditing(false);
  };

  const orderHistory = [
    {
      id: "ORD-001",
      date: "2024-01-15",
      items: ["Vanilla Latte", "Blueberry Muffin"],
      total: "$8.50",
      status: "Completed"
    },
    {
      id: "ORD-002",
      date: "2024-01-12",
      items: ["Cappuccino", "Croissant"],
      total: "$7.25",
      status: "Completed"
    },
    {
      id: "ORD-003",
      date: "2024-01-10",
      items: ["Cold Brew", "Chocolate Chip Cookie"],
      total: "$6.75",
      status: "Completed"
    }
  ];

  const achievements = [
    { icon: <Coffee className="h-5 w-5" />, title: "Coffee Enthusiast", description: "50+ orders completed" },
    { icon: <Heart className="h-5 w-5" />, title: "Loyal Customer", description: "Member for 2+ years" },
    { icon: <Star className="h-5 w-5" />, title: "Early Bird", description: "10+ morning orders" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              My Profile
            </h1>
            <p className="text-lg text-muted-foreground">
              Manage your account and view your coffee journey with us
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Profile Information */}
            <div className="lg:col-span-2 space-y-6 animate-slide-in">
              <Card className="border-border/50">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-serif">Profile Information</CardTitle>
                    <CardDescription>Your personal details and preferences</CardDescription>
                  </div>
                  {!isEditing ? (
                    <Button 
                      variant="outline" 
                      onClick={() => setIsEditing(true)}
                      className="border-primary/20"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  ) : (
                    <div className="flex space-x-2">
                      <Button variant="outline" onClick={handleCancel} size="sm">
                        <X className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                      <Button onClick={handleSave} size="sm" className="bg-primary">
                        <Save className="h-4 w-4 mr-2" />
                        Save
                      </Button>
                    </div>
                  )}
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Full Name
                      </label>
                      {isEditing ? (
                        <Input
                          name="name"
                          value={editData.name}
                          onChange={handleInputChange}
                        />
                      ) : (
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span>{profileData.name}</span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Email Address
                      </label>
                      {isEditing ? (
                        <Input
                          name="email"
                          type="email"
                          value={editData.email}
                          onChange={handleInputChange}
                        />
                      ) : (
                        <div className="flex items-center space-x-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span>{profileData.email}</span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Phone Number
                      </label>
                      {isEditing ? (
                        <Input
                          name="phone"
                          value={editData.phone}
                          onChange={handleInputChange}
                        />
                      ) : (
                        <div className="flex items-center space-x-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{profileData.phone}</span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Address
                      </label>
                      {isEditing ? (
                        <Input
                          name="address"
                          value={editData.address}
                          onChange={handleInputChange}
                        />
                      ) : (
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{profileData.address}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Favorite Order
                    </label>
                    {isEditing ? (
                      <Input
                        name="favoriteOrder"
                        value={editData.favoriteOrder}
                        onChange={handleInputChange}
                      />
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Coffee className="h-4 w-4 text-muted-foreground" />
                        <span>{profileData.favoriteOrder}</span>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Member Since
                    </label>
                    <div className="flex items-center space-x-2">
                      <Star className="h-4 w-4 text-muted-foreground" />
                      <span>{profileData.memberSince}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Order History */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Order History</CardTitle>
                  <CardDescription>Your recent coffee orders</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {orderHistory.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border border-border/30 rounded-lg hover:bg-muted/30 transition-colors">
                        <div>
                          <div className="font-medium text-foreground">{order.id}</div>
                          <div className="text-sm text-muted-foreground">{order.date}</div>
                          <div className="text-sm text-muted-foreground">
                            {order.items.join(", ")}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-foreground">{order.total}</div>
                          <Badge variant="secondary" className="text-xs">
                            {order.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6 animate-bounce-in">
              {/* Profile Picture */}
              <Card className="text-center p-6 border-border/50">
                <div className="w-24 h-24 bg-gradient-coffee rounded-full mx-auto mb-4 flex items-center justify-center">
                  <User className="h-12 w-12 text-white" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  {profileData.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Coffee Enthusiast
                </p>
                <Button variant="outline" size="sm" className="border-primary/20">
                  Upload Photo
                </Button>
              </Card>

              {/* Achievements */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg font-serif">Achievements</CardTitle>
                  <CardDescription>Your coffee milestones</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                      <div className="text-accent">
                        {achievement.icon}
                      </div>
                      <div>
                        <div className="font-medium text-foreground text-sm">
                          {achievement.title}
                        </div>
                        <div className="text-muted-foreground text-xs">
                          {achievement.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg font-serif">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start border-primary/20">
                    <Coffee className="h-4 w-4 mr-2" />
                    Reorder Favorite
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-primary/20">
                    <Star className="h-4 w-4 mr-2" />
                    Rate Last Order
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-primary/20">
                    <Heart className="h-4 w-4 mr-2" />
                    View Rewards
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;