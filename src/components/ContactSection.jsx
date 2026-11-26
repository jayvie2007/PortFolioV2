import { useToast } from "@/hooks/use-toast";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { CodeWindow, SectionHeading, SectionEnd } from "./CodeWindow";

const contacts = [
  {
    icon: Mail,
    key: "email",
    value: "jayvief.deleon@gmail.com",
    href: "mailto:jayvief.deleon@gmail.com",
  },
  {
    icon: Phone,
    key: "phone",
    value: "+63 921 400 8132",
    href: "tel:+639214008132",
  },
  {
    icon: MapPin,
    key: "location",
    value: "Mabalacat City, Pampanga, PH",
  },
];

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/jfdeleon/" },
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/ljevianl" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/__notjev/" },
];

const inputClass =
  "w-full bg-transparent border-0 border-b border-border px-0 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors";

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSubmitting(true);

    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      form.reset();
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <SectionHeading index="04" name="contact" comment="let's talk" />

        <p className="text-left text-muted-foreground mb-10 max-w-2xl">
          Have a project in mind or want to collaborate? Feel free to reach out.
          I'm always open to discussing new opportunities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <CodeWindow
            title="contact.yml"
            bodyClassName="font-mono text-sm space-y-5"
          >
            {contacts.map(({ icon, key, value, href }) => {
              const Icon = icon;
              return (
              <div key={key} className="flex items-start gap-3">
                <Icon className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <div className="min-w-0 break-words">
                  <span className="text-syn-prop">{key}</span>
                  <span className="text-muted-foreground">: </span>
                  {href ? (
                    <a
                      href={href}
                      className="text-syn-string hover:text-primary transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-syn-string">{value}</span>
                  )}
                </div>
              </div>
              );
            })}

            <div className="pt-4 border-t border-border">
              <p className="text-syn-comment mb-3"># connect with me</p>
              <div className="flex gap-3">
                {socials.map(({ icon, label, href }) => {
                  const Icon = icon;
                  return (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-2.5 rounded-md border border-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                  );
                })}
              </div>
            </div>
          </CodeWindow>

          <CodeWindow title="send_message.sh">
            <form onSubmit={handleSubmit} className="space-y-5 font-mono text-sm">
              <div>
                <label htmlFor="name" className="block text-primary mb-1">
                  $ read name
                </label>
                <input
                  className={inputClass}
                  placeholder="John Doe"
                  type="text"
                  id="name"
                  name="name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-primary mb-1">
                  $ read email
                </label>
                <input
                  className={inputClass}
                  placeholder="john@example.com"
                  type="email"
                  id="email"
                  name="email"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-primary mb-1">
                  $ read message
                </label>
                <textarea
                  className={inputClass + " resize-none"}
                  placeholder="Hello Jev, I'd like to..."
                  rows={4}
                  id="message"
                  name="message"
                  required
                />
              </div>

              <button type="submit" disabled={isSubmitting} className="code-button w-full">
                {isSubmitting ? "sending..." : "./send"}
                <Send size={14} />
              </button>
            </form>
          </CodeWindow>
        </div>

        <SectionEnd />
      </div>
    </section>
  );
};
