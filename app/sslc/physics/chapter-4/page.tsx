import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Physics Chapter 4 Magnetic Effect of Electric Current Notes & Questions Answers | Kerala Syllabus",
  description:
    "Study SSLC Physics Chapter 4 Magnetic Effect of Electric Current. Learn Oersted's experiment, magnetic field, right hand thumb rule, solenoid, electromagnets, Fleming's left hand rule, electric motor and moving coil loudspeaker with important questions and answers.",
  keywords: [
    "SSLC Physics Chapter 4",
    "Magnetic Effect of Electric Current",
    "SSLC Physics Notes",
    "Kerala Syllabus Class 10 Physics",
    "Oersted Experiment",
    "Right Hand Thumb Rule",
    "Solenoid and Electromagnet",
    "Fleming Left Hand Rule",
    "Electric Motor",
    "Moving Coil Loudspeaker",
    "SSLC Physics Questions and Answers",
  ],
  alternates: {
    canonical: "https://examfocusplus.in/sslc/physics/chapter-4",
  },
};

const oneMark = [
  {
    q: "What is the magnetic effect of electric current?",
    a: "The phenomenon in which a magnetic field is formed around a current-carrying conductor is known as the magnetic effect of electricity.",
  },
  {
    q: "Who discovered the magnetic effect of electric current?",
    a: "Hans Christian Oersted discovered the magnetic effect of electric current in 1820.",
  },
  {
    q: "What is the birthplace of Hans Christian Oersted?",
    a: "Denmark.",
  },
  {
    q: "What are magnetic field lines?",
    a: "Magnetic field lines or magnetic flux lines are imaginary lines used to represent and visualise a magnetic field.",
  },
  {
    q: "What is the direction of magnetic field lines outside a bar magnet?",
    a: "From the north pole to the south pole.",
  },
  {
    q: "What is the direction of magnetic field lines inside a bar magnet?",
    a: "From the south pole to the north pole.",
  },
  {
    q: "What is a solenoid?",
    a: "A solenoid is an insulated conductor wound in a spiral shape, with the centres of all turns lying along the same straight line.",
  },
  {
    q: "Which rule is used to find the direction of the magnetic field around a straight current-carrying conductor?",
    a: "Right Hand Thumb Rule.",
  },
  {
    q: "Which rule can also be used to determine the direction of the magnetic field around a current-carrying conductor?",
    a: "Ampere's Swimming Rule.",
  },
  {
    q: "Which rule is used to find the direction of force acting on a current-carrying conductor in a magnetic field?",
    a: "Fleming's Left Hand Rule.",
  },
  {
    q: "What is an electromagnet?",
    a: "An electromagnet is a device that produces a magnetic field using electric current.",
  },
  {
    q: "Which material is commonly used as the core of an electromagnet?",
    a: "Soft iron.",
  },
  {
    q: "What is the motor principle?",
    a: "A current-carrying conductor placed in a magnetic field and free to move experiences a force and tends to deflect. This is called the motor principle.",
  },
  {
    q: "What is the function of a split ring commutator?",
    a: "It reverses the direction of current through the armature coil after every half rotation.",
  },
  {
    q: "What is the function of graphite brushes in a DC motor?",
    a: "Graphite brushes provide electrical contact between the external circuit and the rotating split rings.",
  },
];

