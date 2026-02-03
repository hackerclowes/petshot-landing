import LegalPageLayout from "@/components/LegalPageLayout";

const Terms = () => {
  return (
    <LegalPageLayout title="Terms of Service" lastUpdated="February 3, 2026">
      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          Acceptance of Terms
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          By accessing or using PetVision's AI photo transformation service, you agree to be bound 
          by these Terms of Service. If you do not agree to these terms, please do not use our service.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          We reserve the right to modify these terms at any time. Continued use of the service after 
          changes constitutes acceptance of the modified terms.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          Use of Service
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          You may use our service to transform product images for legitimate business purposes. 
          You agree not to:
        </p>
        <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
          <li>Upload content that infringes on intellectual property rights</li>
          <li>Use the service for any unlawful purpose</li>
          <li>Attempt to reverse engineer our AI algorithms</li>
          <li>Overwhelm our systems with excessive requests</li>
          <li>Share your account credentials with third parties</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          User Content
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          You retain ownership of all images you upload to our service. By uploading content, you 
          grant us a limited license to process and transform your images as necessary to provide 
          our service.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          You represent that you have all necessary rights to the content you upload and that your 
          content does not violate any third-party rights or applicable laws.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          Intellectual Property
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          The PetVision service, including our AI technology, branding, and user interface, is 
          protected by intellectual property laws. You may not copy, modify, or distribute any 
          part of our service without our express written permission.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          Limitation of Liability
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Our service is provided "as is" without warranties of any kind. We are not liable for 
          any indirect, incidental, or consequential damages arising from your use of the service.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Our total liability for any claims related to the service shall not exceed the amount 
          you paid us in the twelve months preceding the claim.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          Changes to Terms
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          We may update these Terms of Service from time to time. We will notify you of any material 
          changes by posting the new terms on this page and updating the "Last updated" date. Your 
          continued use of the service after such changes constitutes acceptance of the new terms.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          Contact Information
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          If you have any questions about these Terms of Service, please contact us at 
          legal@petvision.ai or write to us at 123 AI Boulevard, San Francisco, CA 94102.
        </p>
      </section>
    </LegalPageLayout>
  );
};

export default Terms;
