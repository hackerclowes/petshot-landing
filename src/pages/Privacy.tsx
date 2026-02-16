import LegalPageLayout from "@/components/LegalPageLayout";

const Privacy = () => {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="February 6, 2026">
      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          1. Introduction
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          xShot AI Inc., a Delaware corporation ("xShot," "we," "us," or "our"), is committed to
          protecting your privacy. We provide an AI-based content generation platform (the "Platform"),
          along with a website and other related services (collectively, the "Services").
        </p>
        <p className="text-muted-foreground leading-relaxed">
          This Privacy Policy explains what personal information we collect, how we use it, who we share
          it with, the choices you have regarding your information, and the rights you can exercise under
          applicable privacy laws. By using our Services, accessing the Platform, or otherwise providing
          us with your personal information, you agree to the collection, use, disclosure, and other
          handling of your personal information as described in this Privacy Policy.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          2. Information We Collect
        </h2>

        <h3 className="font-medium text-foreground mb-3 mt-6">Information Collected From You</h3>

        <p className="text-muted-foreground leading-relaxed mb-3">
          <strong className="text-foreground">Contact and Account Information:</strong> Your name, email
          address, postal address, telephone number, company name, position, and usernames. We use this
          to create and manage your account, authenticate your identity, and communicate with you about
          your account and the Services.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-3">
          <strong className="text-foreground">Feedback or Correspondence:</strong> Information you
          provide when you contact us with questions, feedback, reviews, or other communications. We use
          this to respond to your inquiries, improve our Services, and address any issues you may have.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-3">
          <strong className="text-foreground">Payment Information:</strong> Payment card details,
          billing address, and transaction history. We use this to process transactions securely via
          third-party payment processors. We do not store full payment card numbers on our servers.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-3">
          <strong className="text-foreground">Device, Usage, and Activity Information:</strong>{" "}
          Information about the device you use to access our Services (e.g., IP address, operating
          system, browser type), how you interact with our Services (e.g., pages viewed, links clicked),
          and identifiers such as cookies. We use this to monitor and analyze usage, improve the
          functionality and user experience of our Services, and ensure the security of our systems.
        </p>

        <h3 className="font-medium text-foreground mb-3 mt-6">Information Collected From Other Sources</h3>

        <p className="text-muted-foreground leading-relaxed mb-3">
          <strong className="text-foreground">Single Sign-On Services:</strong> If you log into your
          xShot account through a third-party single sign-on service (e.g., Google), we collect
          information such as your name, email address, and any other information that the third-party
          platform shares with us according to their privacy policy.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Derived Information:</strong> We may derive insights from
          the information we collect about you. For example, we may infer your general location from
          your IP address or deduce your preferences based on how you interact with our Services in
          order to personalize your experience.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          3. How We Use Your Information
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We use the personal information we collect for the following purposes:
        </p>
        <ul className="list-disc list-inside text-muted-foreground space-y-3 ml-4">
          <li>
            <strong className="text-foreground">Provide and Support the Services:</strong> Operating,
            maintaining, and delivering our Services; processing transactions; providing customer
            support; generating content based on your prompts; troubleshooting technical issues; and
            managing user accounts.
          </li>
          <li>
            <strong className="text-foreground">Communicate with You:</strong> Responding to your
            inquiries; sending administrative information like confirmations, technical notices, updates,
            and security alerts.
          </li>
          <li>
            <strong className="text-foreground">Improve and Monitor Our Services:</strong> Analyzing
            usage trends; conducting research and analytics to enhance user experience; developing new
            products and features.
          </li>
          <li>
            <strong className="text-foreground">Protect You and Us:</strong> Detecting, investigating,
            and preventing fraudulent transactions or unauthorized activities; enforcing our Terms of
            Service; complying with legal and regulatory obligations.
          </li>
          <li>
            <strong className="text-foreground">Promote Our Business:</strong> Sending you promotional
            communications about our Services (only if you have opted in; you can opt out at any time).
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          4. Disclosing Your Information
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We do not sell your personal information. We may share your information with:
        </p>
        <ul className="list-disc list-inside text-muted-foreground space-y-3 ml-4 mb-4">
          <li>
            <strong className="text-foreground">Payment Processors:</strong> To securely process your
            payment transactions (e.g., Stripe).
          </li>
          <li>
            <strong className="text-foreground">IT and Infrastructure Providers:</strong> Cloud hosting
            services to operate, secure, and maintain our Services and IT systems.
          </li>
          <li>
            <strong className="text-foreground">Analytics and Marketing Services:</strong> Web analytics
            tools and marketing automation tools to understand user behavior and improve our Services.
          </li>
          <li>
            <strong className="text-foreground">Professional Advisors:</strong> Law firms and accounting
            firms for legal, accounting, or other professional advice.
          </li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mb-4">
          All our service providers are contractually obligated to protect your personal information and
          use it only as necessary to provide their services.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          We may also disclose your personal information to comply with legal and regulatory obligations,
          respond to lawful requests, protect the safety of our users or the public, or as part of a
          merger, acquisition, financing, or sale of assets under confidentiality agreements.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          5. Cookies and Tracking Technologies
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We use cookies and similar technologies to collect information about your interactions with our
          Services. Types of cookies we use:
        </p>
        <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4 mb-4">
          <li><strong className="text-foreground">Essential Cookies:</strong> Necessary for the functioning of our Services (e.g., keeping you logged in).</li>
          <li><strong className="text-foreground">Analytical/Performance Cookies:</strong> To analyze how users navigate our Services and improve functionality.</li>
          <li><strong className="text-foreground">Functional Cookies:</strong> To remember your preferences and personalize content.</li>
          <li><strong className="text-foreground">Targeting/Advertising Cookies:</strong> To deliver relevant advertisements and track the effectiveness of marketing campaigns.</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed">
          You can adjust your browser settings to refuse cookies or alert you when cookies are being
          used. Please note that our Services currently do not respond to "Do Not Track" signals.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          6. International Transfers and Storage
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Our staff and service providers are located around the world. This means that your personal
          information may be accessed, transferred to, stored, or processed in countries or jurisdictions
          outside of your home jurisdiction, including jurisdictions that may not have the same data
          protection laws as your own.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          We take reasonable steps to ensure that your personal information receives an adequate level of
          protection, including through Standard Contractual Clauses for UK/EEA users, PIPEDA-compliant
          safeguards for Canadian users, and compliance with applicable US state privacy laws such as the
          CCPA for US users.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          7. Data Retention
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          We retain your personal information only as long as necessary to fulfill the purposes for
          which it was collected, comply with legal obligations, resolve disputes, and enforce our
          agreements.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          When we no longer need your personal information, we securely destroy it. Electronic data is
          permanently deleted or anonymized to prevent reconstruction.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          8. Children's Privacy
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Our Services are not intended for individuals under the age of majority within your
          jurisdiction. We do not knowingly collect personal information from children under the age of
          14. If we become aware that we have inadvertently collected such information, we will take
          steps to delete it promptly. If you believe we have collected information from a child, please
          contact us using the information provided below.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          9. Your Privacy Rights
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Depending on your location and applicable laws, you may have the following rights regarding
          your personal information:
        </p>
        <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4 mb-4">
          <li><strong className="text-foreground">Access:</strong> Request confirmation of whether we process your personal information and request access to it.</li>
          <li><strong className="text-foreground">Correction:</strong> Request the correction of inaccurate or incomplete personal information.</li>
          <li><strong className="text-foreground">Deletion:</strong> Request deletion of your personal information where it is no longer necessary, subject to certain exceptions.</li>
          <li><strong className="text-foreground">Data Portability:</strong> Request a copy of your personal information in a structured, commonly used, and machine-readable format.</li>
          <li><strong className="text-foreground">Withdrawing Consent:</strong> Withdraw your consent for or otherwise object to the collection, use, or disclosure of your personal information.</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed">
          To exercise any of these rights, please contact us at{" "}
          <a href="mailto:hello@xshot.ai" className="text-primary hover:underline">hello@xshot.ai</a>.
          We may need to verify your identity before fulfilling your request. We strive to respond to
          all legitimate requests within 30 days.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          10. Security
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          We implement reasonable and appropriate physical, technical, and administrative security
          measures to protect your personal information from unauthorized access, disclosure, alteration,
          or destruction. These measures include encryption of personal information in transit and at
          rest, limiting access to authorized personnel only, secure authentication protocols, regular
          monitoring and audits, and incident response policies.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          11. Additional Information for Specific Regions
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          <strong className="text-foreground">United Kingdom and European Economic Area:</strong> If you
          are located in the UK or EEA, you have additional rights under the GDPR or UK GDPR. Our legal
          bases for processing your personal information include consent, performance of a contract,
          compliance with legal obligations, and legitimate interests. You have the right to lodge a
          complaint with your local data protection authority.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-4">
          <strong className="text-foreground">Canada:</strong> If you are located in Canada, we
          implement all appropriate safeguards required under PIPEDA and applicable provincial laws. You
          may request deletion, data portability, de-indexing, and information about automated
          decision-making.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          <strong className="text-foreground">United States:</strong> We do not sell your personal
          information. California residents may request information about our disclosure of personal
          information to third parties for their direct marketing purposes under the Shine the Light
          Law. You will not receive discriminatory treatment for exercising your privacy rights.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          12. Changes to This Privacy Policy
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          We may update this Privacy Policy from time to time to reflect changes in our practices or for
          other operational, legal, or regulatory reasons. We will notify you of any significant changes
          by updating the date at the top of this Privacy Policy and, if required, through additional
          notifications. Your continued use of our Services after the effective date of the updated
          Privacy Policy constitutes your acceptance of the changes.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-medium text-foreground mb-4">
          13. Contact Us
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-2">
          If you have any questions, comments, or concerns about this Privacy Policy or our privacy
          practices, please contact us:
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Email:{" "}
          <a href="mailto:hello@xshot.ai" className="text-primary hover:underline">hello@xshot.ai</a>
        </p>
        <p className="text-muted-foreground leading-relaxed mt-2">
          xShot AI Inc., a Delaware corporation.
        </p>
      </section>
    </LegalPageLayout>
  );
};

export default Privacy;