const twoMark = [
  {
    q: "Why does a magnetic needle deflect when a bar magnet is brought near it?",
    a: "A magnetic field is present around a bar magnet. This magnetic field exerts a force on the magnetic needle, causing it to deflect.",
  },
  {
    q: "What did Oersted observe when a current-carrying conductor was brought near a magnetic needle?",
    a: "The magnetic needle deflected when current passed through the conductor. This showed that a magnetic field is formed around a current-carrying conductor.",
  },
  {
    q: "What happens to the direction of deflection of a magnetic needle when the direction of current is reversed?",
    a: "The direction of deflection of the magnetic needle is reversed because the direction of the magnetic field around the conductor also reverses.",
  },
  {
    q: "State the Right Hand Thumb Rule.",
    a: "Imagine holding a straight conductor with your right hand so that the thumb points in the direction of current. The curled fingers indicate the direction of the magnetic field around the conductor.",
  },
  {
    q: "State Ampere's Swimming Rule.",
    a: "Imagine a person swimming in the direction of electric current while looking at the magnetic needle. The north pole of the magnetic needle deflects towards the left side of the person.",
  },
  {
    q: "What is the direction of magnetic flux through a coil when current flows clockwise and anticlockwise?",
    a: "When current flows clockwise, magnetic flux is directed into the coil. When current flows anticlockwise, magnetic flux is directed out of the coil.",
  },
  {
    q: "What happens to the magnetic field of a current-carrying coil when the switch is turned off?",
    a: "When the switch is turned off, current stops flowing through the coil. Therefore, the magnetic field produced by the coil disappears.",
  },
  {
    q: "What are the factors affecting the strength of the magnetic field around a current-carrying coil?",
    a: "The number of turns of the coil and the strength of current flowing through it affect the magnetic field strength.",
  },
  {
    q: "What is the effect of increasing the number of turns in a coil?",
    a: "When the number of turns increases, the magnetic strength of the coil increases. The magnetic flux produced by the entire coil also increases.",
  },
  {
    q: "How can the strength of a solenoid be increased?",
    a: "The strength of a solenoid can be increased by increasing the number of turns per unit length, increasing the current and inserting a soft iron core.",
  },
  {
    q: "How can the polarity of a solenoid be identified?",
    a: "If current flows clockwise at an end of a solenoid, that end is the south pole. If current flows anticlockwise, that end is the north pole.",
  },
  {
    q: "Write two differences between a bar magnet and a current-carrying solenoid.",
    a: "A bar magnet produces a permanent magnetic field, whereas a solenoid produces a magnetic field only when current flows. The polarity of a bar magnet cannot be changed easily, whereas the polarity of a solenoid can be changed by reversing the current.",
  },
  {
    q: "Why should metal ornaments be removed before an MRI scan?",
    a: "An MRI scanner produces a very strong magnetic field. Magnetic materials may be strongly attracted towards the scanner and cause accidents. Other metals may also affect the accuracy of the scan.",
  },
  {
    q: "What is magnetic shielding?",
    a: "Magnetic shielding is the use of a suitable magnetic material, such as iron, to prevent magnetic flux from spreading into surrounding areas.",
  },
  {
    q: "What happens to the motion of a conductor if the direction of current alone is reversed?",
    a: "The direction of force and the motion of the conductor are reversed.",
  },
];

