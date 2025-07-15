import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Download, Calendar } from "lucide-react";

const Sermons = () => {
  const sermons = [
    {
      id: 1,
      title: "Latest Sunday Service",
      pastor: "Pastor David Williams",
      date: "January 12, 2025",
      series: "New Beginnings",
      videoUrl: "https://www.youtube.com/embed/JhgjB2rl99s",
      audioUrl: "#",
      thumbnail: "/lovable-uploads/cb04a7c5-2947-4332-a8f3-ed9f3321f84f.png"
    },
    {
      id: 2,
      title: "Sunday Worship Service",
      pastor: "Pastor Sarah Johnson", 
      date: "January 5, 2025",
      series: "Light of the World",
      videoUrl: "https://www.youtube.com/embed/JhgjB2rl99s",
      audioUrl: "#",
      thumbnail: "/lovable-uploads/cb04a7c5-2947-4332-a8f3-ed9f3321f84f.png"
    },
    {
      id: 3,
      title: "Year End Service",
      pastor: "Pastor David Williams",
      date: "December 29, 2024", 
      series: "Year End Reflections",
      videoUrl: "https://www.youtube.com/embed/JhgjB2rl99s",
      audioUrl: "#",
      thumbnail: "/lovable-uploads/cb04a7c5-2947-4332-a8f3-ed9f3321f84f.png"
    },
    {
      id: 4,
      title: "Christmas Service",
      pastor: "Pastor David Williams",
      date: "December 22, 2024",
      series: "Christmas Hope", 
      videoUrl: "https://www.youtube.com/embed/JhgjB2rl99s",
      audioUrl: "#",
      thumbnail: "/lovable-uploads/cb04a7c5-2947-4332-a8f3-ed9f3321f84f.png"
    },
    {
      id: 5,
      title: "Sunday Morning Worship",
      pastor: "Pastor Sarah Johnson",
      date: "December 15, 2024",
      series: "Advent Season",
      videoUrl: "https://www.youtube.com/embed/JhgjB2rl99s", 
      audioUrl: "#",
      thumbnail: "/lovable-uploads/cb04a7c5-2947-4332-a8f3-ed9f3321f84f.png"
    },
    {
      id: 6,
      title: "Sunday Service",
      pastor: "Pastor Michael Thompson",
      date: "December 8, 2024",
      series: "Purpose Driven Life",
      videoUrl: "https://www.youtube.com/embed/JhgjB2rl99s",
      audioUrl: "#",
      thumbnail: "/lovable-uploads/cb04a7c5-2947-4332-a8f3-ed9f3321f84f.png"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="hero-gradient text-white py-20 abstract-section">
          <div className="content-wrapper text-center">
            <div className="curved-container p-12 max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Sermons</h1>
              <p className="text-xl md:text-2xl opacity-90">
                Be inspired by God's word through our weekly messages
              </p>
            </div>
          </div>
        </section>

        {/* Latest Sermon */}
        <section className="py-20 layered-section bg-background">
          <div className="content-wrapper">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Latest Message</h2>
              <p className="text-xl text-muted-foreground">
                Watch or listen to our most recent sermon
              </p>
            </div>

            <Card className="flowing-container max-w-4xl mx-auto">
              <CardContent className="p-0">
                <div className="video-story-container">
                  <iframe
                    src={sermons[0].videoUrl}
                    title={sermons[0].title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full rounded-2xl"
                  ></iframe>
                </div>
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary">{sermons[0].series}</Badge>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {sermons[0].date}
                    </Badge>
                  </div>
                  <h3 className="text-3xl font-bold mb-2 text-foreground">{sermons[0].title}</h3>
                  <p className="text-lg text-primary font-medium mb-6">{sermons[0].pastor}</p>
                  <div className="flex flex-wrap gap-4">
                    <Button variant="outline" className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Download Audio
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Sermon Archive */}
        <section className="py-20 spiritual-gradient">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Recent Messages</h2>
              <p className="text-xl text-muted-foreground">
                Catch up on previous sermons and series
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sermons.slice(1).map((sermon) => (
                <Card key={sermon.id} className="spiritual-card">
                  <CardHeader className="p-0">
                    <div className="aspect-video relative bg-muted rounded-t-xl overflow-hidden">
                      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                        <Button size="lg" className="rounded-full w-16 h-16">
                          <Play className="h-6 w-6" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="secondary">{sermon.series}</Badge>
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {sermon.date}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl mb-2">{sermon.title}</CardTitle>
                    <p className="text-primary font-medium mb-4">{sermon.pastor}</p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Play className="h-4 w-4 mr-2" />
                        Watch
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Sermon Series */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Current Series</h2>
              <p className="text-xl text-muted-foreground">
                Join us as we explore God's word together
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <Card className="spiritual-card">
                <CardContent className="p-8">
                  <Badge className="mb-4 bg-primary text-primary-foreground">Current Series</Badge>
                  <h3 className="text-3xl font-bold mb-4 text-foreground">New Beginnings</h3>
                  <p className="text-muted-foreground text-lg mb-6">
                    Start the year strong with God's purpose and plan for your life. This series explores 
                    how to align your goals with God's will and step into His divine purpose for 2025.
                  </p>
                  <Button className="divine-button">
                    View All Messages
                  </Button>
                </CardContent>
              </Card>

              <Card className="spiritual-card">
                <CardContent className="p-8">
                  <Badge className="mb-4" variant="outline">Previous Series</Badge>
                  <h3 className="text-3xl font-bold mb-4 text-foreground">Light of the World</h3>
                  <p className="text-muted-foreground text-lg mb-6">
                    Discover how Jesus calls us to be the light in a dark world. This completed series explores 
                    what it means to live as children of light and impact our communities.
                  </p>
                  <Button variant="outline">
                    View All Messages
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

export default Sermons;