import { Music, Mic, Headphones, Sparkles, Radio } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export function Services() {
  const services = [
    {
      icon: Mic,
      title: 'Music Recording',
      description: 'Professional multi-track recording with state-of-the-art equipment and acoustically treated rooms.',
      features: ['Vocal Recording', 'Instrument Recording', 'Live Band Sessions', 'Voice-over Recording']
    },
    {
      icon: Headphones,
      title: 'Audio Mixing',
      description: 'Expert mixing services to balance and enhance your tracks for the perfect sound.',
      features: ['Multi-track Mixing', 'Stem Mixing', 'Sound Design', 'Audio Restoration']
    },
    {
      icon: Sparkles,
      title: 'Audio Mastering',
      description: 'Final polish for your tracks ensuring they sound great on all playback systems.',
      features: ['Stereo Mastering', 'Stem Mastering', 'Vinyl Mastering', 'Streaming Optimization']
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Radio className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">What We Offer</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Our <span className="text-primary">Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive audio production services tailored to your needs
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={index}
                className="border-border/50 hover:border-primary/50 transition-all hover:shadow-xl group"
              >
                <CardHeader>
                  <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 border border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to bring your project to life?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Contact us today to discuss your project requirements and get a customized quote.
            </p>
            <a
              href="tel:+919496695693"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              <Music className="h-5 w-5" />
              Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
