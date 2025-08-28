import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms of Service',
    description: 'Terms of Service for ZeroCommerce Lite.',
};

export default function TermsOfServicePage() {
    return (
        <div className="container mx-auto px-4 py-16 md:py-24">
            <header className="mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Terms of Service</h1>
                <p className="mt-4 text-lg text-muted-foreground">Last Updated: {new Date().toLocaleDateString()}</p>
            </header>

            <div className="prose prose-lg max-w-4xl mx-auto text-muted-foreground">
                <h2 className="text-2xl font-bold text-foreground">1. Introduction</h2>
                <p>
                    These Terms of Service ("Terms") govern your use of the ZeroCommerce Lite website (the "Service") operated by ZeroCommerce Lite ("us", "we", or "our"). Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8">2. Products and Services</h2>
                <p>
                    We specialize in the sale of high-quality "master replica" watches and perfumes. These products are intended for collectors and enthusiasts. By purchasing from our store, you acknowledge that you understand the nature of these products. While we strive for the highest quality and accuracy, these items are not manufactured by the original brand holders.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8">3. Orders, Payment, and Shipping</h2>
                <p>
                    We offer Cash on Delivery (COD) as our primary payment method. By placing an order, you agree to provide accurate and complete information and to pay the total amount due upon delivery. We currently ship only within Pakistan. Shipping times are estimates and may vary.
                </p>
                
                <h2 className="text-2xl font-bold text-foreground mt-8">4. Returns and Refunds</h2>
                <p>
                    We accept returns within 7 days of delivery only for products that are defective, damaged, or not as described. To be eligible for a return, your item must be unused and in the same condition that you received it. Please contact us to initiate a return.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8">5. Intellectual Property</h2>
                <p>
                    All original content on this website, including text, graphics, and logos, is the property of ZeroCommerce Lite. Trademarks, brand names, and logos of the watch and perfume brands mentioned are the property of their respective owners and are used for identification purposes only.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8">6. Limitation of Liability</h2>
                <p>
                    In no event shall ZeroCommerce Lite, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
                </p>
                
                <h2 className="text-2xl font-bold text-foreground mt-8">7. Governing Law</h2>
                <p>
                    These Terms shall be governed and construed in accordance with the laws of Pakistan, without regard to its conflict of law provisions.
                </p>
                
                <h2 className="text-2xl font-bold text-foreground mt-8">8. Changes to Terms</h2>
                <p>
                    We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this page.
                </p>
                
                <h2 className="text-2xl font-bold text-foreground mt-8">9. Contact Us</h2>
                <p>
                    If you have any questions about these Terms, please contact us at <a href="mailto:support@zerocommerce.lite" className="text-primary hover:underline">support@zerocommerce.lite</a>.
                </p>
            </div>
        </div>
    );
}
