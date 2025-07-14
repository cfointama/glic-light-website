import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Users, Car, Coffee, Heart } from "lucide-react";

const PlanVisit = () => {
  const serviceInfo = [
    {
      title: "Sunday Morning Worship",
      time: "10:00 AM - 11:30 AM",
      description: "Join us for inspiring worship, powerful preaching, and community fellowship",
      audience: "All Ages Welcome"
    },
    {
      title: "Children's Church",
      time: "10:00 AM - 11:30 AM",
      description: "Age-appropriate worship and teaching for kids during the main service",
      audience: "Ages 3-12"
    },
    {
      title: "Sunday Evening Service",
      time: "6:00 PM - 7:30 PM",
      description: "Intimate worship and in-depth Bible study in a smaller setting",
      audience: "All Ages Welcome"
    }
  ];

  const whatToExpect = [
    {
      icon: Heart,
      title: "Warm Welcome",
      description: "Our greeting team will welcome you with a smile and help you find your way."
    },
    {
      icon: Coffee,
      title: "Coffee & Connection",
      description: "Enjoy complimentary coffee and light refreshments before and after service."
    },
    {
      icon: Users,
      title: "Vibrant Worship",
      description: "Experience contemporary worship music that lifts your spirit and honors God."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="hero-gradient text-white py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Plan Your Visit</h1>
            <p className="text-xl md:text-2xl opacity-90">
              We're excited to welcome you to our church family this Sunday!
            </p>
          </div>
        </section>

        {/* Welcome Message */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-8">
              <Heart className="h-8 w-8 text-primary-foreground" />
            </div>
            <h2 className="text-4xl font-bold mb-6 text-foreground">You Belong Here</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Whether you're exploring faith for the first time, returning to church after some time away, 
              or looking for a new church home, we're honored that you're considering visiting us. 
              Our church family is ready to welcome you with open arms.
            </p>
            <Badge className="bg-primary text-primary-foreground text-lg px-4 py-2">
              First-Time Visitor? We Have a Special Gift for You!
            </Badge>
          </div>
        </section>

        {/* Service Times */}
        <section className="py-20 spiritual-gradient">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Service Times</h2>
              <p className="text-xl text-muted-foreground">
                Choose the service that works best for you and your family
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {serviceInfo.map((service, index) => (
                <Card key={index} className="spiritual-card">
                  <CardHeader>
                    <CardTitle className="text-xl text-center">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                      <Clock className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <div className="text-2xl font-bold text-primary mb-4">{service.time}</div>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <Badge variant="secondary">{service.audience}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* What to Expect */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">What to Expect</h2>
              <p className="text-xl text-muted-foreground">
                Here's what you can look forward to during your visit
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {whatToExpect.map((item, index) => (
                <Card key={index} className="spiritual-card text-center">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                      <item.icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-4 text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Practical Information */}
        <section className="py-20 spiritual-gradient">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Practical Information</h2>
              <p className="text-xl text-muted-foreground">
                Everything you need to know for a smooth visit
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="spiritual-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <MapPin className="h-6 w-6 text-primary" />
                    Location & Parking
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Address</h4>
                    <p className="text-muted-foreground">123 Faith Avenue, City, State 12345</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Parking</h4>
                    <p className="text-muted-foreground">
                      Free parking is available in our main lot and on surrounding streets. 
                      Handicap accessible spaces are available near the main entrance.
                    </p>
                  </div>
                  <Button variant="outline" className="w-full">
                    Get Directions
                  </Button>
                </CardContent>
              </Card>

              <Card className="spiritual-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Users className="h-6 w-6 text-primary" />
                    Dress Code & Atmosphere
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">What to Wear</h4>
                    <p className="text-muted-foreground">
                      Come as you are! We have people in everything from jeans to suits. 
                      Comfort is key - we want you to focus on worship, not your wardrobe.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Atmosphere</h4>
                    <p className="text-muted-foreground">
                      Our services are welcoming, contemporary, and filled with joy. 
                      Expect uplifting music, practical teaching, and genuine community.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Family Information */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Families Welcome</h2>
              <p className="text-xl text-muted-foreground">
                We love families and have programs designed for every age
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="spiritual-card text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">👶</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">Nursery</h3>
                  <p className="text-sm text-muted-foreground">Ages 6 months - 2 years</p>
                  <p className="text-sm text-muted-foreground mt-2">Safe, loving care during service</p>
                </CardContent>
              </Card>

              <Card className="spiritual-card text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🧒</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">Kids Church</h3>
                  <p className="text-sm text-muted-foreground">Ages 3-12 years</p>
                  <p className="text-sm text-muted-foreground mt-2">Fun, age-appropriate worship</p>
                </CardContent>
              </Card>

              <Card className="spiritual-card text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">👦</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">Youth</h3>
                  <p className="text-sm text-muted-foreground">Ages 13-18 years</p>
                  <p className="text-sm text-muted-foreground mt-2">Friday nights & special events</p>
                </CardContent>
              </Card>

              <Card className="spiritual-card text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">👨‍👩‍👧‍👦</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">Family</h3>
                  <p className="text-sm text-muted-foreground">All families</p>
                  <p className="text-sm text-muted-foreground mt-2">Special family events monthly</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact & Next Steps */}
        <section className="py-20 spiritual-gradient">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6 text-foreground">Ready to Visit?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              We can't wait to meet you this Sunday! If you have any questions or would like 
              someone to meet you when you arrive, please let us know.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
              <Button className="divine-button">
                Let Us Know You're Coming
              </Button>
              <Button variant="outline">
                Ask a Question
              </Button>
            </div>
            
            <Card className="spiritual-card max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-foreground">Need Help Finding Us?</h3>
                <p className="text-muted-foreground mb-6">
                  Call or text us at (555) 123-4567 and we'll be happy to help with directions 
                  or answer any questions about your visit.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="outline" className="flex-1">
                    Call (555) 123-4567
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Text Us on WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PlanVisit;