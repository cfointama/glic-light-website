import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Users } from "lucide-react";

const Events = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: "New Year Prayer & Fasting",
      date: "January 1-7, 2025",
      time: "6:00 AM - 8:00 AM",
      location: "Main Sanctuary",
      category: "Prayer",
      description: "Join us for a week of prayer and fasting to start the new year with God.",
      featured: true
    },
    {
      id: 2,
      title: "Youth Winter Retreat",
      date: "January 15-17, 2025",
      time: "Friday 6 PM - Sunday 5 PM",
      location: "Mountain View Camp",
      category: "Youth",
      description: "A transformative weekend for our young people to grow in faith and fellowship."
    },
    {
      id: 3,
      title: "Marriage Enrichment Workshop",
      date: "January 25, 2025",
      time: "10:00 AM - 3:00 PM",
      location: "Fellowship Hall",
      category: "Marriage",
      description: "Strengthen your marriage with practical tools and biblical principles."
    },
    {
      id: 4,
      title: "Community Outreach Day",
      date: "February 8, 2025",
      time: "9:00 AM - 4:00 PM",
      location: "Local Community Center",
      category: "Outreach",
      description: "Serve our community with love through various outreach activities."
    }
  ];

  const weeklyEvents = [
    {
      day: "Sunday",
      events: [
        { name: "Morning Worship Service", time: "10:00 AM", location: "Main Sanctuary" },
        { name: "Children's Church", time: "10:00 AM", location: "Kids Wing" },
        { name: "Evening Service", time: "6:00 PM", location: "Main Sanctuary" }
      ]
    },
    {
      day: "Wednesday",
      events: [
        { name: "Midweek Prayer Meeting", time: "7:00 PM", location: "Prayer Room" },
        { name: "Bible Study", time: "7:30 PM", location: "Fellowship Hall" }
      ]
    },
    {
      day: "Friday",
      events: [
        { name: "Youth Service", time: "6:30 PM", location: "Youth Center" },
        { name: "Young Adults Fellowship", time: "7:00 PM", location: "Conference Room" }
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="hero-gradient text-white py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Events</h1>
            <p className="text-xl md:text-2xl opacity-90">
              Join us for upcoming events and weekly gatherings
            </p>
          </div>
        </section>

        {/* Featured Event */}
        {upcomingEvents.filter(event => event.featured).map(event => (
          <section key={event.id} className="py-20 bg-background">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <Badge className="mb-4 bg-primary text-primary-foreground">Featured Event</Badge>
                <h2 className="text-4xl font-bold mb-6 text-foreground">Don't Miss Out</h2>
              </div>

              <Card className="spiritual-card max-w-4xl mx-auto">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div>
                      <Badge className="mb-4" variant="secondary">{event.category}</Badge>
                      <h3 className="text-3xl font-bold mb-4 text-foreground">{event.title}</h3>
                      <p className="text-muted-foreground text-lg mb-6">{event.description}</p>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <Calendar className="h-5 w-5 text-primary" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <Clock className="h-5 w-5 text-primary" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <MapPin className="h-5 w-5 text-primary" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                      
                      <Button className="divine-button">
                        Register Now
                      </Button>
                    </div>
                    
                    <div className="bg-primary/10 rounded-xl p-8 text-center">
                      <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="h-12 w-12 text-primary-foreground" />
                      </div>
                      <p className="text-muted-foreground">
                        Join us for this special time of spiritual growth and community
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        ))}

        {/* Upcoming Events */}
        <section className="py-20 spiritual-gradient">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Upcoming Events</h2>
              <p className="text-xl text-muted-foreground">
                Mark your calendar for these exciting upcoming events
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.filter(event => !event.featured).map((event) => (
                <Card key={event.id} className="spiritual-card">
                  <CardHeader>
                    <Badge className="w-fit mb-2" variant="secondary">{event.category}</Badge>
                    <CardTitle className="text-xl">{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{event.description}</p>
                    
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    
                    <Button variant="outline" className="w-full">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Weekly Schedule */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">Weekly Schedule</h2>
              <p className="text-xl text-muted-foreground">
                Join us for our regular weekly gatherings
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {weeklyEvents.map((day) => (
                <Card key={day.day} className="spiritual-card">
                  <CardHeader>
                    <CardTitle className="text-2xl text-center text-primary">{day.day}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {day.events.map((event, index) => (
                        <div key={index} className="border-l-4 border-primary pl-4">
                          <h4 className="font-semibold text-foreground">{event.name}</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                            <Clock className="h-3 w-3" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            <span>{event.location}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Events;