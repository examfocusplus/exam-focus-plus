import Link from "next/link";

const videoGroups = [
  {
    title: "Class 5 Christmas Exam Answer Key Discussion 2025",
    description:
      "Watch the Class 5 Christmas Exam 2025 answer key discussions for important subjects. These video classes help students review their answers, understand the correct solutions and identify topics that need more practice. Students can use these discussions along with their textbook and study materials to prepare better for upcoming examinations.",
    afterDescription:
      "After watching each discussion, revise the corresponding textbook chapters and practise similar questions. Use the related study materials below for additional preparation.",
    videos: [
      { subject: "Malayalam 1", href: "https://youtu.be/KO4iF0Iqz1E" },
      { subject: "Malayalam 2", href: "https://youtu.be/bKKDNzhtsNE" },
      { subject: "Hindi", href: "https://youtu.be/RWUsBWEEVws" },
      { subject: "Maths", href: "https://youtu.be/FoZrIJPa3mQ" },
      { subject: "Science", href: "https://youtu.be/vcdrXajvcsA" }
    ],
    related: [
      { title: "Christmas Exam Time Table", href: "/class-5-christmas-timetable-26" },
      { title: "Class 5 Portions", href: "/class-5-portions-26" },
      { title: "Previous Year Question Papers", href: "/class-5-previous-year-questions-26" }
    ]
  },
  {
    title: "Class 6 Christmas Exam Answer Key Discussion 2025",
    description:
      "Find Class 6 Christmas Exam 2025 answer key discussion videos for Malayalam, Hindi, Maths and Science. These subject-wise video lessons help students check their answers and understand the questions discussed in the examination. Students can revise important concepts, clear doubts and improve their preparation by following the discussions.",
    afterDescription:
      "Use these video discussions as a revision resource. For better preparation, refer to the textbook portions and practise questions from previous examinations.",
    videos: [
      { subject: "Malayalam 1", href: "https://youtu.be/8-JnPX6NB6c" },
      { subject: "Malayalam 2", href: "https://youtu.be/uhztqJ6MWTU" },
      { subject: "Hindi", href: "https://youtu.be/leYkAEU1a8k" },
      { subject: "Maths", href: "https://youtu.be/Y32VrYBLcdo" },
      { subject: "Science", href: "https://youtu.be/wKj81c0puww" }
    ],
    related: [
      { title: "Christmas Exam Time Table", href: "/class-6-christmas-timetable-26" },
      { title: "Class 6 Portions", href: "/class-6-portions-26" },
      { title: "Previous Year Question Papers", href: "/class-6-previous-year-questions-26" }
    ]
  },
  {
    title: "Class 8 Christmas Exam Answer Key Discussion 2025",
    description:
      "Prepare for revision with Class 8 Christmas Exam 2025 answer key discussion videos. Subject-wise discussions are provided for Malayalam, Hindi, English, Social Science and Mathematics. Students can use these lessons to review their examination answers, understand the solutions and revise important topics from their syllabus.",
    afterDescription:
      "Watch the relevant subject discussions and make a note of questions that need further revision. You can also explore the related portions and question paper resources below.",
    videos: [
      { subject: "Malayalam 1", href: "https://youtu.be/g7UaemkjD40" },
      { subject: "Malayalam 2", href: "https://youtu.be/RVyb3JXnUC8" },
      { subject: "Hindi", href: "https://youtu.be/SIxJ2ywr4SM" },
      { subject: "English", href: "https://youtu.be/kJ-lGLh21Nk" },
      { subject: "Social Science", href: "https://youtu.be/tw3RbKP53XE" },
      { subject: "Maths", href: "https://youtu.be/s27cQLyGX6k" }
    ],
    related: [
      { title: "Christmas Exam Time Table", href: "/class-8-christmas-timetable-26" },
      { title: "Class 8 Portions", href: "/class-8-portions-26" },
      { title: "Previous Year Question Papers", href: "/class-8-previous-year-questions-26" }
    ]
  },
  {
    title: "Plus Two Christmas Exam Answer Key Discussion 2025",
    description:
      "Check the Plus Two Christmas Exam 2025 answer key discussion videos for Physics and Mathematics. These discussions help Higher Secondary students review their answers, understand problem-solving methods and revise important concepts. Students can use the videos as an additional learning resource while preparing for school examinations and other academic assessments.",
    afterDescription:
      "Revise the related chapters after watching the discussions. Refer to the Plus Two study portions and other available learning resources for further practice.",
    videos: [
      { subject: "Physics", href: "https://youtu.be/V75rrg7aWOc" },
      { subject: "Maths", href: "https://youtu.be/lJz5WOuR3bc" }
    ],
    related: [
      { title: "Plus Two Christmas Exam Time Table", href: "/plus-two-science-christmas-timetable-2026" },
      { title: "Plus Two Portions", href: "/x-portions-26" },
      { title: "Plus Two Study Materials", href: "/plus-two" }
    ]
  }
];

