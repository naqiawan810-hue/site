import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description: 'Privacy Policy for ZeroCommerce Lite.',
};

export default function PrivacyPolicyPage() {
    return (
        <div className="container mx-auto px-4 py-16 md:py-24">
            <header className="mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Privacy Policy</h1>
                <p className="mt-4 text-lg text-muted-foreground">Last Updated: {new Date().toLocaleDateString()}</p>
            </header>

            <div className="prose prose-lg max-w-4xl mx-auto text-muted-foreground">
                <h2 className="text-2xl font-bold text-foreground">Introduction</h2>
                <p>
                    Welcome to ZeroCommerce Lite. We are committed to protecting your privacy and handling your personal data in an open and transparent manner. This privacy policy explains how we collect, use, and share your personal information when you visit our website or purchase our products.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8">1. Information We Collect</h2>
                <p>We may collect personal information from you in the following ways:</p>
                <ul className="list-disc pl-6 space-y-2">
                    <li>
                        <strong>Information You Provide to Us:</strong> This includes your name, shipping address, email address, and phone number when you place an order.
                    </li>
                    <li>
                        <strong>Information from Your Use of Our Site:</strong> We may collect information about the pages you visit and how you interact with our website to improve our services.
                    </li>
                </ul>

                <h2 className="text-2xl font-bold text-foreground mt-8">2. How We Use Your Information</h2>
                <p>We use the information we collect for various purposes, including to:</p>
                <ul className="list-disc pl-6 space-y-2">
                    <li>Process and fulfill your orders, including sending order confirmations and shipping notifications via WhatsApp and email.</li>
                    <li>Communicate with you about your order, our products, and promotional offers.</li>
                    <li>Improve and personalize your shopping experience.</li>
                    <li>Comply with legal obligations.</li>
                </ul>
                
                <h2 className="text-2xl font-bold text-foreground mt-8">3. Sharing Your Information</h2>
                <p>
                    We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information. This does not include trusted third parties who assist us in operating our website, conducting our business, or servicing you (such as courier services), so long as those parties agree to keep this information confidential.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8">4. Data Security</h2>
                <p>
                    We implement a variety of security measures to maintain the safety of your personal information when you place an order. However, no method of transmission over the Internet or method of electronic storage is 100% secure.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8">5. Your Rights</h2>
                <p>
                    You have the right to access, correct, or delete your personal information. If you would like to exercise these rights, please contact us at the email address provided below.
                </p>
                
                <h2 className="text-2xl font-bold text-foreground mt-8">6. Changes to This Policy</h2>
                <p>
                    We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page.
                </p>

                <h2 className="text-2xl font-bold text-foreground mt-8">7. Contact Us</h2>
                <p>
                    If you have any questions about this Privacy Policy, please contact us at <a href="mailto:support@zerocommerce.lite" className="text-primary hover:underline">support@zerocommerce.lite</a>.
                </p>
            </div>
        </div>
    );
}
