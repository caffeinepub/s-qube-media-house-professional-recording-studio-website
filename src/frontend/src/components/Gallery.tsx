import { Image as ImageIcon, Youtube } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function Gallery() {
  const images = [
    {
      src: '/assets/generated/recording-booth.dim_600x400.jpg',
      title: 'Recording Booth',
      description: 'Professional recording booth with acoustic treatment'
    },
    {
      src: '/assets/generated/mixing-console.dim_600x400.jpg',
      title: 'Mixing Console',
      description: 'State-of-the-art mixing console and equipment'
    },
    {
      src: '/assets/generated/studio-interior.dim_800x600.jpg',
      title: 'Studio Interior',
      description: 'Our spacious and well-equipped studio space'
    },
    {
      src: '/assets/generated/mac-mini-studio.dim_600x400.jpg',
      title: 'Mac Mini',
      description: 'Professional Mac mini for audio production'
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <ImageIcon className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Our Work</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Studio <span className="text-primary">Gallery</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our state-of-the-art facilities and equipment
            </p>
          </div>

          {/* Images Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {images.map((image, index) => (
              <Card
                key={index}
                className="overflow-hidden border-border/50 hover:border-primary/50 transition-all group cursor-pointer"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-semibold text-foreground">{image.title}</h3>
                  <p className="text-sm text-muted-foreground">{image.description}</p>
                </div>
              </Card>
            ))}
          </div>

          {/* YouTube Channel Link */}
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 border border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Watch More on YouTube
            </h3>
            <p className="text-muted-foreground mb-6">
              Visit our YouTube channel for more videos and project showcases
            </p>
            <Button
              asChild
              size="lg"
              className="gap-2"
            >
              <a
                href="https://www.youtube.com/@SQUBEMEDIAHOUSE"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube className="h-5 w-5" />
                Visit Our Channel
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
