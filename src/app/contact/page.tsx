import type { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us',
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl md:text-6xl mb-2">Get in Touch</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          We'd love to hear from you. Whether you have a question about our products, need assistance, or just want to say hello, feel free to reach out.
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-12">
        <div className="md:col-span-2 space-y-8">
            <div className="flex items-start gap-4">
                <div className="bg-accent p-3 rounded-full">
                    <Mail className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                    <h3 className="text-xl font-semibold font-headline">Email</h3>
                    <p className="text-muted-foreground">Our support team is here to help.</p>
                    <a href="mailto:support@zerocommerce.lite" className="text-primary hover:underline">
                        support@zerocommerce.lite
                    </a>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="bg-accent p-3 rounded-full">
                    <Phone className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                    <h3 className="text-xl font-semibold font-headline">Phone</h3>
                    <p className="text-muted-foreground">Mon-Fri from 9am to 5pm.</p>
                    <a href="tel:+1234567890" className="text-primary hover:underline">
                        +1 (234) 567-890
                    </a>
                </div>
            </div>
        </div>
        <div className="md:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Send us a message</CardTitle>
              <CardDescription>We will get back to you as soon as possible.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="Your email" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Your message" rows={5} />
                </div>
                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
