import { Button } from "@/components/ui/button";
import { SERVICE_ICONS } from "../data";
import type { Role } from "../types";

interface Props {
  onSelectRole: (role: Role) => void;
}

const services = Object.keys(SERVICE_ICONS);

export default function LandingPage({ onSelectRole }: Props) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-card">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-sm font-bold">R</span>
          </div>
          <span className="font-display font-bold text-xl text-foreground">
            RESET
          </span>
        </div>
        <nav className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            data-ocid="nav.customer_link"
            onClick={() => onSelectRole("customer")}
          >
            Book Now
          </Button>
          <Button
            variant="ghost"
            size="sm"
            data-ocid="nav.provider_link"
            onClick={() => onSelectRole("provider")}
          >
            Providers
          </Button>
          <Button
            variant="ghost"
            size="sm"
            data-ocid="nav.admin_link"
            onClick={() => onSelectRole("admin")}
          >
            Admin
          </Button>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-6 py-20 text-center bg-gradient-to-b from-secondary to-background">
        <div className="max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">
            On-Demand Cleaning
          </p>
          <h1 className="font-display text-5xl font-bold text-foreground leading-tight mb-6">
            A sparkling home,
            <br />
            <span className="text-primary">whenever you need it</span>
          </h1>
          <p className="text-muted-foreground text-lg mb-10">
            Professional cleaners matched to your home in minutes. Instant
            booking, live tracking, guaranteed quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              data-ocid="booking.primary_button"
              onClick={() => onSelectRole("customer")}
              className="px-8"
            >
              Book a Cleaning
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onSelectRole("provider")}
            >
              Join as Provider
            </Button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-16 max-w-4xl mx-auto">
        <h2 className="font-display text-3xl font-bold text-center mb-12">
          How it works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Book in 2 minutes",
              desc: "Choose your service, home size, and preferred time. No phone calls needed.",
            },
            {
              step: "02",
              title: "Get matched instantly",
              desc: "Our system connects you with top-rated, verified cleaners nearby.",
            },
            {
              step: "03",
              title: "Sit back & relax",
              desc: "Track your cleaner live and enjoy a spotless home. Rate after completion.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex flex-col items-center text-center p-6 rounded-2xl border border-border bg-card"
            >
              <span className="text-4xl font-display font-bold text-primary/30 mb-3">
                {item.step}
              </span>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="px-6 py-16 bg-card">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12">
            Our Services
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {services.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => onSelectRole("customer")}
                className="flex flex-col items-center gap-3 p-5 rounded-2xl border border-border bg-background hover:border-primary hover:bg-secondary transition-all text-center"
              >
                <span className="text-3xl">{SERVICE_ICONS[s]}</span>
                <span className="text-sm font-medium">{s}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="font-display text-3xl font-bold mb-4">
            Ready to get started?
          </h2>
          <p className="text-muted-foreground mb-8">
            Join 50,000+ happy customers across Bengaluru, Mumbai, and Delhi.
          </p>
          <Button
            size="lg"
            onClick={() => onSelectRole("customer")}
            className="px-10"
          >
            Book Your First Clean
          </Button>
        </div>
      </section>

      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted-foreground">
        <p>&copy; 2026 RESET Cleaning Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
