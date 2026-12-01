import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer | Exam Focus Plus",
  description:
    "Read the disclaimer of Exam Focus Plus regarding educational information, examination updates, study materials and website content.",
  alternates: {
    canonical: "https://examfocusplus.in/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-5">
      <h1 className="mb-4 text-2xl font-bold text-gray-900">
        Disclaimer
      </h1>

      <div className="rounded-lg border border-gray-200 bg-white p-4 text-sm leading-7 text-gray-700 shadow-sm">
        <p>
          All copyrights and trademarks belong to their respective owners.
          Exam Focus Plus is an independent educational website and is not
          an official website of the Kerala General Education Department,
          Directorate of General Education, SCERT or any government
          examination authority. This website collects and shares
          educational information, examination updates, timetables,
          syllabus portions, question papers and study materials from
          various sources, including official educational portals and
          other publicly available resources. All information and
          materials provided on this website are intended for educational
          and informational purposes only. Exam Focus Plus makes no
          representations or warranties regarding the accuracy,
          completeness, reliability, currentness or suitability of the
          information published on this website. We are not responsible
          for any errors, omissions, delays or changes in the information
          provided, or for any loss, damage or inconvenience arising from
          its use. Students and visitors are advised to verify important
          examination details with their respective schools, teachers or
          official authorities. External links are provided for
          convenience, and we are not responsible for the content or
          services of third-party websites. All information is provided
          on an "as is" basis.
        </p>

        <p className="mt-3">
          If you find any incorrect information or have concerns about
          content published on this website, please contact us.
        </p>

        <p className="mt-3">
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