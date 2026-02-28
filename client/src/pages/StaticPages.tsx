import { ReactNode } from "react";

function PageContainer({ title, children }: { title: string, children: ReactNode }) {
  return (
    <div className="max-w-3xl mx-auto py-12">
      <h1 className="text-4xl md:text-5xl font-display font-bold mb-10 text-center">{title}</h1>
      <div className="prose prose-lg dark:prose-invert prose-p:text-muted-foreground prose-headings:font-display mx-auto bg-card border border-border/50 p-8 md:p-12 rounded-3xl shadow-sm">
        {children}
      </div>
    </div>
  );
}

export function FAQ() {
  return (
    <PageContainer title="Frequently Asked Questions">
      <h3>How do I purchase a product?</h3>
      <p>Currently, all our transactions are handled securely via our Discord server to ensure you receive the exact customization you need. Click "Buy Now" on any product to see the instructions.</p>
      
      <h3>Can I request a custom design?</h3>
      <p>Yes! Open a ticket in our Discord and describe what you need. Our team will provide a quote.</p>
      
      <h3>How long does delivery take?</h3>
      <p>Pre-made assets are delivered instantly via Discord. Custom requests take between 2-5 business days depending on complexity.</p>
    </PageContainer>
  );
}

export function Rules() {
  return (
    <PageContainer title="Server & Usage Rules">
      <ol>
        <li><strong>Be Respectful:</strong> Treat all staff and members with respect in the Discord server.</li>
        <li><strong>No Reselling:</strong> You may not resell or redistribute any assets purchased from Pixel Studio.</li>
        <li><strong>One Server Per License:</strong> Assets are licensed for use on a single Discord server unless explicitly stated otherwise.</li>
        <li><strong>No Refunds on Digital Goods:</strong> Due to the nature of digital products, all sales are final once assets are delivered.</li>
      </ol>
    </PageContainer>
  );
}

export function TOS() {
  return (
    <PageContainer title="Terms of Service">
      <p>Last updated: October 2023</p>
      <h3>1. Acceptance of Terms</h3>
      <p>By accessing and using Pixel Studio, you accept and agree to be bound by the terms and provision of this agreement.</p>
      <h3>2. Intellectual Property</h3>
      <p>All content provided on this site is the intellectual property of Pixel Studio. You are granted a limited license to use purchased items as specified.</p>
      <h3>3. Modifications</h3>
      <p>We reserve the right to modify these terms at any time. Your continued use of the service constitutes acceptance of modified terms.</p>
    </PageContainer>
  );
}

export function PrivacyPolicy() {
  return (
    <PageContainer title="Privacy Policy">
      <p>Your privacy is important to us. It is Pixel Studio's policy to respect your privacy regarding any information we may collect from you across our website.</p>
      <h3>Information we collect</h3>
      <p>We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent.</p>
      <h3>Data storage</h3>
      <p>We only retain collected information for as long as necessary to provide you with your requested service.</p>
    </PageContainer>
  );
}

export function Impressum() {
  return (
    <PageContainer title="Impressum">
      <p>Information in accordance with legal requirements.</p>
      <h3>Operator</h3>
      <p>Pixel Studio<br/>Represented by: Abdz</p>
      <h3>Contact</h3>
      <p>Email: pixelstudio.art@outlook.com<br/>Discord: https://discord.gg/Jx6JFKqDS9</p>
    </PageContainer>
  );
}
