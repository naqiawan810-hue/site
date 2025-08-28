import { Metadata } from 'next';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { HelpCircle } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Frequently Asked Questions',
    description: 'Find answers to common questions about our products, shipping, and returns.',
};

const faqItems = [
    {
        question: "What does 'master replica' mean?",
        answer: "A master replica is a high-quality reproduction of an original luxury item. Our products are crafted with meticulous attention to detail, using premium materials to be as close to the original in terms of look, feel, and weight as possible. We are transparent about the fact that these are replicas and not original branded items."
    },
    {
        question: "Are your watches authentic brand-name products?",
        answer: "No. We specialize in selling master replicas. This allows us to offer luxury designs at a much more accessible price point. All brand names are used for identification purposes only."
    },
    {
        question: "What is your payment method?",
        answer: "We primarily operate on a Cash on Delivery (COD) basis. You pay for your order in cash when the courier delivers it to your doorstep. This ensures a secure transaction for both parties."
    },
    {
        question: "What is your return and exchange policy?",
        answer: "We offer a 7-day return policy for items that arrive defective, damaged, or are not the item you ordered. The item must be in its original, unused condition. We do not offer returns or exchanges for change of mind. Please see our Terms of Service for full details."
    },
    {
        question: "How long does shipping take?",
        answer: "Orders are typically processed within 1-2 business days. Delivery within major cities in Pakistan usually takes 3-5 business days, while delivery to other areas may take 5-7 business days."
    },
    {
        question: "How can I track my order?",
        answer: "Once your order is shipped, we will send you a tracking number via WhatsApp and email. You can use this number on the courier service's website to track the status of your delivery."
    },
    {
        question: "Do you ship outside of Pakistan?",
        answer: "Currently, we only offer shipping within Pakistan. We are exploring options for international shipping in the future."
    },
    {
        question: "How can I contact customer support?",
        answer: "You can reach our customer support team by emailing us at support@zerocommerce.lite or by sending a message to our WhatsApp number provided on the Contact Us page."
    }
];

export default function FaqPage() {
    return (
        <div className="container mx-auto px-4 py-16 md:py-24">
            <header className="mb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Frequently Asked Questions</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Find quick answers to your questions below.
                </p>
            </header>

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
        </div>
    );
}
