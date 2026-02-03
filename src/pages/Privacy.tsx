import LegalPageLayout from "@/components/LegalPageLayout";

const Privacy = () => {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="February 3, 2026">
      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          Information We Collect
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We collect information you provide directly to us, such as when you create an account, 
          upload images for transformation, or contact us for support. This may include your name, 
          email address, and the images you submit for processing.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          We also automatically collect certain information when you use our service, including 
          your IP address, browser type, device information, and usage patterns to improve our 
          AI transformation algorithms.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          How We Use Your Information
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We use the information we collect to provide, maintain, and improve our AI photo 
          transformation services. Specifically, we use your data to:
        </p>
        <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
          <li>Process and transform your product images</li>
          <li>Send you technical notices and support messages</li>
          <li>Respond to your comments and questions</li>
          <li>Analyze usage patterns to improve our service</li>
          <li>Protect against fraudulent or unauthorized activity</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          Data Sharing
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We do not sell your personal information. We may share your information with third-party 
          service providers who perform services on our behalf, such as cloud hosting and analytics. 
          These providers are contractually obligated to protect your data.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          We may also disclose your information if required by law or if we believe such action is 
          necessary to comply with legal obligations or protect our rights.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          Cookies
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          We use cookies and similar tracking technologies to collect information about your 
          browsing activities. You can control cookies through your browser settings, but disabling 
          them may affect your ability to use certain features of our service.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          Your Rights
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Depending on your location, you may have certain rights regarding your personal information, 
          including the right to access, correct, or delete your data. You may also have the right to 
          opt out of certain data processing activities.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          To exercise any of these rights, please contact us using the information provided below.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          Contact Information
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          If you have any questions about this Privacy Policy or our data practices, please contact 
          us at privacy@petvision.ai or write to us at 123 AI Boulevard, San Francisco, CA 94102.
        </p>
      </section>
    </LegalPageLayout>
  );
};

export default Privacy;
