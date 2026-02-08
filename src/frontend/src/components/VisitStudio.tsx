export function VisitStudio() {
  return (
    <section id="visit-studio" className="py-24 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Visit Our <span className="text-primary">Studio</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Step inside our professional recording environment
            </p>
          </div>

          {/* Studio Interior Image */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl blur-2xl group-hover:blur-3xl transition-all" />
            <img
              src="/assets/s qube interior.webp"
              alt="S QUBE Media House Studio Interior"
              className="relative w-full h-auto object-cover rounded-2xl shadow-2xl border border-border/50"
              loading="lazy"
            />
          </div>

          {/* Description */}
          <div className="mt-12 text-center max-w-3xl mx-auto">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our professional studio space is designed to deliver pristine audio quality for all your recording and production needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
