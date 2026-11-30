import Link from "next/link";

export default function LatestUpdatesPage() {
  const classes = [
    {
      title: "Class 5",
      icon: "📚",
      description:
        "Explore Class 5 Christmas examination study resources for Kerala syllabus students. Use the available learning materials to revise important textbook topics and prepare for the examination. Students can refer to relevant study notes, question papers and subject resources available on Exam Focus Plus. Visit the Class 5 section regularly for useful academic updates and preparation support throughout the Christmas examination period.",
      href: "/class-5",
    },
    {
      title: "Class 6",
      icon: "✏️",
      description:
        "Prepare for the Class 6 Christmas examination with useful learning resources from Exam Focus Plus. Students can explore subject-wise study materials, revise important lessons and use available question papers for practice. Organised study and regular revision can help students understand their portions better. Visit the Class 6 resource section to find educational updates and learning support for the Kerala syllabus Christmas examination.",
      href: "/class-6",
    },
    {
      title: "Class 7",
      icon: "📝",
      description:
        "Find useful Christmas examination preparation resources for Kerala syllabus Class 7 students. Explore the available subject materials and use previous question papers to understand question patterns and practise important topics. Students can plan their revision according to the examination portions and make time for every subject. Visit the Class 7 section on Exam Focus Plus for study resources and academic updates.",
      href: "/class-7",
    },
    {
      title: "Class 8",
      icon: "📖",
      description:
        "Class 8 students can use Exam Focus Plus to access useful resources for Christmas examination preparation. Refer to available subject-wise materials, practise with question papers and revise textbook lessons according to the examination portions. Regular practice and a clear revision schedule can support better preparation. Visit the Class 8 section to explore the learning materials and educational updates provided for Kerala syllabus students.",
      href: "/class-8",
    },
    {
      title: "Class 9",
      icon: "📓",
      description:
        "Get ready for the Class 9 Christmas examination with organised study resources and learning support. Students can refer to available portions, subject materials and previous question papers to plan their revision. Practising questions and reviewing important textbook concepts can improve examination preparation. Explore the Class 9 section on Exam Focus Plus to find relevant educational resources and updates for Kerala syllabus students.",
      href: "/class-9",
    },
    {
      title: "SSLC Class 10",
      icon: "🎓",
      description:
        "Class 10 students can explore the SSLC section for Christmas examination study resources and academic updates. Use the available portions and previous question papers to understand the syllabus and practise important questions. Give attention to every subject and revise textbook lessons regularly before the examination. Exam Focus Plus provides organised learning resources to support SSLC students in their examination preparation.",
      href: "/sslc",
    },
    {
      title: "Plus One",
      icon: "📒",
      description:
        "Explore Plus One Christmas examination resources for Kerala Higher Secondary students. Students can use available subject-wise portions, previous year question papers and learning materials to prepare for the examination. Plan revision according to the subjects and practise questions regularly to improve understanding. Visit the Plus One section on Exam Focus Plus to access academic resources and useful updates for Higher Secondary examination preparation.",
      href: "/plus-one",
    },
    {
      title: "Plus Two",
      icon: "📑",
      description:
        "Plus Two students can find useful Christmas examination preparation resources through Exam Focus Plus. Refer to subject-wise portions, previous year question papers and available study materials to organise your revision. Practise important questions and review the topics included in the examination syllabus. Visit the Plus Two section regularly for learning resources and academic updates that can support your Higher Secondary examination preparation.",
      href: "/plus-two",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-gray-950 dark:text-gray-100 sm:px-6 sm:py-14">
      <style>{`
        @keyframes updatePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.55; transform: scale(1.06); }
        }

        @keyframes headingGlow {
          0%, 100% { text-shadow: 0 0 0 transparent; }
          50% { text-shadow: 0 0 16px rgba(37, 99, 235, 0.28); }
        }

        @keyframes cardGlow {
          0%, 100% { box-shadow: 0 4px 12px rgba(0,0,0,0.04); }
          50% { box-shadow: 0 8px 28px rgba(37,99,235,0.16); }
        }

        .update-pulse {
          animation: updatePulse 1.8s ease-in-out infinite;
        }

        .heading-glow {
          animation: headingGlow 3s ease-in-out infinite;
        }

        .christmas-glow {
          animation: cardGlow 3.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .update-pulse,
          .heading-glow,
          .christmas-glow {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl">

        <header className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Exam Focus Plus
          </p>

          <h1 className="heading-glow text-3xl font-extrabold sm:text-5xl">
            Latest Updates
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-slate-600 dark:text-gray-300 sm:text-base">
            Welcome to the Latest Updates section of Exam Focus Plus, your
            learning resource platform for Kerala syllabus students. Find
            information about upcoming examinations, newly added study
            materials, question papers and educational video classes. This
            page brings important academic updates together in one place.
            Students can explore class-wise resources, follow examination
            announcements and use the available learning materials to organise
            their preparation throughout the academic year.
          </p>
        </header>

        <section className="mb-14">
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Latest Educational Updates
              </h2>
              <span className="update-pulse rounded-full bg-red-600 px-3 py-1 text-xs font-extrabold tracking-wide text-white">
                NEW UPDATES
              </span>
            </div>

            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-gray-400">
              Check the latest examination resources and video learning
              updates available on Exam Focus Plus.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <article className="christmas-glow rounded-2xl border border-blue-300 bg-white p-6 shadow-sm dark:border-blue-900 dark:bg-gray-900 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-3xl">🎄</span>
                <span className="update-pulse rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
                  LATEST
                </span>
              </div>

              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                Examination Update
              </p>

              <h3 className="mt-2 text-xl font-extrabold">
                Kerala Christmas Exam 2026
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-gray-300">
                Find Christmas examination preparation resources for Kerala
                syllabus students from Class 5 to Class 12. Explore class-wise
                study materials, examination portions and previous question
                papers wherever available. Students can use these resources
                to plan their revision, practise questions and prepare for
                their upcoming examinations. Visit the Christmas examination
                section to find learning resources organised for different
                classes.
              </p>

              <Link
                href="/christmas-exam-2026"
                className="mt-5 inline-flex rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
              >
                View Christmas Exam Resources →
              </Link>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-8">
              <span className="text-3xl">🎬</span>

              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Video Learning
              </p>

              <h3 className="mt-2 text-xl font-extrabold">
                New Video Classes
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-gray-300">
                Watch educational video classes from Exam Focus Plus to
                support your regular studies and examination preparation.
                Video lessons can help students review textbook topics,
                understand important concepts and revise subjects at their
                own pace. Visit the Video Classes section to explore the
                available lessons. You can also subscribe to our YouTube
                channel to follow newly published educational videos and
                learning updates.
              </p>

              <Link
                href="/video-classes"
                className="mt-5 inline-flex rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800"
              >
                Explore Video Classes →
              </Link>
            </article>

          </div>
        </section>

        <section className="mb-14">
          <div className="mb-7 text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
              Class-wise Study Materials
            </p>

            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Christmas Exam 2026 Resources
            </h2>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-slate-600 dark:text-gray-300">
              Choose your class below to explore the available study
              resources. Students can refer to examination portions,
              practise previous question papers and use subject-wise
              learning materials for Christmas examination preparation.
              Check the relevant class section for the resources currently
              available on Exam Focus Plus.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {classes.map((item) => (
              <article
                key={item.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl dark:bg-gray-800">
                  {item.icon}
                </div>

                <h3 className="mt-4 text-xl font-extrabold">
                  {item.title}
                </h3>

                <p className="mt-3 flex-grow text-sm leading-7 text-slate-600 dark:text-gray-300">
                  {item.description}
                </p>

                <Link
                  href={item.href}
                  className="mt-5 inline-flex w-fit items-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600"
                >
                  View Study Resources →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-slate-900 px-6 py-10 text-center text-white dark:bg-gray-800 sm:px-10">
          <div className="text-4xl">▶️</div>

          <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
            Learn with Exam Focus Plus
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-300">
            Explore educational video lessons and study support through
            our YouTube channel. Follow Exam Focus Plus for new video
            classes, subject explanations and examination preparation
            content for Kerala syllabus students. Subscribe to the channel
            to stay connected with our latest learning videos and updates.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/video-classes"
              className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 hover:bg-slate-200"
            >
              Browse Video Classes
            </Link>

            <a
              href="https://youtube.com/@examfocusplus-hg7hb"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white hover:bg-red-700"
            >
              Visit YouTube Channel ↗️
            </a>
          </div>
        </section>

        <div className="mt-10 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
          >
            ← Back to Home
          </Link>
        </div>

      </div>
    </main>
  );
}