import { NavLink } from "react-router-dom";
import { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, Users, Play, Calendar, Heart, ChevronRight } from "lucide-react";
import congregationImage from "@/assets/congregation-welcome.jpg";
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
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section - matching Cedarcrest design with video */}
        <section className="relative text-white min-h-[80vh] flex items-center overflow-hidden">
          {/* Video Background */}
          <video 
            ref={videoRef} 
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay 
            muted 
            playsInline
          >
            <source src="https://mhysnkunsnzwbdlrisbb.supabase.co/storage/v1/object/public/glic-videos/glicvideo.mp4" type="video/mp4" />
          </video>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50"></div>
          
          <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
                God is for you,<br />
                and so are we.
              </h1>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-lg px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all">
                  <NavLink to="/plan-visit">PLAN YOUR VISIT</NavLink>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Service Times Banner */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
                  join us for<br />
                  church this<br />
                  sunday!
                </h2>
              </div>
              <div className="text-right">
                <h3 className="text-lg font-semibold text-black mb-2">service times</h3>
                <p className="text-gray-600 mb-4">Our weekend services last one hour.</p>
                <p className="text-2xl font-bold text-black mb-6">sundays at 10:00 am</p>
                <hr className="border-black mb-6" />
                <Button asChild size="lg" className="bg-black text-white hover:bg-gray-800 px-8 py-3">
                  <NavLink to="/plan-visit">Plan your visit</NavLink>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Welcome Section with Image */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <img 
                  src={congregationImage} 
                  alt="Welcome to GLIC" 
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">Welcome</h2>
                <h3 className="text-xl font-semibold text-black mb-6">we are a Jesus church.</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  We live this out in our 4 key vision words, Encounter, Disciple, Serve, and Impact. 
                  We want our church to encounter the living God, be a place of discipleship, serve the 
                  local community and the world creating impact through the name of Jesus Christ.
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Global Light International Church, located in Dallas, TX, is made up of a diverse group 
                  of individuals and families from all walks of life. Together, we make up a church family 
                  that longs to become more like Jesus. We walk through life together through Small Groups 
                  and large gatherings on Sundays and special events.
                </p>
                <Button asChild variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                  <NavLink to="/about">about us</NavLink>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Ministry Cards */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="group cursor-pointer border-2 hover:shadow-lg transition-all">
                <CardContent className="p-8 text-center">
                  <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                    <Users className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">small groups</h3>
                  <ChevronRight className="h-5 w-5 mx-auto text-gray-400" />
                </CardContent>
              </Card>

              <Card className="group cursor-pointer border-2 hover:shadow-lg transition-all">
                <CardContent className="p-8 text-center">
                  <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                    <Heart className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">kids</h3>
                  <ChevronRight className="h-5 w-5 mx-auto text-gray-400" />
                </CardContent>
              </Card>

              <Card className="group cursor-pointer border-2 hover:shadow-lg transition-all">
                <CardContent className="p-8 text-center">
                  <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                    <Play className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">students</h3>
                  <ChevronRight className="h-5 w-5 mx-auto text-gray-400" />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Watch Section */}
        <section className="py-20 bg-black text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Watch</h2>
                <h3 className="text-xl font-semibold mb-6">now you can watch anytime, anywhere.</h3>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  Relevant, engaging messages that will encourage you wherever you are. Catch up on our 
                  previous sermons, or watch us live online at 10:00 AM every Sunday morning!
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                    <NavLink to="/sermons">previous messages</NavLink>
                  </Button>
                  <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                    <a href="https://www.youtube.com/@glicdallas" target="_blank" rel="noopener noreferrer">
                      watch on-demand
                    </a>
                  </Button>
                </div>
              </div>
              <div className="bg-gray-800 rounded-lg p-8 text-center">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                  <Play className="h-12 w-12 text-black" />
                </div>
                <h3 className="text-xl font-bold mb-4">Coming up at GLIC:</h3>
                <p className="text-gray-300">Join us for our next sermon series</p>
              </div>
            </div>
          </div>
        </section>

        {/* Next Steps Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">Next Steps</h2>
              <h3 className="text-xl text-gray-600">life-change begins with a next step.</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              <Card className="border-2 hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <h4 className="text-lg font-bold text-black mb-2">growth track</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Growth Track at GLIC is an opportunity to help you discover your purpose and live 
                    the life you were created for.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <h4 className="text-lg font-bold text-black mb-2">Find a small group</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    At GLIC, we believe that Church is lived out in Small Group. A place where you can 
                    meet new people, pray for one another, and grow together.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <h4 className="text-lg font-bold text-black mb-2">Serve team</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    People find significance in serving others. Our Team Members have the opportunity 
                    to use their God given gifts to build our local church.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <h4 className="text-lg font-bold text-black mb-2">impact opportunities</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    We believe that we have been called to GO and be the hands and feet of Jesus 
                    in our community and in the nations.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <p className="text-gray-600 mb-8 max-w-3xl mx-auto">
                No matter where you find yourself in your faith journey, there is a NEXT step for you. 
                We want to help you grow in your relationship with Jesus and connect with others while you do it! 
                There are so many ways for you to get involved at GLIC. So, what is your next best step?
              </p>
            </div>
          </div>
        </section>

        {/* Events Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">Events</h2>
              <h3 className="text-xl text-gray-600">here's what's happening next at GLIC.</h3>
            </div>
            <div className="text-center">
              <Button asChild className="bg-black text-white hover:bg-gray-800 px-8 py-3">
                <NavLink to="/events">upcoming events</NavLink>
              </Button>
            </div>
          </div>
        </section>

        {/* Contact Info Section */}
        <section className="py-20 bg-black text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <h3 className="text-xl font-bold mb-4">Service Times</h3>
                <hr className="border-white mb-4" />
                <p className="text-gray-300">Sunday Services Every Week</p>
                <p className="text-gray-300">In-Person & Online</p>
                <p className="text-lg font-bold">10:00 AM</p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Join Us</h3>
                <hr className="border-white mb-4" />
                <p className="text-gray-300">Global Light International Church</p>
                <p className="text-gray-300">7221 American Way</p>
                <p className="text-gray-300">Dallas, TX 75237</p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Contact Us</h3>
                <hr className="border-white mb-4" />
                <p className="text-gray-300">(469) 441-4542</p>
                <p className="text-gray-300">info@glicdallas.org</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
export default Index;