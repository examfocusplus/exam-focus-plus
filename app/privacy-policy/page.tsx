import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Exam Focus Plus",
  description:
    "Read the Privacy Policy of Exam Focus Plus to understand how we collect, use and protect visitor information, cookies and advertising data.",
  alternates: {
    canonical: "https://examfocusplus.in/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-5">
      <h1 className="mb-2 text-2xl font-bold text-gray-900">
        Privacy Policy
      </h1>

      <p className="mb-4 text-xs text-gray-500">
        Last updated: December 1, 2026
      </p>

      <div className="rounded-lg border border-gray-200 bg-white p-4 text-sm leading-7 text-gray-700 shadow-sm">
        <p>
          At Exam Focus Plus (https://examfocusplus.in), we respect the
          privacy of our visitors. This Privacy Policy explains what
          information may be collected when you visit our website and how
          that information is used. By using our website, you agree to the
          practices described in this policy.
        </p>

        <h2 className="mb-1 mt-4 text-base font-bold text-gray-900">
          Information We Collect
        </h2>
        <p>
          When visitors use our website, certain non-personal information
          may be collected automatically, including IP address, browser
          type, device information, pages visited, date and time of visits
          and general usage data. If you contact us through our contact
          form, we may collect your name, email address, subject and
          message. This information is used only to respond to enquiries,
          provide support and improve our website.
        </p>

        <h2 className="mb-1 mt-4 text-base font-bold text-gray-900">
          Cookies and Web Beacons
        </h2>
        <p>
          Exam Focus Plus uses cookies and similar technologies to improve
          website functionality, understand visitor activity and support
          advertising services. Cookies are small text files stored in
          your browser. Third-party services may also use cookies, web
          beacons and similar technologies to collect information about
          visits and interactions. Visitors can manage or disable cookies
          through their browser settings. Some website features may not
          work properly if cookies are disabled.
        </p>

        <h2 className="mb-1 mt-4 text-base font-bold text-gray-900">
          Google AdSense and Third-Party Advertising
        </h2>
        <p>
          We may use Google AdSense to display advertisements on our
          website. Google and other third-party advertising vendors may
          use cookies, including the DoubleClick advertising cookie
          (historically known as the DART cookie, where applicable), to
          serve advertisements based on a user's previous visits to this
          website or other websites. These technologies may also use IP
          addresses, web beacons and other identifiers to measure
          advertising performance and provide relevant advertisements.
        </p>

        <p className="mt-2">
          Users can manage or opt out of personalized advertising by
          visiting Google Ads Settings:
          {" "}
          <a
            href="https://adssettings.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 hover:underline"
          >
            https://adssettings.google.com/
          </a>
          . Users can also learn about additional choices for
          interest-based advertising at:
          {" "}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 hover:underline"
          >
            About Ads
          </a>
          .
        </p>

        <p className="mt-2">
          For more information about how Google uses data when visitors
          use websites that display Google services, please visit:
          {" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 hover:underline"
          >
            How Google uses information from partner sites
          </a>
          .
        </p>

        <h2 className="mb-1 mt-4 text-base font-bold text-gray-900">
          Google Analytics
        </h2>
        <p>
          We may use Google Analytics to understand website traffic and
          visitor interactions. Google Analytics may collect information
          such as pages visited, device and browser details, approximate
          location and usage activity. This information helps us analyse
          website performance and improve our educational content.
          Google's data practices are explained in its Privacy Policy.
        </p>

        <h2 className="mb-1 mt-4 text-base font-bold text-gray-900">
          Third-Party Services and External Links
        </h2>
        <p>
          Our website may use third-party services such as Google
          AdSense, Google Analytics, YouTube and Web3Forms. These services
          may process information according to their own privacy
          policies. Our website may also contain links to external
          websites. We are not responsible for the privacy practices or
          content of third-party websites. Visitors are encouraged to
          review their privacy policies before using those services.
        </p>

        <h2 className="mb-1 mt-4 text-base font-bold text-gray-900">
          Data Protection Rights (GDPR and CCPA)
        </h2>
        <p>
          Depending on your location and applicable privacy laws, you may
          have rights to request access to personal information, correct
          inaccurate information, request deletion of your information,
          restrict or object to certain processing activities and
          withdraw consent where applicable. California residents may
          have additional rights under the California Consumer Privacy
          Act (CCPA), as amended, including rights to know, delete and
          correct certain personal information and opt out of certain
          data sharing or targeted advertising. To exercise applicable
          rights, please contact us using the email address below.
        </p>

        <h2 className="mb-1 mt-4 text-base font-bold text-gray-900">
          Children's Privacy
        </h2>
        <p>
          Our website provides educational resources for students. We
          do not knowingly request personal information from children
          beyond what is necessary for a visitor to contact us. Parents
          or guardians who believe that a child has submitted personal
          information to us may contact us to request its deletion.
        </p>

        <h2 className="mb-1 mt-4 text-base font-bold text-gray-900">
          Data Security
        </h2>
        <p>
          We take reasonable steps to protect information submitted
          through our website. However, no method of internet
          transmission or electronic storage can be guaranteed to be
          completely secure.
        </p>

        <h2 className="mb-1 mt-4 text-base font-bold text-gray-900">
          Changes to This Privacy Policy
        </h2>
        <p>
          We may update this Privacy Policy from time to time to reflect
          changes in our website, services or applicable requirements.
          Any updates will be published on this page with a revised
          update date.
        </p>

        <h2 className="mb-1 mt-4 text-base font-bold text-gray-900">
          Contact Us
        </h2>
        <p>
          If you have questions or requests regarding this Privacy
          Policy, please contact us:
        </p>

        <p className="mt-2">
          <strong>Email:</strong>{" "}
          <a
            href="mailto:deside.destination.tk23@gmail.com"
            className="font-semibold text-blue-700 hover:underline"
          >
            deside.destination.tk23@gmail.com
          </a>
        </p>
      </div>
    </main>
  );
}