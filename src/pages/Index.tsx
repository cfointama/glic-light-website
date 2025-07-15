import { NavLink } from "react-router-dom";
import { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Play, Heart, Users, MapPin, Clock } from "lucide-react";
import BackgroundRemovedImage from "@/components/BackgroundRemovedImage";
const Index = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handleLoadedData = () => {
      video.currentTime = 90; // Start at 1:30
    };
    const handleTimeUpdate = () => {
      if (video.currentTime >= 100) {
        // 1:40
        video.currentTime = 90; // Loop back to 1:30
      }
    };
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('timeupdate', handleTimeUpdate);
    return () => {
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, []);
  return <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative text-white py-32 overflow-hidden">
          {/* Video Background */}
          <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover z-0 blur-sm" autoPlay muted playsInline>
            <source src="https://mhysnkunsnzwbdlrisbb.supabase.co/storage/v1/object/public/glic-videos/glicvideo.mp4" type="video/mp4" />
          </video>
          
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          
          <div className="content-wrapper relative z-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                  Welcome to <span className="text-primary-glow">GLIC</span>
                </h1>
                <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
                  Global Light International Church - Where faith comes alive, community thrives, 
                  and every person finds their purpose in God's amazing plan.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="divine-button text-lg px-8 py-4">
                    <NavLink to="/plan-visit">Plan Your Visit</NavLink>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary">
                    <NavLink to="/sermons">Watch Latest Sermon</NavLink>
                  </Button>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl glow-pulse"></div>
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary/30 rounded-full blur-sm glow-pulse"></div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-accent/40 rounded-full blur-sm glow-pulse animation-delay-1000"></div>
                <Card className="flowing-container relative mx-1 rounded-full">
                  <CardContent className="p-8 text-center rounded-[50%] aspect-square flex flex-col justify-center">
                    <div className="video-story-container mb-6 w-16 h-16 rounded-full overflow-hidden mx-auto bg-white/10">
                       <img 
                         src="/lovable-uploads/75d92639-d893-4ad2-aa53-440c4b83a630.png" 
                         alt="Global Light International Church" 
                         className="w-full h-full object-contain rounded-full" 
                       />
                     </div>
                    <h3 className="text-2xl font-bold mb-4 text-foreground">Join Us This Sunday</h3>
                    <div className="space-y-2 text-muted-foreground">
                      <div className="flex items-center justify-center gap-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>10:00 AM Worship Service</span>
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>7221 American Way Dallas TX 75237</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Welcome Message */}
        <section className="py-20 abstract-section spiritual-gradient">
          <div className="content-wrapper text-center">
            <div className="curved-container p-12 max-w-4xl mx-auto">
              <Badge className="mb-6 bg-primary text-primary-foreground text-lg px-4 py-2">Welcome Home</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-foreground">
                You Belong Here
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                At Global Light International Church, we believe that every person is created with a divine purpose. 
                Whether you're taking your first steps of faith or have been walking with God for years, 
                our church family is here to welcome you, support you, and help you grow in your journey with Christ.
              </p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-20 diagonal-section bg-background">
          <div className="content-wrapper">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Get Connected</h2>
              <p className="text-xl text-muted-foreground">
                Discover the many ways to engage with our church community
              </p>
            </div>

            <div className="storytelling-grid">
              <Card className="organic-card group">
                <CardContent className="p-8 text-center">
                  <div className="hexagon-container w-16 h-16 bg-primary mx-auto mb-6 flex items-center justify-center group-hover:glow-effect divine-transition">
                    <Play className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">Latest Sermons</h3>
                  <div className="video-story-container mb-6">
                    <img src="/lovable-uploads/cb04a7c5-2947-4332-a8f3-ed9f3321f84f.png" alt="Sermon Preview" className="w-full h-full object-cover rounded-2xl" />
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Be inspired by God's word through our weekly messages and sermon series.
                  </p>
                  <Button asChild variant="outline" className="w-full">
                    <NavLink to="/sermons">Watch Now</NavLink>
                  </Button>
                </CardContent>
              </Card>

              <Card className="organic-card group">
                <CardContent className="p-8 text-center">
                  <div className="hexagon-container w-16 h-16 bg-primary mx-auto mb-6 flex items-center justify-center group-hover:glow-effect divine-transition">
                    <Calendar className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">Upcoming Events</h3>
                  <div className="video-story-container mb-6">
                    <img src="/lovable-uploads/883b8ed3-dc12-4239-87db-21f571c4f8cd.png" alt="Event Preview" className="w-full h-full object-cover rounded-2xl" />
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Join us for special events, community gatherings, and fellowship opportunities.
                  </p>
                  <Button asChild variant="outline" className="w-full">
                    <NavLink to="/events">View Events</NavLink>
                  </Button>
                </CardContent>
              </Card>

              <Card className="organic-card group">
                <CardContent className="p-8 text-center">
                  <div className="hexagon-container w-16 h-16 bg-primary mx-auto mb-6 flex items-center justify-center group-hover:glow-effect divine-transition">
                    <Heart className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">Give & Support</h3>
                  <div className="video-story-container mb-6">
                    <img src="/lovable-uploads/d8478321-95a6-4c4c-a7dd-d171f2a07b3f.png" alt="Give Preview" className="w-full h-full object-cover rounded-2xl" />
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Partner with us in advancing God's kingdom through your generous giving.
                  </p>
                  <Button asChild variant="outline" className="w-full">
                    <NavLink to="/donate">Give Now</NavLink>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-20 wave-section spiritual-gradient">
          <div className="content-wrapper">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-primary text-primary-foreground">Our Mission</Badge>
                <h2 className="text-4xl font-bold mb-6 text-foreground">Spreading God's Light</h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Our mission is to spread the light of God's love to all nations, bringing hope, healing, 
                  and transformation to every heart we encounter. We are committed to making disciples 
                  who will impact their communities and the world through the power of the Gospel.
                </p>
                <Button asChild className="divine-button">
                  <NavLink to="/about">Learn More About Us</NavLink>
                </Button>
              </div>

              <Card className="flowing-container">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="hexagon-container w-20 h-20 bg-primary mx-auto mb-4 flex items-center justify-center">
                      <Users className="h-10 w-10 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Join Our Family</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-sm text-primary-foreground">✓</span>
                      </div>
                      <span className="text-muted-foreground">Weekly worship services</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-sm text-primary-foreground">✓</span>
                      </div>
                      <span className="text-muted-foreground">Small group Bible studies</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-sm text-primary-foreground">✓</span>
                      </div>
                      <span className="text-muted-foreground">Community outreach programs</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-sm text-primary-foreground">✓</span>
                      </div>
                      <span className="text-muted-foreground">Youth and children's ministries</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Service Times */}
        <section className="py-20 layered-section bg-background">
          <div className="content-wrapper">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Join Us for Worship</h2>
              <p className="text-xl text-muted-foreground">
                You're always welcome at Global Light International Church
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="curved-container text-center">
                <CardContent className="p-8">
                  <div className="hexagon-container w-16 h-16 bg-primary mx-auto mb-6 flex items-center justify-center">
                    <Clock className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">Sunday Worship</h3>
                  <p className="text-3xl font-bold text-primary mb-2">10:00 AM</p>
                  <p className="text-muted-foreground">Main Sanctuary</p>
                </CardContent>
              </Card>

              <Card className="curved-container text-center">
                <CardContent className="p-8">
                  <div className="hexagon-container w-16 h-16 bg-primary mx-auto mb-6 flex items-center justify-center">
                    <span className="text-2xl text-primary-foreground">🙏</span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">Wednesday Prayer</h3>
                  <p className="text-3xl font-bold text-primary mb-2">7:00 PM</p>
                  <p className="text-muted-foreground">Prayer Room</p>
                </CardContent>
              </Card>

              <Card className="curved-container text-center">
                <CardContent className="p-8">
                  <div className="hexagon-container w-16 h-16 bg-primary mx-auto mb-6 flex items-center justify-center">
                    <Users className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">Friday Youth</h3>
                  <p className="text-3xl font-bold text-primary mb-2">6:30 PM</p>
                  <p className="text-muted-foreground">Youth Center</p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <Button asChild className="divine-button text-lg px-8 py-4">
                <NavLink to="/plan-visit">Plan Your Visit</NavLink>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>;
};
export default Index;