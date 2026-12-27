import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { Carton, LabelCell } from "@/components/Carton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { personalInfo } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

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

  const fieldClass =
    "mt-1 h-11 rounded-none border-0 bg-transparent px-0 py-1 text-lg text-[#15181b] focus-visible:ring-0";
  const cellClass = "block px-4 py-3 focus-within:bg-[#fff3c9] sm:px-5";

  return (
    <section id="contact" className="mt-20 lg:mt-28">
      <div aria-hidden="true" className="weave-x relative z-20" />

      <div className="grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:px-edge lg:pt-20">
        <div className="panel">
          <h2 data-stop className="section-title">Send me something</h2>
          <p className="mt-4 max-w-[30rem] text-xl leading-relaxed">
            A data role, a project, or a question about my work. Fill in the label, or reach me
            directly.
          </p>

          <ul className="mt-8 space-y-1">
            {contactMethods.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center gap-4 text-lg font-medium underline-offset-4 hover:underline"
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="px-5 lg:px-0">
          <Carton className="mt-6 lg:mt-7">
            <LabelCell name="To">
              <p className="font-display text-3xl leading-tight sm:text-4xl">{personalInfo.name}</p>
            </LabelCell>
            <div className="grid divide-y-2 divide-[#15181b] border-t-2 border-[#15181b] sm:grid-cols-2 sm:divide-x-2 sm:divide-y-0">
              <Label htmlFor="name" className={cellClass}>
                Your name
                <Input
                  id="name"
                  autoComplete="name"
                  className={fieldClass}
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  maxLength={100}
                />
              </Label>
              <Label htmlFor="email" className={cellClass}>
                Your email
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  className={fieldClass}
                  value={formData.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                  maxLength={255}
                />
              </Label>
            </div>
            <Label htmlFor="message" className={cn(cellClass, "border-t-2 border-[#15181b]")}>
              Message
              <Textarea
                id="message"
                className={cn(fieldClass, "h-auto min-h-[150px]")}
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                maxLength={1000}
              />
            </Label>
            <div className="border-t-2 border-[#15181b] p-4 sm:p-5">
              <Button type="submit" size="lg" disabled={isSubmitting} className="bg-[#c8102e] text-white hover:bg-[#a50d26]">
                <Send />
                {isSubmitting ? "Sending…" : "Send message"}
              </Button>
            </div>
          </Carton>
        </form>
      </div>
    </section>
  );
}
