import { MapPin, Award, Users, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function About() {
  const features = [
    {
      icon: Award,
      title: 'Professional Quality',
      description: 'State-of-the-art equipment and experienced sound engineers'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Dedicated professionals passionate about audio production'
    },
    {
      icon: Zap,
      title: 'Fast Turnaround',
      description: 'Efficient workflow ensuring timely delivery of your projects'
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              About <span className="text-primary">S QUBE</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your premier destination for professional audio production
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Image */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
              <img
                src="/assets/generated/studio-interior.dim_800x600.jpg"
                alt="Studio Interior"
                className="relative rounded-2xl shadow-2xl w-full h-auto object-cover border border-border/50"
              />
            </div>

            {/* Content */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-3xl font-bold text-foreground">
                  Welcome to S QUBE Media House
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Located in the heart of Meenkulam, Anchal, Kollam, S QUBE Media House is a cutting-edge recording studio dedicated to bringing your creative vision to life.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We specialize in music recording, audio mixing, and mastering services. Our studio is equipped with industry-standard equipment and staffed by experienced professionals who are passionate about delivering exceptional results.
                </p>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border">
                <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Our Location</h4>
                  <p className="text-muted-foreground">
                    Meenkulam, Anchal<br />
                    Kollam, Kerala
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Studio Interior Image */}
          <div className="mb-16 relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl blur-2xl group-hover:blur-3xl transition-all" />
            <img
              src="/assets/s qube interior.webp"
              alt="S QUBE Media House Studio Interior"
              className="relative w-full h-auto object-cover rounded-2xl shadow-2xl border border-border/50"
              loading="lazy"
            />
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-border/50 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardContent className="p-6 space-y-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="text-xl font-semibold text-foreground">{feature.title}</h4>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
