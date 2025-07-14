import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="hero-gradient text-white py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl md:text-2xl opacity-90">
              We'd love to hear from you and help you connect with our church family
            </p>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-6 text-foreground">Get In Touch</h2>
                  <p className="text-muted-foreground text-lg">
                    Whether you're new to our church, have questions about faith, or need prayer, 
                    we're here for you. Reach out to us using any of the methods below.
                  </p>
                </div>

                <div className="space-y-6">
                  <Card className="spiritual-card">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                          <MapPin className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">Address</h3>
                          <p className="text-muted-foreground">7221 American Way<br />Dallas, TX 75237</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="spiritual-card">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                          <Phone className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">Phone</h3>
                          <p className="text-muted-foreground">(682) 777-3470<br />(972) 607-5234</p>
                          <a 
                            href="https://wa.me/16827773470" 
                            className="text-primary hover:underline flex items-center gap-1 mt-1"
                          >
                            <MessageSquare className="h-4 w-4" />
                            WhatsApp
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="spiritual-card">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                          <Mail className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">Email</h3>
                          <p className="text-muted-foreground">info@globallightchurch.org</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="spiritual-card">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                          <Clock className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">Office Hours</h3>
                          <div className="text-muted-foreground">
                            <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
                            <p>Saturday: 10:00 AM - 2:00 PM</p>
                            <p>Sunday: Before & After Services</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Contact Form */}
              <Card className="spiritual-card">
                <CardHeader>
                  <CardTitle className="text-2xl">Send us a Message</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="Your first name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Your last name" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone (Optional)</Label>
                    <Input id="phone" type="tel" placeholder="(555) 123-4567" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="How can we help you?" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us how we can serve you..." 
                      className="min-h-[120px]"
                    />
                  </div>
                  
                  <Button className="divine-button w-full">
                    Send Message
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 spiritual-gradient">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Visit Us</h2>
              <p className="text-xl text-muted-foreground">
                Find us in the heart of the community
              </p>
            </div>

            <Card className="spiritual-card">
              <CardContent className="p-0">
                <div className="aspect-video w-full bg-muted rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-foreground mb-2">Interactive Map</h3>
                    <p className="text-muted-foreground">
                      7221 American Way, Dallas, TX 75237
                    </p>
                    <Button className="mt-4" variant="outline">
                      Open in Google Maps
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Need Immediate Help?</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="spiritual-card text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl">🙏</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-foreground">Prayer Request</h3>
                  <p className="text-muted-foreground mb-6">
                    Submit a prayer request and our prayer team will lift you up.
                  </p>
                  <Button variant="outline" className="w-full">
                    Submit Prayer Request
                  </Button>
                </CardContent>
              </Card>

              <Card className="spiritual-card text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl">💬</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-foreground">Pastoral Care</h3>
                  <p className="text-muted-foreground mb-6">
                    Need to speak with a pastor? We're here to provide support.
                  </p>
                  <Button variant="outline" className="w-full">
                    Request Pastoral Care
                  </Button>
                </CardContent>
              </Card>

              <Card className="spiritual-card text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl">❓</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-foreground">Questions?</h3>
                  <p className="text-muted-foreground mb-6">
                    New to faith or have questions? We'd love to help you explore.
                  </p>
                  <Button variant="outline" className="w-full">
                    Ask a Question
                  </Button>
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

export default Contact;