const threeMark = [
  {
    q: "Describe Oersted's experiment.",
    a: "A conducting rod is connected in series with a battery and a switch. A magnetic needle is placed close to the conductor. When the switch is turned on, current flows through the conductor and the magnetic needle deflects. When the direction of current is reversed, the direction of deflection also reverses. This proves that a magnetic field is produced around a current-carrying conductor.",
  },
  {
    q: "Explain an experiment to show that magnetic field lines around a straight current-carrying conductor are circular.",
    a: "Pass a copper wire vertically through a cardboard. Arrange small magnetic compasses in a circle around the wire. Connect the wire to a battery and switch. When current flows, the compass needles deflect along circular directions. These observations show that the magnetic field lines around a straight current-carrying conductor are concentric circles.",
  },
  {
    q: "Explain how the Right Hand Thumb Rule helps to find the direction of magnetic field.",
    a: "Hold the current-carrying conductor with the right hand. Point the thumb in the direction of current. The direction in which the remaining fingers curl gives the direction of the magnetic field lines around the conductor.",
  },
  {
    q: "What are the factors that influence the strength of the magnetic field of a solenoid?",
    a: "The strength of the magnetic field of a solenoid depends on: (1) Number of turns per unit length of the solenoid. (2) Strength of current flowing through the solenoid. (3) The nature and cross-sectional area of the core placed inside the solenoid.",
  },
  {
    q: "Explain how a strong electromagnet can be made.",
    a: "Wind a large number of turns of insulated copper wire around a soft iron core. Pass a strong electric current through the coil. Increasing the number of turns per unit length, increasing the current and using a suitable soft iron core help to produce a strong electromagnet.",
  },
  {
    q: "Compare the magnetic field around a bar magnet and a current-carrying solenoid.",
    a: "The magnetic field pattern around a current-carrying solenoid is similar to that around a bar magnet. Both have north and south poles and similar magnetic field lines. However, the magnetic field of a bar magnet is permanent, while that of a solenoid exists only when current flows. The strength and polarity of a solenoid can be changed.",
  },
  {
    q: "What are the factors that determine the direction of force experienced by a current-carrying conductor in a magnetic field?",
    a: "The direction of force depends on the direction of electric current through the conductor and the direction of the magnetic field. Reversing either one reverses the direction of force. Reversing both together keeps the direction of force unchanged.",
  },
  {
    q: "State Fleming's Left Hand Rule and mention its use.",
    a: "Hold the thumb, first finger and second finger of the left hand perpendicular to one another. If the first finger points in the direction of the magnetic field and the second finger points in the direction of current, the thumb indicates the direction of force or motion of the conductor. It is used to find the direction of motion in electric motors.",
  },
  {
    q: "Explain the motor principle.",
    a: "A current-carrying conductor placed in a magnetic field experiences a force when it is free to move. The direction of this force depends on the directions of current and magnetic field. This principle is used in electric motors.",
  },
  {
    q: "What are the main parts of a simple DC electric motor?",
    a: "The main parts are: (1) Magnetic poles. (2) Armature. (3) Axis of rotation. (4) Split ring commutator. (5) Graphite brushes. (6) Battery or DC power supply.",
  },
];

const fiveMark = [
  {
    q: "Explain the working of a simple DC electric motor.",
    a: "An electric motor works on the motor principle. Its armature is a coil of insulated copper wire wound around a soft iron core and placed between the poles of a magnet. When current flows through the armature, the two opposite sides of the coil experience forces in opposite directions according to Fleming's Left Hand Rule. These forces produce a turning effect and rotate the armature. After every half rotation, the split ring commutator reverses the direction of current through the armature. As a result, the turning effect continues in the same direction and the armature rotates continuously. An electric motor converts electrical energy into mechanical energy.",
  },
  {
    q: "Explain the role of the split ring commutator in an electric motor.",
    a: "The split ring commutator consists of two separate conducting halves connected to the two ends of the armature coil. Graphite brushes make contact with the split rings. When the armature completes half a rotation, the split rings change their contact with the brushes. This reverses the direction of current through the armature coil. The force on the two sides of the coil therefore continues to produce rotation in the same direction. Thus, the split ring commutator helps the motor rotate continuously.",
  },
  {
    q: "Explain the working of a moving coil loudspeaker.",
    a: "A moving coil loudspeaker consists mainly of a field magnet, voice coil and paper diaphragm. Audio signals from a microphone are amplified and passed through the voice coil. The voice coil is placed in the magnetic field of the field magnet. When current flows through the coil, it experiences a force and vibrates. These vibrations are transferred to the diaphragm connected to the coil. The diaphragm vibrates and produces sound. The device converts electrical energy into sound energy.",
  },
  {
    q: "What is a BLDC motor? How is it different from an ordinary DC motor?",
    a: "BLDC stands for Brushless Direct Current motor. Unlike an ordinary DC motor, a BLDC motor does not use brushes and split rings. An electronic switching system changes the direction of current as required. Since there is no friction due to brushes rubbing against the rotating parts, BLDC motors are more efficient. BLDC fans can reduce electricity consumption significantly compared with ordinary fans.",
  },
  {
    q: "Explain the importance and applications of electromagnets.",
    a: "Electromagnets produce magnetic fields using electric current. Their strength can be controlled by changing the current and number of turns, and their polarity can be reversed by reversing the current. They are used in cranes to lift scrap iron, electric motors, MRI scanners and many electrical devices. Their magnetic field can be switched on and off, making them useful in practical applications.",
  },
];