function getYouTubeId(url: string) {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );

  return match ? match[1] : "";
}

export default function VideoClassesPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-3 py-8 dark:bg-gray-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        <header className="mb-10 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-800 px-5 py-10 text-center text-white shadow-lg sm:px-10">
          <p className="mb-3 text-sm font-semibold tracking-widest text-blue-100">
            EXAM FOCUS PLUS
          </p>
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            VIDEO CLASSES
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Watch subject-wise Christmas Exam answer key discussions for
            different classes. Use these video lessons to review answers,
            revise important topics and support your exam preparation.
          </p>
        </header>

        <div className="space-y-12">
          {videoGroups.map((group, index) => (
            <section
              key={group.title}
              className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-7"
            >
              <div className="mb-5 border-b border-gray-200 pb-5 dark:border-gray-700">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Video Lessons {index + 1}
                </p>
                <h2 className="text-xl font-extrabold leading-snug text-gray-900 dark:text-white sm:text-2xl">
                  {group.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-300 sm:text-base">
                  {group.description}
                </p>
              </div>

              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800 dark:text-white">
                <span>▶️</span> Subject-wise Video Discussions
              </h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.videos.map((video) => {
                  const videoId = getYouTubeId(video.href);

                  return (
                    <a
                      key={video.subject}
                      href={video.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={"Watch " + video.subject + " video"}
                      className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
                    >
                      <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-700">
                        {videoId ? (
                          <img
                            src={"https://img.youtube.com/vi/" + videoId + "/hqdefault.jpg"}
                            alt={video.subject + " Christmas Exam answer key discussion video thumbnail"}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-4xl">
                            ▶️
                          </div>
                        )}

                        <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition group-hover:bg-black/30">
                          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-2xl text-white shadow-lg transition group-hover:scale-110">
                            ▶️
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 p-4">
                        <div>
                          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                            Answer Key Discussion 2025
                          </p>
                          <h4 className="mt-1 font-bold text-gray-900 dark:text-white">
                            {video.subject}
                          </h4>
                        </div>
                        <span className="shrink-0 text-sm font-bold text-red-600 dark:text-red-400">
                          Watch ↗️
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>

              <p className="mt-5 text-sm leading-7 text-gray-600 dark:text-gray-300">
                {group.afterDescription}
              </p>

              <div className="mt-6 rounded-xl bg-blue-50 p-4 dark:bg-blue-950/30 sm:p-5">
                <h3 className="mb-4 text-base font-bold text-blue-900 dark:text-blue-200">
                  ✏️ Related Study Materials
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.related.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="rounded-lg border border-blue-100 bg-white px-4 py-3 text-sm font-semibold text-blue-700 transition hover:border-blue-400 hover:bg-blue-100 dark:border-gray-700 dark:bg-gray-900 dark:text-blue-300 dark:hover:bg-gray-800"
                    >
                      📝 {item.title} →
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-10 rounded-2xl bg-indigo-50 p-6 text-center dark:bg-indigo-950/40">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            More Learning Resources
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-300">
            Explore Exam Focus Plus for exam timetables, syllabus portions,
            previous year question papers and more study resources.
          </p>
          <a
            href="https://youtube.com/@examfocusplus-hg7hb?si=wOG98Ov7QOCJw6Yg"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex rounded-lg bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            Visit YouTube Channel ▶️
          </a>
        </section>

        <footer className="mt-10 border-t border-gray-200 pt-6 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
          <p>© 2026 Exam Focus Plus. All Rights Reserved.</p>
        </footer>

      </div>
    </main>
  );
}