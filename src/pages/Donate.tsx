import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Gift, Users, Church } from "lucide-react";

const Donate = () => {
  const donationOptions = [
    {
      title: "Tithes & Offerings",
      description: "Support the ongoing ministry and operations of our church",
      icon: Church,
      suggested: [50, 100, 200, 500],
      color: "primary"
    },
    {
      title: "Missions & Outreach",
      description: "Help us spread the Gospel and serve communities worldwide",
      icon: Users,
      suggested: [25, 75, 150, 300],
      color: "secondary"
    },
    {
      title: "Building Fund",
      description: "Contribute to our church facility improvements and expansion",
      icon: Gift,
      suggested: [100, 250, 500, 1000],
      color: "accent"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="hero-gradient text-white py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Give</h1>
            <p className="text-xl md:text-2xl opacity-90">
              Partner with us in advancing God's kingdom through your generous giving
            </p>
          </div>
        </section>

        {/* Giving Introduction */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-8">
              <Heart className="h-8 w-8 text-primary-foreground" />
            </div>
            <h2 className="text-4xl font-bold mb-6 text-foreground">Giving from the Heart</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              "Each of you should give what you have decided in your heart to give, not reluctantly 
              or under compulsion, for God loves a cheerful giver." - 2 Corinthians 9:7
            </p>
          </div>
        </section>

        {/* Donation Options */}
        <section className="py-20 spiritual-gradient">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Ways to Give</h2>
              <p className="text-xl text-muted-foreground">
                Choose how you'd like to support our ministry
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {donationOptions.map((option, index) => (
                <Card key={index} className="spiritual-card">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <option.icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-xl">{option.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-6">{option.description}</p>
                    
                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {option.suggested.map((amount) => (
                        <Button key={amount} variant="outline" size="sm">
                          ${amount}
                        </Button>
                      ))}
                    </div>
                    
                    <Button className="divine-button w-full">
                      Give Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Secure Giving Options</h2>
              <p className="text-xl text-muted-foreground">
                We offer multiple secure ways for you to give
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="spiritual-card">
                <CardHeader>
                  <CardTitle className="text-center">Online Giving</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-xl text-primary-foreground">💳</span>
                    </div>
                    <p className="text-muted-foreground mb-6">
                      Give securely online using your credit card, debit card, or bank account
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    <Button className="divine-button w-full">
                      Give with PayPal
                    </Button>
                    <Button variant="outline" className="w-full">
                      Give with Stripe
                    </Button>
                  </div>
                  
                  <div className="text-center">
                    <Badge variant="secondary">Secure & Encrypted</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="spiritual-card">
                <CardHeader>
                  <CardTitle className="text-center">Other Ways to Give</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-accent rounded-lg">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-sm text-primary-foreground">💰</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">In-Person</h4>
                        <p className="text-sm text-muted-foreground">During Sunday service offering</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 bg-accent rounded-lg">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-sm text-primary-foreground">✉️</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">By Mail</h4>
                        <p className="text-sm text-muted-foreground">Send checks to church address</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 bg-accent rounded-lg">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-sm text-primary-foreground">🏦</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">Bank Transfer</h4>
                        <p className="text-sm text-muted-foreground">Direct bank-to-bank transfer</p>
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    Get Transfer Details
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Recurring Giving */}
        <section className="py-20 spiritual-gradient">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-primary text-primary-foreground">Recurring Giving</Badge>
                <h2 className="text-4xl font-bold mb-6 text-foreground">Set Up Automatic Giving</h2>
                <p className="text-xl text-muted-foreground mb-8">
                  Make giving a regular part of your spiritual discipline with automated recurring donations. 
                  You can adjust or cancel anytime.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-xs text-primary-foreground">✓</span>
                    </div>
                    <span className="text-muted-foreground">Consistent and faithful giving</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-xs text-primary-foreground">✓</span>
                    </div>
                    <span className="text-muted-foreground">Secure and reliable</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-xs text-primary-foreground">✓</span>
                    </div>
                    <span className="text-muted-foreground">Easy to manage online</span>
                  </div>
                </div>
                
                <Button className="divine-button">
                  Set Up Recurring Gift
                </Button>
              </div>

              <Card className="spiritual-card">
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <Gift className="h-10 w-10 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Faithful Stewardship</h3>
                  <p className="text-muted-foreground mb-6">
                    "Honor the Lord with your wealth, with the firstfruits of all your crops; 
                    then your barns will be filled to overflowing." - Proverbs 3:9-10
                  </p>
                  <Badge variant="outline">Building God's Kingdom Together</Badge>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Your Impact</h2>
              <p className="text-xl text-muted-foreground">
                See how your generosity makes a difference in our community and beyond
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <Card className="spiritual-card text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">500+</div>
                  <p className="text-muted-foreground">Lives Impacted Monthly</p>
                </CardContent>
              </Card>
              
              <Card className="spiritual-card text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">12</div>
                  <p className="text-muted-foreground">Mission Trips Supported</p>
                </CardContent>
              </Card>
              
              <Card className="spiritual-card text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">50+</div>
                  <p className="text-muted-foreground">Families Assisted</p>
                </CardContent>
              </Card>
              
              <Card className="spiritual-card text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">100%</div>
                  <p className="text-muted-foreground">Transparency Promise</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Donate;