const quickFacts = [
  {
    title: "Magnetic effect of electricity",
    text: "A magnetic field is formed around a current-carrying conductor.",
  },
  {
    title: "Oersted",
    text: "Hans Christian Oersted demonstrated the relationship between electricity and magnetism in 1820.",
  },
  {
    title: "Right Hand Thumb Rule",
    text: "Thumb – direction of current; curled fingers – direction of magnetic field.",
  },
  {
    title: "Coil polarity",
    text: "Clockwise current – South pole; Anticlockwise current – North pole (when viewed from that end).",
  },
  {
    title: "Solenoid",
    text: "An insulated conductor wound in a spiral shape.",
  },
  {
    title: "Electromagnet",
    text: "A magnetic field produced using electric current, usually with a soft iron core.",
  },
  {
    title: "Fleming's Left Hand Rule",
    text: "First finger – magnetic field; second finger – current; thumb – force.",
  },
  {
    title: "Motor principle",
    text: "A current-carrying conductor placed in a magnetic field experiences a force.",
  },
  {
    title: "Electric motor",
    text: "Converts electrical energy into mechanical energy.",
  },
  {
    title: "Moving coil loudspeaker",
    text: "Converts electrical energy into sound energy.",
  },
];

const subjects = [
  ["Chemistry", "/sslc/chemistry"],
  ["Biology", "/sslc/biology"],
  ["Mathematics", "/sslc/maths"],
  ["Social Science", "/sslc/social-science"],
  ["English", "/sslc/english"],
  ["Malayalam I", "/sslc/malayalam-1"],
  ["Malayalam II", "/sslc/malayalam-2"],
  ["Hindi", "/sslc/hindi"],
];

