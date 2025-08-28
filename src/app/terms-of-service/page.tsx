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
                <h2 className="text-2xl font-bold text-foreground">1. Agreement to Terms</h2>
                <p>
                    Welcome to ZeroCommerce Lite. These Terms of Service ("Terms") constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and ZeroCommerce Lite ("we," "us," or "our"), concerning your access to and use of the zerocommerce.lite website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the “Site”).
                </p>
                <p>
                    By accessing the Site, you acknowledge that you have read, understood, and agree to be bound by all of these Terms. If you do not agree with all of these Terms, then you are expressly prohibited from using the Site and you must discontinue use immediately.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8">2. Products and Services Disclaimer</h2>
                <p>
                    <strong>Nature of Products:</strong> We specialize in the sale of high-quality "master replica" watches and perfumes. Our products are meticulously crafted to emulate the design, aesthetics, and functionality of luxury brand items. You acknowledge and agree that the products sold on this Site are replicas and are not genuine articles from the original brand manufacturers.
                </p>
                <p>
                    <strong>Use of Brand Names:</strong> All trademarks, brand names, and logos mentioned on the Site are the property of their respective owners. They are used for identification and reference purposes only. Our use of these names does not imply any affiliation with, or endorsement by, the original brand holders.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8">3. Orders, Payment, and Shipping</h2>
                <p>
                    <strong>Order Placement:</strong> By placing an order, you are making an offer to purchase a product on the terms and conditions set out in this agreement. We reserve the right to accept or decline this offer at our sole discretion.
                </p>
                <p>
                    <strong>Payment Method:</strong> We operate exclusively on a Cash on Delivery (COD) basis. Payment must be made in cash to the courier at the time of delivery. Please ensure you have the exact amount due, as our delivery agents may not be able to provide change.
                </p>
                 <p>
                    <strong>Shipping:</strong> We currently ship only within Pakistan. While we strive to meet the estimated delivery times, we are not responsible for delays caused by the courier service or other factors beyond our control.
                </p>
                <p>
                    <strong>Order Confirmation:</strong> After you place an order, you will receive an order summary via WhatsApp or a phone call to confirm your details. Your order will only be dispatched after this confirmation is complete.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8">4. Returns, Refunds, and Exchanges</h2>
                <p>
                    We accept returns within 7 days of delivery under the following conditions:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                    <li>The product received is defective, damaged, or not the item you ordered.</li>
                    <li>The item must be in its original, unused condition, with all original packaging, tags, and accessories intact.</li>
                </ul>
                <p>
                    We do not offer returns or exchanges for change of mind. To initiate a return, please contact our customer support with your order details and photographic evidence of the issue.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8">5. Intellectual Property Rights</h2>
                <p>
                    Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the “Content”) and the trademarks, service marks, and logos contained therein (the “Marks”) are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8">6. Limitation of Liability</h2>
                <p>
                    In no event shall ZeroCommerce Lite, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the Service; (ii) any conduct or content of any third party on the Service; (iii) any content obtained from the Service; and (iv) unauthorized access, use or alteration of your transmissions or content, whether based on warranty, contract, tort (including negligence) or any other legal theory, whether or not we have been informed of the possibility of such damage.
                </p>
                
                <h2 className="text-2xl font-bold text-foreground mt-8">7. Governing Law</h2>
                <p>
                    These Terms shall be governed and construed in accordance with the laws of Pakistan, without regard to its conflict of law provisions. Any legal action of whatever nature brought by either you or us shall be commenced or prosecuted in the courts located in Pakistan.
                </p>
                
                <h2 className="text-2xl font-bold text-foreground mt-8">8. Changes to Terms</h2>
                <p>
                    We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days' notice prior to any new terms taking effect. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.
                </p>
                
                <h2 className="text-2xl font-bold text-foreground mt-8">9. Contact Us</h2>
                <p>
                    If you have any questions about these Terms, please contact us at <a href="mailto:support@zerocommerce.lite" className="text-primary hover:underline">support@zerocommerce.lite</a> or on our WhatsApp number provided on the Contact Us page.
                </p>
            </div>
        </div>
    );
}
