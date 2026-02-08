import { Heart, Phone, MapPin } from 'lucide-react';
import { SiInstagram, SiYoutube } from 'react-icons/si';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: SiYoutube, href: 'https://www.youtube.com/@SQUBEMEDIAHOUSE', label: 'YouTube' },
    { icon: SiInstagram, href: 'https://www.instagram.com/s_qubemedia?igsh=eDNkbm50NW5oazJ2&utm_source=qr', label: 'Instagram' }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-background to-muted/20 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/logo.jpg"
                  alt="S QUBE MEDIA HOUSE"
                  className="h-16 w-auto object-contain rounded-md"
                />
              </div>
              <p className="text-sm text-muted-foreground">
                Professional recording studio delivering exceptional audio production services.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {['Home', 'About', 'Services', 'Gallery', 'Contact'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollToSection(item.toLowerCase())}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Services</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Music Recording</li>
                <li>Audio Mixing</li>
                <li>Audio Mastering</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Contact</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm">
                  <Phone className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <a
                    href="tel:+919496695693"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +91 9496695693
                  </a>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    Meenkulam, Anchal, Kollam
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4 py-6 border-t border-border">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="h-10 w-10 rounded-full bg-muted hover:bg-primary/10 flex items-center justify-center text-muted-foreground hover:text-primary transition-all hover:scale-110"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-2 flex-wrap">
              © {currentYear}. Built with{' '}
              <Heart className="h-4 w-4 text-red-500 fill-red-500 inline-block" /> using{' '}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