function QuestionSection({
  title,
  subtitle,
  questions,
}: {
  title: string;
  subtitle: string;
  questions: { q: string; a: string }[];
}) {
  return (
    <section className="mb-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            {title}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        </div>
        <span className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700">
          {questions.length} Questions
        </span>
      </div>

      <div className="space-y-3">
        {questions.map((item, index) => (
          <details
            key={item.q}
            className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-indigo-200"
          >
            <summary className="flex cursor-pointer list-none items-start gap-3 p-4 sm:p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-sm font-extrabold text-indigo-700">
                {index + 1}
              </span>
              <span className="flex-1 pt-1 text-sm font-bold leading-6 text-slate-800 sm:text-base">
                {item.q}
              </span>
              <span className="mt-1 text-lg font-bold text-indigo-600 transition group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="border-t border-slate-100 bg-indigo-50/40 px-4 py-4 sm:px-5 sm:pl-16">
              <p className="text-sm leading-7 text-slate-700 sm:text-[15px]">
                {item.a}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function ChapterFourPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-800 to-blue-700 text-white">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-blue-300/10" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-indigo-200">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/sslc" className="transition hover:text-white">
              SSLC
            </Link>
            <span>/</span>
            <Link
              href="/sslc/physics"
              className="transition hover:text-white"
            >
              Physics
            </Link>
            <span>/</span>
            <span className="text-white">Chapter 4</span>
          </div>

          <div className="max-w-4xl">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-100">
              Kerala State Syllabus · Class 10 Physics
            </span>

            <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Magnetic Effect of Electric Current
            </h1>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-indigo-100 sm:text-base">
              Complete chapter study materials, important questions and
              answers, scientific rules, experiments and quick revision notes
              for SSLC Physics Chapter 4.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#questions"
                className="rounded-lg bg-white px-5 py-3 text-sm font-extrabold text-indigo-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Study Questions & Answers
              </a>
              <a
                href="#textbook"
                className="rounded-lg border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Textbook PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-9 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8">
        <article className="min-w-0">
          {/* Introduction */}
          <section className="mb-8 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-indigo-600" />
              <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-700">
                Chapter Overview
              </p>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              About This Chapter
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              This chapter explains the relationship between electricity and
              magnetism. It introduces Oersted&apos;s experiment, magnetic
              fields around current-carrying conductors, the Right Hand Thumb
              Rule, solenoids and electromagnets. It also explains the motor
              principle, Fleming&apos;s Left Hand Rule, the working of electric
              motors and moving coil loudspeakers.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                "Magnetic field around a conductor",
                "Oersted's experiment",
                "Right Hand Thumb Rule",
                "Ampere's Swimming Rule",
                "Solenoid and electromagnets",
                "Fleming's Left Hand Rule",
                "Electric motor and commutator",
                "Moving coil loudspeaker",
              ].map((topic) => (
                <div
                  key={topic}
                  className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-700"
                >
                  <span className="text-indigo-600">✓</span>
                  {topic}
                </div>
              ))}
            </div>
          </section>

          {/* Textbook PDF */}
          <section
            id="textbook"
            className="mb-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-700">
              Textbook Resources
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
              SSLC Physics Textbook PDF
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Download or read the Kerala State Syllabus Class 10 Physics
              textbook.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <a
                href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-ENG.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-blue-100 bg-blue-50/70 p-5 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-extrabold text-white">
                    EN
                  </span>
                  <span className="text-xl text-blue-600">↗</span>
                </div>
                <h3 className="mt-4 font-extrabold text-slate-900">
                  English Medium
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Physics Part 1 · Class 10
                </p>
                <span className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition group-hover:bg-blue-700">
                  View Textbook PDF
                </span>
              </a>

              <a
                href="https://oxfordacademykerala.com/wp-content/uploads/2026/03/Physics_-PART-1-MAL.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-emerald-100 bg-emerald-50/70 p-5 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-extrabold text-white">
                    മലയാളം
                  </span>
                  <span className="text-xl text-emerald-600">↗</span>
                </div>
                <h3 className="mt-4 font-extrabold text-slate-900">
                  Malayalam Medium
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Physics Part 1 · Class 10
                </p>
                <span className="mt-4 inline-flex rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition group-hover:bg-emerald-700">
                  View Textbook PDF
                </span>
              </a>
            </div>
          </section>

          {/* Key Concepts */}
          <section className="mb-10">
            <div className="mb-5">
              <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-700">
                Learn the Concepts
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                Important Concepts Explained
              </h2>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-extrabold text-slate-900">
                  1. Magnetic Field Around a Current-Carrying Conductor
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  When electric current passes through a conductor, a magnetic
                  field is formed around it. This was demonstrated by Hans
                  Christian Oersted. The direction of the magnetic field
                  changes when the direction of current is reversed.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-extrabold text-slate-900">
                  2. Right Hand Thumb Rule
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Hold the conductor with your right hand. If the thumb points
                  in the direction of current, the curled fingers show the
                  direction of the magnetic field.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-extrabold text-slate-900">
                  3. Solenoid and Electromagnet
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  A solenoid is a coil of insulated wire wound in a spiral.
                  When current passes through it, a magnetic field is formed.
                  Placing a soft iron core inside the solenoid increases its
                  magnetic strength and produces an electromagnet.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-extrabold text-slate-900">
                  4. Fleming&apos;s Left Hand Rule
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Keep the thumb, first finger and second finger of your left
                  hand perpendicular to one another. The first finger indicates
                  the magnetic field, the second finger indicates current and
                  the thumb indicates force.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-extrabold text-slate-900">
                  5. Electric Motor
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  An electric motor converts electrical energy into mechanical
                  energy. It works on the motor principle. The split ring
                  commutator reverses the current through the armature after
                  every half rotation, allowing continuous rotation.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-extrabold text-slate-900">
                  6. Moving Coil Loudspeaker
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Audio signals pass through a voice coil placed in a magnetic
                  field. The coil vibrates and transfers these vibrations to a
                  diaphragm, which produces sound.
                </p>
              </div>
            </div>
          </section>

          {/* Questions */}
          <section id="questions" className="scroll-mt-6">
            <div className="mb-7 rounded-2xl bg-gradient-to-r from-indigo-900 to-blue-700 p-5 text-white sm:p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-200">
                Exam Preparation
              </p>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                Important Questions and Answers
              </h2>
              <p className="mt-3 text-sm leading-7 text-indigo-100">
                Practice these chapter-based questions to understand the
                concepts and prepare for SSLC Physics examinations.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
                <span className="rounded-full bg-white/15 px-3 py-2">
                  1 Mark
                </span>
                <span className="rounded-full bg-white/15 px-3 py-2">
                  2 Marks
                </span>
                <span className="rounded-full bg-white/15 px-3 py-2">
                  3 Marks
                </span>
                <span className="rounded-full bg-white/15 px-3 py-2">
                  5 Marks
                </span>
              </div>
            </div>

            <QuestionSection
              title="1 Mark Questions and Answers"
              subtitle="Very short answer questions"
              questions={oneMark}
            />

            <QuestionSection
              title="2 Mark Questions and Answers"
              subtitle="Short answer questions"
              questions={twoMark}
            />

            <QuestionSection
              title="3 Mark Questions and Answers"
              subtitle="Brief descriptive questions"
              questions={threeMark}
            />

            <QuestionSection
              title="5 Mark Questions and Answers"
              subtitle="Detailed answer questions"
              questions={fiveMark}
            />
          </section>

          {/* Revision */}
          <section className="mb-10 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm sm:p-7">
            <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-700">
              Last Minute Preparation
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
              Quick Revision Notes
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-500">
              Important definitions, rules and concepts to revise before the
              examination.
            </p>

            <div className="mt-5 space-y-3">
              {quickFacts.map((fact, index) => (
                <div
                  key={fact.title}
                  className="flex gap-3 rounded-xl bg-slate-50 p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-xs font-extrabold text-indigo-700">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {fact.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {fact.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Important Applications */}
          <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <h2 className="text-xl font-extrabold text-slate-900">
              Applications in Everyday Life
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              The magnetic effect of electric current is used in many devices
              and technologies around us.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                {
                  name: "Electromagnetic cranes",
                  description:
                    "Used to lift and move heavy iron and steel materials.",
                },
                {
                  name: "MRI scanners",
                  description:
                    "Use very strong magnetic fields for medical imaging.",
                },
                {
                  name: "Electric motors",
                  description:
                    "Used in fans, mixers and many electrical appliances.",
                },
                {
                  name: "Maglev trains",
                  description:
                    "Use magnetic forces for levitation and movement.",
                },
                {
                  name: "Loudspeakers",
                  description:
                    "Use a voice coil and magnetic field to produce sound.",
                },
                {
                  name: "BLDC fans",
                  description:
                    "Use brushless motors and electronic switching to improve efficiency.",
                },
              ].map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                >
                  <h3 className="font-bold text-slate-900">{item.name}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Navigation */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-700">
              Continue Learning
            </p>
            <h2 className="mt-2 text-xl font-extrabold text-slate-900">
              SSLC Physics Chapters
            </h2>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Link
                href="/sslc/physics/chapter-3"
                className="rounded-xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50"
              >
                <span className="text-xs font-bold text-slate-400">
                  PREVIOUS CHAPTER
                </span>
                <p className="mt-1 font-extrabold text-slate-800">
                  Chapter 3
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  The World of 3 Colours and Vision
                </p>
              </Link>

              <Link
                href="/sslc/physics"
                className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 transition hover:bg-indigo-100"
              >
                <span className="text-xs font-bold text-indigo-600">
                  ALL CHAPTERS
                </span>
                <p className="mt-1 font-extrabold text-indigo-900">
                  SSLC Physics
                </p>
                <p className="mt-1 text-sm text-indigo-700">
                  Explore all Physics study materials
                </p>
              </Link>
            </div>
          </section>
        </article>

        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">
              Chapter Details
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-3 border-b border-slate-100 pb-3">
                <span className="text-slate-500">Class</span>
                <span className="font-bold text-slate-800">SSLC / Class 10</span>
              </div>
              <div className="flex justify-between gap-3 border-b border-slate-100 pb-3">
                <span className="text-slate-500">Subject</span>
                <span className="font-bold text-slate-800">Physics</span>
              </div>
              <div className="flex justify-between gap-3 border-b border-slate-100 pb-3">
                <span className="text-slate-500">Chapter</span>
                <span className="font-bold text-slate-800">04</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">Medium</span>
                <span className="font-bold text-slate-800">English</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">
              Physics Chapters
            </h2>
            <div className="mt-4 space-y-2">
              {[
                ["Chapter 1 - Sound Waves", "/sslc/physics/chapter-1"],
                ["Chapter 2 - Lenses", "/sslc/physics/chapter-2"],
                [
                  "Chapter 3 - Colours and Vision",
                  "/sslc/physics/chapter-3",
                ],
                [
                  "Chapter 4 - Magnetic Effect",
                  "/sslc/physics/chapter-4",
                ],
              ].map(([name, href], index) => (
                <Link
                  key={href}
                  href={href}
                  className={`block rounded-lg px-3 py-3 text-sm font-semibold transition ${
                    index === 3
                      ? "bg-indigo-100 text-indigo-800"
                      : "bg-slate-50 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
                  }`}
                >
                  {name}
                  {index === 3 && (
                    <span className="ml-2 text-[10px] font-extrabold uppercase">
                      Current
                    </span>
                  )}
                </Link>
              ))}
            </div>
            <Link
              href="/sslc/physics"
              className="mt-4 block text-center text-sm font-bold text-indigo-700 hover:text-indigo-900"
            >
              View All Physics Chapters →
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">
              SSLC Subject Resources
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {subjects.map(([name, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-lg bg-slate-50 px-3 py-3 text-center text-xs font-bold text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 to-blue-700 p-5 text-white shadow-lg">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-200">
              Exam Focus Plus
            </span>
            <h2 className="mt-3 text-xl font-black leading-snug">
              Prepare Better. Learn Smarter.
            </h2>
            <p className="mt-3 text-sm leading-6 text-indigo-100">
              Access study materials, question papers, answer keys and video
              lessons for Kerala school examinations.
            </p>
            <Link
              href="/"
              className="mt-5 inline-flex rounded-lg bg-white px-4 py-3 text-xs font-extrabold text-indigo-900 transition hover:bg-blue-50"
            >
              Explore Study Materials →
            </Link>
          </div>

          <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                ▶
              </span>
              <div>
                <h2 className="font-extrabold text-slate-900">
                  Video Classes
                </h2>
                <p className="text-xs text-slate-500">
                  Learn through video lessons
                </p>
              </div>
            </div>
            <a
              href="https://www.youtube.com/@examfocusplus-hg7hb"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block rounded-lg border border-red-200 px-4 py-3 text-center text-sm font-bold text-red-600 transition hover:bg-red-50"
            >
              Visit YouTube Channel →
            </a>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-7 text-center sm:px-6 md:flex-row md:items-center md:justify-between md:text-left lg:px-8">
          <div>
            <p className="font-extrabold text-slate-900">Exam Focus Plus</p>
            <p className="mt-1 text-xs text-slate-500">
              Kerala School Study Materials and Exam Updates
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-500">
            <Link href="/" className="hover:text-indigo-700">
              Home
            </Link>
            <Link href="/sslc" className="hover:text-indigo-700">
              SSLC
            </Link>
            <Link href="/sslc/physics" className="hover:text-indigo-700">
              Physics
            </Link>
            <a
              href="https://www.youtube.com/@examfocusplus-hg7hb"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-700"
            >
              YouTube
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}