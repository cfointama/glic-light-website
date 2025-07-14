import { MapPin, Phone, Clock, Facebook, Youtube, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Church Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src="/lovable-uploads/cb04a7c5-2947-4332-a8f3-ed9f3321f84f.png" 
                alt="Global Light International Church" 
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <h3 className="text-lg font-bold text-primary">GLIC</h3>
                <p className="text-sm text-muted-foreground">Global Light International Church</p>
              </div>
            </div>
            <p className="text-muted-foreground">
              Spreading the light of God's love to all nations and bringing hope to every heart.
            </p>
          </div>

          {/* Service Times */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Service Times</h3>
            <div className="space-y-2 text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>Sunday Worship: 10:00 AM</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>Wednesday Prayer: 7:00 PM</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>Friday Youth: 6:30 PM</span>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Contact Us</h3>
            <div className="space-y-2 text-muted-foreground">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>7221 American Way, Dallas, TX 75237</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>(682) 777-3470 / (972) 607-5234</span>
              </div>
            </div>
            
            {/* Social Media */}
            <div className="flex space-x-4 pt-2">
              <a href="https://www.facebook.com/glicdallas" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary divine-transition">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://www.youtube.com/@glicdallas" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary divine-transition">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/glicfamily" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary divine-transition">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 Global Light International Church. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;