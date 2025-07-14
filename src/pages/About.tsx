import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="hero-gradient text-white py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About Our Church</h1>
            <p className="text-xl md:text-2xl opacity-90">
              Discover our mission, vision, and the heart behind Global Light International Church
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <Card className="spiritual-card">
                <CardContent className="p-8">
                  <Badge className="mb-4 bg-primary text-primary-foreground">Our Mission</Badge>
                  <h2 className="text-3xl font-bold mb-6 text-foreground">Spreading God's Light</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    To spread the light of God's love to all nations, bringing hope, healing, and 
                    transformation to every heart we encounter. We are committed to making disciples 
                    who will impact their communities and the world.
                  </p>
                </CardContent>
              </Card>

              <Card className="spiritual-card">
                <CardContent className="p-8">
                  <Badge className="mb-4 bg-primary text-primary-foreground">Our Vision</Badge>
                  <h2 className="text-3xl font-bold mb-6 text-foreground">A Global Movement</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    To become a global movement of believers who are passionate about God's presence, 
                    committed to His purposes, and dedicated to transforming communities through 
                    the power of the Gospel.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 spiritual-gradient">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Our Core Values</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                These values guide everything we do as a church community
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="spiritual-card text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-primary-foreground">❤️</span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">Love</h3>
                  <p className="text-muted-foreground">
                    We demonstrate God's unconditional love to everyone, regardless of background or circumstance.
                  </p>
                </CardContent>
              </Card>

              <Card className="spiritual-card text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-primary-foreground">🙏</span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">Prayer</h3>
                  <p className="text-muted-foreground">
                    We believe in the power of prayer and seek God's presence in everything we do.
                  </p>
                </CardContent>
              </Card>

              <Card className="spiritual-card text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-primary-foreground">🌟</span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">Excellence</h3>
                  <p className="text-muted-foreground">
                    We strive for excellence in all we do, giving our best as an offering to God.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Our Leadership</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Meet the passionate leaders who guide our church family
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="spiritual-card text-center">
                <CardContent className="p-8">
                  <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary-foreground">PS</span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-2 text-foreground">Pastor Smith</h3>
                  <p className="text-primary font-medium mb-4">Senior Pastor</p>
                  <p className="text-muted-foreground">
                    Leading with passion and vision for over 15 years, Pastor Smith guides our church 
                    with wisdom and compassion.
                  </p>
                </CardContent>
              </Card>

              <Card className="spiritual-card text-center">
                <CardContent className="p-8">
                  <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary-foreground">PJ</span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-2 text-foreground">Pastor Johnson</h3>
                  <p className="text-primary font-medium mb-4">Associate Pastor</p>
                  <p className="text-muted-foreground">
                    Dedicated to youth ministry and community outreach, Pastor Johnson brings 
                    energy and heart to our congregation.
                  </p>
                </CardContent>
              </Card>

              <Card className="spiritual-card text-center">
                <CardContent className="p-8">
                  <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary-foreground">MW</span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-2 text-foreground">Minister Williams</h3>
                  <p className="text-primary font-medium mb-4">Worship Leader</p>
                  <p className="text-muted-foreground">
                    Leading our congregation in heartfelt worship, Minister Williams creates an 
                    atmosphere where God's presence is welcomed.
                  </p>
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

export default About;