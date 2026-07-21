import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { personalInfo } from "@/data/portfolio-data";

const isFormEndpointConfigured = !personalInfo.formEndpoint.includes("YOUR_FORM_ID");

export function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `${formData.message}\n\n— ${formData.name} (${formData.email})`,
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }

    // Formspree isn't set up yet — fall back to a pre-filled mailto draft so the
    // form still works, just without automatic delivery. See portfolio-data.ts.
    if (!isFormEndpointConfigured) {
      openMailtoFallback();
      toast({
        title: "Opening your email client…",
        description: "Send the drafted message to reach me directly.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(personalInfo.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Request failed");

      toast({
        title: "Message sent!",
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch {
      toast({
        title: "Couldn't send automatically",
        description: "Opening your email client instead so your message still reaches me.",
        variant: "destructive",
      });
      openMailtoFallback();
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    { icon: Mail, label: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/-/g, "")}` },
    { icon: Github, label: personalInfo.githubHandle, href: personalInfo.github },
    { icon: Linkedin, label: personalInfo.linkedinHandle, href: personalInfo.linkedin },
  ];

  return (
    <section id="contact" className="relative py-28">
      <div className="section-glow left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 bg-accent-blue/10" />

      <div className="container relative z-10 mx-auto px-6">
        <SectionReveal className="mb-14 text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-accent-teal">
            Get In Touch
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Let's Build Something</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Have a project in mind, an opportunity, or just want to talk AI and code? My inbox is
            open.
          </p>
        </SectionReveal>

        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.2fr]">
          <SectionReveal className="space-y-4">
            {contactMethods.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="glass-card flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <span className="break-all text-sm text-foreground">{label}</span>
              </a>
            ))}
          </SectionReveal>

          <SectionReveal delay={0.15}>
            <form onSubmit={handleSubmit} className="glass-card space-y-5 rounded-2xl p-7">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  className="mt-2"
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Your name"
                  maxLength={100}
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  className="mt-2"
                  value={formData.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                  placeholder="your@email.com"
                  maxLength={255}
                />
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  className="mt-2"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Tell me about your project or opportunity…"
                  maxLength={1000}
                />
              </div>
              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                <Send className="h-4 w-4" />
                {isSubmitting ? "Sending…" : "Send Message"}
              </Button>
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
