import type { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, HelpCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with ZeroCommerce Lite. We are here to help you with any questions or inquiries about our master replica watches and perfumes.',
};

const faqItems = [
    {
        question: "Are your watches authentic?",
        answer: "We specialize in high-quality master replicas, which are crafted to be visually and functionally identical to the original models. We are transparent about the nature of our products. You can read more in our Terms of Service."
    },
    {
        question: "What is your return policy?",
        answer: "We offer a 7-day return policy for items that are defective or not as described. Please visit our Terms of Service for more detailed information and to initiate a return."
    },
    {
        question: "How do I track my order?",
        answer: "Once your order has shipped, you will receive an email and a message on WhatsApp with a tracking number and a link to the carrier's website where you can track your package."
    },
    {
        question: "Do you ship internationally?",
        answer: "Currently, we only ship within Pakistan. We are working on expanding our shipping options to other countries in the future."
    },
]

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="py-20 md:py-32 text-center bg-secondary">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-2">Contact Us</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We'd love to hear from you. Whether you have a question about our products, need assistance, or just want to say hello, feel free to reach out.
          </p>
        </div>
      </section>

      <main>
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-5 gap-16">
                  <div className="lg:col-span-2 space-y-10">
                      <div>
                          <h2 className="text-3xl font-bold mb-4 tracking-tight">Contact Information</h2>
                          <p className="text-muted-foreground mb-8">
                              Fill out the form and our team will get back to you within 24 hours.
                          </p>
                      </div>
                      <div className="flex items-start gap-5">
                          <div className="bg-primary/10 p-3 rounded-full flex-shrink-0">
                              <Phone className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                              <h3 className="text-xl font-semibold">Phone / WhatsApp</h3>
                              <p className="text-muted-foreground">Mon-Fri from 9am to 5pm PKT.</p>
                              <a href="tel:+923302546767" className="text-primary hover:underline font-medium mt-1 inline-block">
                                  +92 330 2546767
                              </a>
                          </div>
                      </div>
                      <div className="flex items-start gap-5">
                          <div className="bg-primary/10 p-3 rounded-full flex-shrink-0">
                              <Mail className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                              <h3 className="text-xl font-semibold">Email</h3>
                              <p className="text-muted-foreground">We'll get back to you in a flash.</p>
                              <a href="mailto:support@zerocommerce.lite" className="text-primary hover:underline font-medium mt-1 inline-block">
                                  support@zerocommerce.lite
                              </a>
                          </div>
                      </div>
                  </div>
                  
                  <div className="lg:col-span-3">
                      <Card>
                          <CardHeader>
                          <CardTitle className="text-2xl font-bold tracking-tight">Send us a message</CardTitle>
                          <CardDescription>We will get back to you as soon as possible.</CardDescription>
                          </CardHeader>
                          <CardContent>
                          <form className="space-y-6">
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                  <div className="space-y-2">
                                      <Label htmlFor="name">Name</Label>
                                      <Input id="name" placeholder="Your name" />
                                  </div>
                                  <div className="space-y-2">
                                      <Label htmlFor="email">Email</Label>
                                      <Input id="email" type="email" placeholder="Your email" />
                                  </div>
                              </div>
                              <div className="space-y-2">
                                  <Label htmlFor="subject">Subject</Label>
                                  <Select>
                                      <SelectTrigger id="subject">
                                          <SelectValue placeholder="Select a subject" />
                                      </SelectTrigger>
                                      <SelectContent>
                                          <SelectItem value="general">General Inquiry</SelectItem>
                                          <SelectItem value="support">Product Support</SelectItem>
                                          <SelectItem value="returns">Returns & Exchanges</SelectItem>
                                          <SelectItem value="order_status">Order Status</SelectItem>
                                          <SelectItem value="other">Other</SelectItem>
                                      </SelectContent>
                                  </Select>
                              </div>
                              <div className="space-y-2">
                                  <Label htmlFor="message">Message</Label>
                                  <Textarea id="message" placeholder="Your message" rows={5} />
                              </div>
                              <Button type="submit" className="w-full" size="lg">
                              Send Message
                              </Button>
                          </form>
                          </CardContent>
                      </Card>
                  </div>
              </div>
          </div>
        </section>
        
        <section className="py-20 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Frequently Asked Questions</h2>
              <p className="text-lg text-muted-foreground mb-12">
                Have a question? We might have an answer. Check out our FAQ section below.
              </p>
            </div>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-b">
                    <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline py-6">
                      <div className="flex items-center gap-4">
                        <HelpCircle className="h-6 w-6 text-primary flex-shrink-0" />
                        {item.question}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground leading-relaxed pl-10 pb-6">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            <div className="text-center mt-16">
              <Button variant="outline" asChild>
                  <Link href="/faq">View Full FAQ Page</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
