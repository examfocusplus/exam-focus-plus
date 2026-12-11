import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Exam Focus Plus",
  description:
    "Read the Privacy Policy of Exam Focus Plus to understand how we collect, use and protect visitor information, cookies, advertising data, Onam and Christmas links, and study resources.",
  alternates: {
    canonical: "https://examfocusplus.in/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Exam Focus Plus",
    description:
      "Read the Privacy Policy of Exam Focus Plus to understand how we collect, use and protect visitor information, cookies and advertising data.",
    url: "https://examfocusplus.in/privacy-policy",
    siteName: "Exam Focus Plus",
    type: "website",
  },
};

interface UsefulLinkItem {
  title: string;
  subtitle: string;
  href: string;
  tag: string;
  external?: boolean;
}

interface ClassResourceGroup {
  className: string;
  portionsHref: string;
  timetableHref: string;
  questionsHref: string;
}

const class5ChristmasLinks: UsefulLinkItem[] = [
  {
    title: "Class 5 Christmas Exam Portions 2026",
    subtitle: "Subject-wise Christmas exam syllabus and study guide for Class 5.",
    href: "/class-5-portions-26",
    tag: "Class 5 · Christmas",
  },
  {
    title: "Class 5 Christmas Exam Time Table 2026",
    subtitle: "Check exam dates and session schedule for Class 5 Christmas exam.",
    href: "/class-5-christmas-timetable-26",
    tag: "Class 5 · Christmas",
  },
  {
    title: "Class 5 Christmas Previous Year Questions",
    subtitle: "Practise Class 5 Christmas exam previous year question papers.",
    href: "/class-5-previous-year-questions-26",
    tag: "Class 5 · Christmas",
  },
];

const class6ChristmasLinks: UsefulLinkItem[] = [
  {
    title: "Class 6 Christmas Exam Portions 2026",
    subtitle: "Complete Class 6 Christmas exam syllabus and subject portions.",
    href: "/class-6-portions-26",
    tag: "Class 6 · Christmas",
  },
  {
    title: "Class 6 Christmas Exam Time Table 2026",
    subtitle: "Check Class 6 Christmas examination dates and afternoon sessions.",
    href: "/class-6-christmas-timetable-26",
    tag: "Class 6 · Christmas",
  },
  {
    title: "Class 6 Christmas Previous Year Questions",
    subtitle: "Practise Class 6 Christmas exam previous year question papers.",
    href: "/class-6-previous-year-questions-26",
    tag: "Class 6 · Christmas",
  },
];

const onamAndYoutubeLinks: UsefulLinkItem[] = [
  {
    title: "Class 6 Onam Exam Portions & Notes",
    subtitle: "First term / Onam exam portions and revision notes for Class 6.",
    href: "/class-6-onam-portions",
    tag: "Onam Exam",
  },
  {
    title: "Class 6 Onam Exam Question Papers",
    subtitle: "Previous year Onam examination question papers for practice.",
    href: "/class-6-onam-question-papers",
    tag: "Onam Exam",
  },
  {
    title: "Onam Exam Resources Hub (All Classes)",
    subtitle: "Browse Onam exam portions, question papers and answer keys.",
    href: "/onam-exam",
    tag: "Onam Exam",
  },
  {
    title: "Exam Focus Plus YouTube Channel",
    subtitle: "Watch answer key discussions, lessons and exam updates on YouTube.",
    href: "https://www.youtube.com/@examfocusplus-hg7hb",
    tag: "YouTube",
    external: true,
  },
];

