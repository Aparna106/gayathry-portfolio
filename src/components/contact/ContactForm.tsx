"use client";

import { useState } from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { Divider } from "@/components/shared/Divider";
import { SITE } from "@/constants/site";
import type { ContactData } from "@/types";

interface ContactFormProps {
  contact: ContactData;
}

export function ContactForm({ contact }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
        e.currentTarget.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="bg-rich-black py-[var(--spacing-section)] pt-32">
        <Container narrow>
          <FadeIn>
            <p className="editorial-kicker mb-4">Contact</p>
            <h1 className="editorial-h1 text-ivory">Let&apos;s Talk</h1>
            <p className="editorial-body-lg mt-6 text-ivory/70">{contact.intro}</p>
          </FadeIn>
        </Container>
      </section>

      <section className="bg-rich-black pb-[var(--spacing-section)]">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12">
            <FadeIn className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                <div>
                  <label htmlFor="name" className="form-label">Name</label>
                  <input id="name" name="name" type="text" required className="form-input" />
                </div>
                <div>
                  <label htmlFor="email" className="form-label">Email</label>
                  <input id="email" name="email" type="email" required className="form-input" />
                </div>
                <div>
                  <label htmlFor="phone" className="form-label">Number (Optional)</label>
                  <input id="phone" name="phone" type="tel" className="form-input" />
                </div>
                <div>
                  <label htmlFor="company" className="form-label">Company (Optional)</label>
                  <input id="company" name="company" type="text" className="form-input" />
                </div>
                <div>
                  <label htmlFor="subject" className="form-label">Subject</label>
                  <input id="subject" name="subject" type="text" required className="form-input" />
                </div>
                <div>
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="form-input resize-none"
                  />
                </div>

                {status === "success" && (
                  <p className="font-serif text-lg italic text-gold" role="status">
                    Thank you — your message has been received. I&apos;ll be in touch shortly.
                  </p>
                )}
                {status === "error" && (
                  <p className="font-serif text-lg italic text-burgundy" role="alert">
                    Something went awry. Please try again or email directly.
                  </p>
                )}

                <Button type="submit" variant="primary" disabled={loading}>
                  {loading ? "Sending…" : "Send Message"}
                </Button>
              </form>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <p className="editorial-kicker mb-6">Direct Contact</p>
              <div className="space-y-6">
                <div>
                  <p className="form-label">Email</p>
                  <a href={`mailto:${SITE.email}`} className="editorial-link font-serif text-xl">
                    {SITE.email}
                  </a>
                </div>
                <Divider />
                <div>
                  <p className="form-label">LinkedIn</p>
                  <a
                    href={SITE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link font-serif text-xl"
                  >
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className="border-t border-champagne/10 bg-charcoal py-16">
        <Container narrow>
          <FadeIn>
            <p className="text-center font-serif text-xl italic text-champagne/70">
              {contact.closingStatement}
            </p>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