const classesWithThreeLinks: ClassResourceGroup[] = [
  {
    className: "Class 5",
    portionsHref: "/class-5-portions-26",
    timetableHref: "/class-5-christmas-timetable-26",
    questionsHref: "/class-5-previous-year-questions-26",
  },
  {
    className: "Class 6",
    portionsHref: "/class-6-portions-26",
    timetableHref: "/class-6-christmas-timetable-26",
    questionsHref: "/class-6-previous-year-questions-26",
  },
  {
    className: "Class 7",
    portionsHref: "/class-7-portions-26",
    timetableHref: "/class-7-christmas-timetable-26",
    questionsHref: "/class-7-previous-year-questions-26",
  },
  {
    className: "Class 8",
    portionsHref: "/class-8-portions-26",
    timetableHref: "/class-8-christmas-timetable-26",
    questionsHref: "/class-8-previous-year-questions-26",
  },
  {
    className: "Class 9",
    portionsHref: "/class-9-portions-26",
    timetableHref: "/class-9-christmas-timetable-26",
    questionsHref: "/class-9-previous-year-questions-26",
  },
  {
    className: "Class 10 (SSLC)",
    portionsHref: "/sslc-portions-26",
    timetableHref: "/sslc-christmas-timetable-26",
    questionsHref: "/sslc-previous-year-questions-26",
  },
  {
    className: "Plus One",
    portionsHref: "/plus-one-portions-26",
    timetableHref: "/plus-one-christmas-timetable-2026",
    questionsHref: "/plus-one-previous-year-questions-26",
  },
  {
    className: "Plus Two",
    portionsHref: "/plus-two-portions-26",
    timetableHref: "/plus-two-science-christmas-timetable-2026",
    questionsHref: "/plus-two-previous-year-questions-26",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Clean Single Breadcrumb: Home / Privacy Policy */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 shadow-sm sm:text-sm"
        >
          <Link href="/" className="text-blue-700 hover:underline">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <span className="font-semibold text-slate-800">Privacy Policy</span>
        </nav>

        {/* Main 2-Column Layout: Left Main Content + Right Sidebar with Separate Box & 3 Resource Links Per Class */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* Left Column (2/3 Width) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Hero Header */}
            <section className="rounded-2xl bg-gradient-to-r from-indigo-950 to-blue-800 p-6 text-white shadow-lg sm:p-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-200 sm:text-sm">
                EXAM FOCUS PLUS
              </p>

              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
                Privacy Policy
              </h1>

              <p className="mt-2 text-xs text-blue-200 sm:text-sm">
                Last updated: December 1, 2026
              </p>

              <p className="mt-3 text-sm leading-7 text-blue-100 sm:text-base">
                How Exam Focus Plus handles visitor information, cookies,
                advertising, analytics, third-party services, and privacy
                requests.
              </p>
            </section>

            {/* Privacy Policy Body Card */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-700 shadow-sm sm:p-6">
              <p>
                At Exam Focus Plus (https://examfocusplus.in), we respect the
                privacy of our visitors. This Privacy Policy explains what
                information may be collected when you visit our website and how
                that information is used. By using our website, you agree to the
                practices described in this policy.
              </p>

              <h2 className="mb-1.5 mt-5 text-base font-bold text-slate-900 sm:text-lg">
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

              <h2 className="mb-1.5 mt-5 text-base font-bold text-slate-900 sm:text-lg">
                Cookies and Web Beacons
              </h2>
              <p>
                Exam Focus Plus uses cookies and similar technologies to improve
                website functionality, understand visitor activity and support
                advertising services. Cookies are small text files stored in your
                browser. Third-party services may also use cookies, web beacons
                and similar technologies to collect information about visits and
                interactions. Visitors can manage or disable cookies through
                their browser settings. Some website features may not work
                properly if cookies are disabled.
              </p>

              <h2 className="mb-1.5 mt-5 text-base font-bold text-slate-900 sm:text-lg">
                Google AdSense and Third-Party Advertising
              </h2>
              <p>
                We may use Google AdSense to display advertisements on our
                website. Google and other third-party advertising vendors may
                use cookies, including the DoubleClick advertising cookie
                (historically known as the DART cookie, where applicable), to
                serve advertisements based on a user&apos;s previous visits to
                this website or other websites. These technologies may also use
                IP addresses, web beacons and other identifiers to measure
                advertising performance and provide relevant advertisements.
              </p>

              <p className="mt-2.5">
                Users can manage or opt out of personalized advertising by
                visiting Google Ads Settings:{" "}
                <a
                  href="https://adssettings.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  https://adssettings.google.com/
                </a>
                . Users can also learn about additional choices for
                interest-based advertising at:{" "}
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

              <p className="mt-2.5">
                For more information about how Google uses data when visitors
                use websites that display Google services, please visit:{" "}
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

              <h2 className="mb-1.5 mt-5 text-base font-bold text-slate-900 sm:text-lg">
                Google Analytics
              </h2>
              <p>
                We may use Google Analytics to understand website traffic and
                visitor interactions. Google Analytics may collect information
                such as pages visited, device and browser details, approximate
                location and usage activity. This information helps us analyse
                website performance and improve our educational content.
                Google&apos;s data practices are explained in its Privacy Policy.
              </p>

              <h2 className="mb-1.5 mt-5 text-base font-bold text-slate-900 sm:text-lg">
                Third-Party Services and External Links
              </h2>
              <p>
                Our website may use third-party services such as Google AdSense,
                Google Analytics, YouTube and Web3Forms. These services may
                process information according to their own privacy policies. Our
                website may also contain links to external websites. We are not
                responsible for the privacy practices or content of third-party
                websites. Visitors are encouraged to review their privacy
                policies before using those services.
              </p>

              <h2 className="mb-1.5 mt-5 text-base font-bold text-slate-900 sm:text-lg">
                Data Protection Rights (GDPR and CCPA)
              </h2>
              <p>
                Depending on your location and applicable privacy laws, you may
                have rights to request access to personal information, correct
                inaccurate information, request deletion of your information,
                restrict or object to certain processing activities and withdraw
                consent where applicable. California residents may have additional
                rights under the California Consumer Privacy Act (CCPA), as
                amended, including rights to know, delete and correct certain
                personal information and opt out of certain data sharing or
                targeted advertising. To exercise applicable rights, please
                contact us using the email address below.
              </p>

              <h2 className="mb-1.5 mt-5 text-base font-bold text-slate-900 sm:text-lg">
                Children&apos;s Privacy
              </h2>
              <p>
                Our website provides educational resources for students. We do
                not knowingly request personal information from children beyond
                what is necessary for a visitor to contact us. Parents or
                guardians who believe that a child has submitted personal
                information to us may contact us to request its deletion.
              </p>

              <h2 className="mb-1.5 mt-5 text-base font-bold text-slate-900 sm:text-lg">
                Data Security
              </h2>
              <p>
                We take reasonable steps to protect information submitted through
                our website. However, no method of internet transmission or
                electronic storage can be guaranteed to be completely secure.
              </p>

              <h2 className="mb-1.5 mt-5 text-base font-bold text-slate-900 sm:text-lg">
                Changes to This Privacy Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time to reflect
                changes in our website, services or applicable requirements. Any
                updates will be published on this page with a revised update
                date.
              </p>

              <h2 className="mb-1.5 mt-5 text-base font-bold text-slate-900 sm:text-lg">
                Contact Us
              </h2>
              <p>
                If you have questions or requests regarding this Privacy Policy,
                please contact us:
              </p>

              <p className="mt-2.5">
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:deside.destination.tk23@gmail.com"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  deside.destination.tk23@gmail.com
                </a>
              </p>
            </section>

            {/* Class 5 & Class 6 Christmas Links (3 Links Each) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Class 5 &amp; Class 6 Christmas Exam Links
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                Quick links for Class 5 and Class 6 Christmas exam portions,
                time table, and previous year question papers.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-blue-800">
                    Class 5 Christmas Links
                  </h3>
                  {class5ChristmasLinks.map((link) => (
                    <Link
                      key={link.title}
                      href={link.href}
                      className="block rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-blue-400 hover:bg-blue-50"
                    >
                      <span className="text-[11px] font-semibold text-blue-600">
                        {link.tag}
                      </span>
                      <h4 className="mt-0.5 text-sm font-bold text-slate-900">
                        {link.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        {link.subtitle}
                      </p>
                    </Link>
                  ))}
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-blue-800">
                    Class 6 Christmas Links
                  </h3>
                  {class6ChristmasLinks.map((link) => (
                    <Link
                      key={link.title}
                      href={link.href}
                      className="block rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-blue-400 hover:bg-blue-50"
                    >
                      <span className="text-[11px] font-semibold text-blue-600">
                        {link.tag}
                      </span>
                      <h4 className="mt-0.5 text-sm font-bold text-slate-900">
                        {link.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        {link.subtitle}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            {/* Onam Exam Hub & YouTube Links */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Onam Exam Hub &amp; YouTube Links
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">
                Access Onam exam resources across classes and visit the Exam Focus
                Plus YouTube channel.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <Link
                  href="/onam-exam"
                  className="block rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <span className="text-[11px] font-semibold text-blue-600">
                    ONAM EXAM HUB
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                    Onam Exam Resources Hub (All Classes)
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Explore all Onam exam study resources and updates across
                    classes.
                  </p>
                  <span className="mt-1.5 inline-block text-xs font-semibold text-blue-700">
                    Open Page →
                  </span>
                </Link>

                <a
                  href="https://youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-red-200 bg-red-50/50 p-3.5 transition hover:border-red-400 hover:bg-red-50"
                >
                  <span className="text-[11px] font-semibold text-red-600">
                    YOUTUBE CHANNEL
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                    Exam Focus Plus YouTube Channel
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Watch video classes, answer keys, and exam preparation
                    sessions.
                  </p>
                  <span className="mt-1.5 inline-block text-xs font-semibold text-red-600">
                    Open YouTube ↗️
                  </span>
                </a>
              </div>
            </section>

            {/* YouTube Channel Banner */}
            <section className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-red-50 text-3xl">
                  ▶️
                </div>

                <div className="flex-grow">
                  <h2 className="text-xl font-bold text-slate-900">
                    Learn More with Exam Focus Plus
                  </h2>

                  <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                    Visit the Exam Focus Plus YouTube channel for subject-wise
                    video lessons, examination discussions, answer key
                    explanations and useful learning resources. Students can
                    watch video discussions to understand questions, revise
                    important concepts and clear their doubts. Subscribe to our
                    channel to stay connected with new educational videos and
                    examination updates for Kerala syllabus students.
                  </p>

                  <Link
                    href="https://youtube.com/@examfocusplus-hg7hb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center rounded-lg bg-red-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-700 sm:text-sm"
                  >
                    Subscribe on YouTube →
                  </Link>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar Column (1/3 Width): YouTube Card + Separate Box Per Class with 3 Links Each */}
          <aside className="space-y-4 lg:col-span-1">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Exam Focus Plus YouTube Channel
              </h2>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Watch educational videos, answer key discussions, and exam
                preparation tips on our YouTube channel.
              </p>
              <a
                href="https://www.youtube.com/@examfocusplus-hg7hb"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-800 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-red-900"
              >
                <span>▶</span>
                <span>Visit YouTube Channel</span>
              </a>
            </section>

            {classesWithThreeLinks.map((cls) => (
              <section
                key={cls.className}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <h2 className="text-sm font-bold text-slate-900">
                  {cls.className} Resources
                </h2>
                <div className="mt-2.5 flex flex-col gap-1.5 text-xs">
                  <Link
                    href={cls.portionsHref}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    1. {cls.className} Portions →
                  </Link>
                  <Link
                    href={cls.timetableHref}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    2. {cls.className} Time Table →
                  </Link>
                  <Link
                    href={cls.questionsHref}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    3. {cls.className} Question Papers →
                  </Link>
                </div>
              </section>
            ))}
          </aside>
        </div>
      </div>
    </main>
  );
}