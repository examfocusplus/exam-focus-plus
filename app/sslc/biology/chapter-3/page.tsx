
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Biology Chapter 3 Behind Sensations Notes & Questions Answers | Kerala Syllabus",
  description:
    "SSLC Biology Chapter 3 Behind Sensations complete notes, important questions and answers in English Medium. Kerala State Syllabus Class 10 Biology.",
  alternates: {
    canonical: "https://examfocusplus.in/sslc/biology/chapter-3",
  },
};

type Question = {
  question: string;
  answer: string;
};

type QuestionGroup = {
  mark: string;
  description: string;
  questions: Question[];
};

const questionGroups: QuestionGroup[] = [
  {
    mark: "1 Mark Questions",
    description: "Very short answer questions",
    questions: [
      {
        question: "What are stimuli?",
        answer:
          "Stimuli are the circumstances or changes that lead to responses in living beings.",
      },
      {
        question: "What are the two types of stimuli?",
        answer: "External stimuli and internal stimuli.",
      },
      {
        question: "What are sensory receptors?",
        answer:
          "Specialised cells or nerve endings that recognise stimuli are called sensory receptors.",
      },
      {
        question: "What is receptor potential?",
        answer:
          "The electrical impulses produced in receptors in response to external and internal stimuli are called receptor potential.",
      },
      {
        question: "What is action potential?",
        answer:
          "When receptor potential reaches a higher level, action potential is formed in the neurons associated with the receptors.",
      },
      {
        question: "What are nerve impulses?",
        answer:
          "Action potentials travelling through neurons are called nerve impulses.",
      },
      {
        question: "What are the two types of senses?",
        answer: "General senses and special senses.",
      },
      {
        question: "Name any four general senses.",
        answer: "Touch, pain, heat and pressure.",
      },
      {
        question: "Name the special senses.",
        answer: "Vision, hearing, taste and smell.",
      },
      {
        question: "Which receptors help us to detect light?",
        answer: "Photoreceptors.",
      },
      {
        question: "Which receptors help us to detect sound?",
        answer: "Mechanoreceptors.",
      },
      {
        question: "Which receptors help us to detect taste and smell?",
        answer: "Chemoreceptors.",
      },
      {
        question: "What is the transparent anterior part of the eye?",
        answer: "Cornea.",
      },
      {
        question: "Which part of the eye regulates the amount of light entering it?",
        answer: "Iris.",
      },
      {
        question: "What is the aperture at the centre of the iris called?",
        answer: "Pupil.",
      },
      {
        question: "Which pigment gives colour to the iris?",
        answer: "Melanin.",
      },
      {
        question: "Which cells help us to see in dim light?",
        answer: "Rod cells.",
      },
      {
        question: "Which cells help us to recognise colours?",
        answer: "Cone cells.",
      },
      {
        question: "Which pigment is present in rod cells?",
        answer: "Rhodopsin.",
      },
      {
        question: "Which vitamin is essential for the formation of retinal?",
        answer: "Vitamin A.",
      },
      {
        question: "What is the yellow spot?",
        answer:
          "The region in the middle of the retina where cone cells are abundant is called the yellow spot or macula.",
      },
      {
        question: "What is the blind spot?",
        answer:
          "The part of the retina where the optic nerve originates and photoreceptor cells are absent is called the blind spot.",
      },
      {
        question: "What is the power of accommodation?",
        answer:
          "The ability of the eye to focus images of both near and distant objects accurately on the retina is called the power of accommodation.",
      },
      {
        question: "Which fluid maintains the shape of the eyeball?",
        answer: "Vitreous humour.",
      },
      {
        question: "Which gland produces tears?",
        answer: "Lacrimal glands.",
      },
      {
        question: "Which enzyme in tears helps prevent infection?",
        answer: "Lysozyme.",
      },
      {
        question: "What is binocular fusion?",
        answer:
          "The process by which the brain compares and combines the slightly different images received from both eyes is called binocular fusion.",
      },
      {
        question: "Which chromosome carries the gene for blue cone pigment?",
        answer: "Chromosome 7.",
      },
      {
        question: "What is the transparent membrane that protects the anterior part of the eye?",
        answer: "Conjunctiva.",
      },
      {
        question: "Which lens is used to correct short-sightedness?",
        answer: "Concave lens.",
      },
      {
        question: "Which lens is used to correct astigmatism?",
        answer: "Cylindrical lens.",
      },
      {
        question: "What is cataract?",
        answer: "The condition in which the eye lens becomes opaque is called cataract.",
      },
      {
        question: "Which part of the ear vibrates when sound waves enter?",
        answer: "Tympanum or eardrum.",
      },
      {
        question: "Name the three ear ossicles.",
        answer: "Malleus, incus and stapes.",
      },
      {
        question: "Which nerve carries hearing impulses to the brain?",
        answer: "Auditory nerve.",
      },
      {
        question: "Where are the auditory receptors located?",
        answer: "In the Organ of Corti.",
      },
      {
        question: "Which fluid is present in the upper and lower chambers of the cochlea?",
        answer: "Perilymph.",
      },
      {
        question: "Which fluid is present in the middle chamber of the cochlea?",
        answer: "Endolymph.",
      },
      {
        question: "Which part of the ear helps maintain body balance?",
        answer: "Vestibular system of the inner ear.",
      },
      {
        question: "Which nerve carries impulses related to body balance?",
        answer: "Vestibular nerve.",
      },
      {
        question: "Which organ helps detect smell?",
        answer: "Nose.",
      },
      {
        question: "Which receptors help to detect smell?",
        answer: "Olfactory receptors.",
      },
      {
        question: "In which fluid do smell-producing particles dissolve?",
        answer: "Mucus.",
      },
      {
        question: "Which receptors help to detect taste?",
        answer: "Chemoreceptors in the taste buds.",
      },
      {
        question: "How many chemoreceptors are present approximately in a taste bud?",
        answer: "About 100 chemoreceptors.",
      },
      {
        question: "Name the six main tastes recognised by humans.",
        answer: "Sweet, sour, salty, pungent, bitter and umami.",
      },
      {
        question: "What is the largest organ of the human body that detects touch?",
        answer: "Skin.",
      },
      {
        question: "Which skin receptors detect pain and temperature fluctuations?",
        answer: "Independent nerve endings.",
      },
      {
        question: "Which skin receptors detect vibration?",
        answer: "Pacinian corpuscles.",
      },
      {
        question: "Which skin receptors help identify the movement of hairs?",
        answer: "Root hair plexus.",
      },
    ],
  },
  {
    mark: "2 Mark Questions",
    description: "Short answer questions",
    questions: [
      {
        question: "Differentiate between external stimuli and internal stimuli.",
        answer:
          "External stimuli originate from the surroundings outside the body, such as light, sound and temperature. Internal stimuli originate within the body, such as changes in water level, hunger and body temperature.",
      },
      {
        question: "Differentiate between general senses and special senses.",
        answer:
          "General senses are detected by receptors distributed in the skin, muscles, joints, internal organs and blood vessels. Special senses such as vision, hearing, taste and smell are detected by receptors concentrated in specific sense organs.",
      },
      {
        question: "What is the difference between receptor potential and action potential?",
        answer:
          "Receptor potential is the electrical change produced in sensory receptors by a stimulus. When the stimulation reaches the required level, action potential is formed in the associated neuron and travels as a nerve impulse.",
      },
      {
        question: "Write two functions of the conjunctiva.",
        answer:
          "1. It protects the eye and keeps its surface moist and lubricated.\n2. It helps prevent dust, germs and other particles from entering the eye.",
      },
      {
        question: "What are the functions of tears?",
        answer:
          "Tears keep the surface of the eye moist, provide nutrients and remove waste materials. The enzyme lysozyme present in tears helps protect the eye from infections.",
      },
      {
        question: "Differentiate between aqueous humour and vitreous humour.",
        answer:
          "Aqueous humour is a watery fluid present between the cornea and lens. It supplies nutrients and oxygen to the cornea and lens and helps regulate pressure. Vitreous humour is a transparent jelly-like substance between the lens and retina that maintains the shape of the eyeball.",
      },
      {
        question: "What are the functions of the iris?",
        answer:
          "The iris regulates the size of the pupil and controls the amount of light entering the eye. Melanin present in the iris gives it its characteristic colour and absorbs ultraviolet rays.",
      },
      {
        question: "Differentiate between rod cells and cone cells.",
        answer:
          "Rod cells help in vision in dim light and in shades of black and white. Cone cells function in bright light and help us recognise colours.",
      },
      {
        question: "What are the functions of bipolar cells and ganglion cells in the retina?",
        answer:
          "Bipolar cells transmit impulses from photoreceptor cells to ganglion cells. Ganglion cells transmit impulses from bipolar cells to the optic nerve.",
      },
      {
        question: "What is the importance of the yellow spot and blind spot?",
        answer:
          "The yellow spot has a high concentration of cone cells and provides clear vision. The blind spot has no photoreceptor cells, so images falling on this region cannot be detected.",
      },
      {
        question: "How does the pupil respond to intense light and dim light?",
        answer:
          "In intense light, circular muscles of the iris contract and the pupil becomes smaller. In dim light, radial muscles contract and the pupil becomes larger, allowing more light to enter.",
      },
      {
        question: "What is the role of ciliary muscles in accommodation?",
        answer:
          "Ciliary muscles change the curvature of the lens by altering the tension of the ligaments. This enables the eye to focus near and distant objects on the retina.",
      },
      {
        question: "What is the role of glutamate in vision?",
        answer:
          "Glutamate is the primary neurotransmitter in photoreceptors. Changes in its production in darkness and light influence the activity of on and off bipolar cells, helping the brain recognise light and darkness.",
      },
      {
        question: "Why do we perceive a single image even though both eyes form images?",
        answer:
          "Each eye receives light from a slightly different angle. The brain compares and combines the two images through binocular fusion, resulting in a single image and 3D vision.",
      },
      {
        question: "What is colour blindness?",
        answer:
          "Colour blindness is a condition in which a person has difficulty distinguishing certain colours due to defects in the cone cells or the pigments they contain.",
      },
      {
        question: "Why are men more affected by red-green colour blindness?",
        answer:
          "The genes responsible for red and green cone pigments are located on the X chromosome. Since males have only one X chromosome, a defective gene on it can cause colour blindness.",
      },
      {
        question: "What are the functions of the pinna?",
        answer:
          "The pinna directs sound waves into the auditory canal and helps identify the direction from which sound originates. It also offers some protection against foreign particles.",
      },
      {
        question: "What are the functions of the auditory canal?",
        answer:
          "It directs sound waves towards the tympanum. Hair, earwax and sebum in the canal help prevent dust and germs from entering the ear.",
      },
      {
        question: "What is the function of the Eustachian canal?",
        answer:
          "It connects the middle ear to the pharynx and balances the air pressure on both sides of the tympanum. It also helps drain mucus and fluids from the middle ear.",
      },
      {
        question: "Differentiate between perilymph and endolymph.",
        answer:
          "Perilymph fills the upper and lower chambers of the cochlea. Endolymph fills the middle chamber of the cochlea.",
      },
      {
        question: "How does the Organ of Corti help in hearing?",
        answer:
          "The Organ of Corti contains auditory receptor hair cells. Vibrations stimulate these hair cells and generate impulses that travel to the brain through the auditory nerve.",
      },
      {
        question: "How does the vestibular system help maintain body balance?",
        answer:
          "Movement of endolymph stimulates hair cells in the semicircular canals during rotational movement. Hair cells in the utricle and saccule respond to linear movement. The impulses reach the brain through the vestibular nerve and help maintain balance.",
      },
      {
        question: "How do olfactory receptors help us recognise smell?",
        answer:
          "Smell-producing particles dissolve in the mucus of the nasal cavity and stimulate olfactory receptor neurons. The impulses produced travel through the olfactory nerve to the brain, creating the sensation of smell.",
      },
      {
        question: "How do taste buds help us recognise taste?",
        answer:
          "Food substances dissolve in saliva and enter the pores of the taste buds. They stimulate chemoreceptors, producing impulses that reach the brain through nerves and create the sensation of taste.",
      },
      {
        question: "Write the functions of Merkel discs and Meissner corpuscles.",
        answer:
          "Merkel discs detect touch, pressure and movement of hairs. Meissner corpuscles help recognise the shape, quantity and structure of objects.",
      },
      {
        question: "What is nociception?",
        answer:
          "Nociception is the process of identifying pain. Specialised nerve endings called nociceptors detect harmful stimuli and transmit impulses towards the spinal cord and brain.",
      },
      {
        question: "How does Vitamin A deficiency affect vision?",
        answer:
          "Vitamin A is required for the formation of retinal, a component of visual pigments. Its deficiency can cause night blindness. Prolonged deficiency can lead to xerophthalmia and opacity of the cornea.",
      },
      {
        question: "What is the importance of eye donation?",
        answer:
          "Eye donation makes corneal transplantation possible. A donated cornea can help restore vision in people who have lost sight due to corneal damage.",
      },
      {
        question: "What is the importance of the Snellen chart?",
        answer:
          "The Snellen chart is used to test visual acuity. A person reads letters or symbols of decreasing sizes from a specified distance, and the result is recorded as a fraction.",
      },
      {
        question: "How can hearing impairment be prevented?",
        answer:
          "Avoid prolonged exposure to loud sounds, keep the volume of headphones low, use ear protection in noisy environments and seek medical attention for hearing problems.",
      },
    ],
  },
  {
    mark: "3 Mark Questions",
    description: "Short descriptive questions",
    questions: [
      {
        question: "Explain how the body responds when a person sees a friend.",
        answer:
          "1. Light rays from the friend enter the eyes and an image is formed on the retina.\n2. Nerve impulses travel from the eyes to the brain, where the image is analysed and recognised.\n3. The brain sends instructions to the muscles, and muscular activities produce the response.",
      },
      {
        question: "Explain the layers of the eye and their functions.",
        answer:
          "The sclera is the outer layer that provides firmness and protection. The choroid is the middle layer that supplies oxygen and nutrients to the retina and helps regulate temperature. The retina is the inner layer containing photoreceptors where the image is formed.",
      },
      {
        question: "Explain the functions of rods and cones.",
        answer:
          "Rod cells contain rhodopsin and function in dim light, helping us see in shades of black and white. Cone cells contain photopsin and function in bright light. They help recognise colours. Three types of cone cells are sensitive to short, medium and long wavelengths.",
      },
      {
        question: "Explain the process of accommodation while viewing distant and near objects.",
        answer:
          "While viewing a distant object, ciliary muscles relax, ligaments become stretched and the lens becomes thinner. While viewing a near object, ciliary muscles contract, ligaments become relaxed and the lens becomes more convex. These changes help focus the image on the retina.",
      },
      {
        question: "Explain how the pupil size is regulated.",
        answer:
          "The iris contains circular and radial muscles. In intense light, circular muscles contract and the pupil becomes smaller to reduce the amount of light entering the eye. In dim light, radial muscles contract and the pupil becomes larger to allow more light to enter.",
      },
      {
        question: "Explain how vision is produced in the presence and absence of light.",
        answer:
          "In darkness, photoreceptors continuously release glutamate. On bipolar cells are inactivated and off bipolar cells are activated, producing impulses that indicate darkness. In light, photoreceptors stop releasing glutamate. On bipolar cells become active and off bipolar cells become inactive, producing impulses that indicate vision.",
      },
      {
        question: "Explain how colour vision is made possible.",
        answer:
          "The retina contains three types of cone cells: S-cones sensitive to blue light, M-cones sensitive to green light and L-cones sensitive to red light. Different combinations of stimulation of these cones produce different colour sensations. Stimulation of all three types together creates the sensation of white light.",
      },
      {
        question: "Explain binocular fusion and its importance.",
        answer:
          "Each eye receives light from a different angle and forms a slightly different image. These images reach the visual cortex through the optic nerves. The brain compares and combines them through binocular fusion. This produces 3D vision and helps us perceive depth and distance.",
      },
      {
        question: "Explain the path of sound waves through the ear.",
        answer:
          "The pinna collects sound waves and directs them through the auditory canal to the tympanum. Vibrations pass through the malleus, incus and stapes to the oval window. Fluid movement in the cochlea stimulates hair cells in the Organ of Corti. Impulses travel through the auditory nerve to the brain.",
      },
      {
        question: "Explain how the inner ear maintains body balance.",
        answer:
          "The vestibular system consists of three semicircular canals, the vestibule and hair cells. Rotational movement of the head moves endolymph in the semicircular canals and stimulates hair cells. Linear movement stimulates hair cells in the utricle and saccule. Impulses travel through the vestibular nerve to the brain, which maintains balance.",
      },
      {
        question: "Explain the process of sensing smell.",
        answer:
          "Smell-producing particles enter the nasal cavity during breathing. They dissolve in mucus secreted by the mucous membrane and stimulate olfactory receptor neurons. The impulses produced travel through the olfactory nerve to the brain, where the sensation of smell is recognised.",
      },
      {
        question: "Explain the process of sensing taste.",
        answer:
          "Food substances dissolve in saliva and enter the pores of the papillae. Microvilli of chemoreceptors in the taste buds detect these substances. Impulses generated in the receptors travel through nerves to the brain, producing the sensation of taste.",
      },
      {
        question: "Explain the functions of any three receptors in the skin.",
        answer:
          "1. Independent nerve endings detect pain and temperature fluctuations.\n2. Meissner corpuscles help identify the shape, quantity and structure of objects.\n3. Pacinian corpuscles detect vibration and high-frequency touch.",
      },
      {
        question: "What are the causes and treatments of common eye disorders?",
        answer:
          "Short-sightedness may be caused by an enlarged eyeball and is corrected using concave lenses. Long-sightedness is corrected using convex lenses. Cataract occurs when the lens becomes opaque and may be treated through surgery. Vitamin A deficiency can cause night blindness.",
      },
      {
        question: "Explain how noise pollution can cause hearing impairment.",
        answer:
          "Exposure to loud sounds can damage the delicate structures and sensory hair cells in the inner ear. Short exposure to very loud sounds and prolonged exposure to moderately loud sounds can cause permanent hearing impairment. Avoiding loud noise and using ear protection help prevent damage.",
      },
    ],
  },
  {
    mark: "4 Mark Questions",
    description: "Detailed answer questions",
    questions: [
      {
        question: "Describe the structure and functions of the three layers of the eye.",
        answer:
          "1. Sclera: The outer layer provides firmness and protection. Its transparent anterior part is the cornea, through which light enters.\n2. Choroid: The middle layer supplies oxygen and nutrients to the retina and helps regulate temperature. The iris and ciliary muscles are associated with this layer. The iris regulates pupil size, while ciliary muscles adjust lens curvature.\n3. Retina: The inner layer contains photoreceptor cells. Rod cells help vision in dim light and cone cells help vision in bright light and colour recognition. Bipolar cells transmit impulses to ganglion cells, which carry them to the optic nerve.",
      },
      {
        question: "Explain the changes in the eye while viewing near and distant objects.",
        answer:
          "The eye changes the curvature of its lens to focus objects clearly on the retina. This is called accommodation.\n\nWhile viewing distant objects:\n- Ciliary muscles relax.\n- Ligaments become stretched.\n- The lens becomes thinner and less convex.\n\nWhile viewing near objects:\n- Ciliary muscles contract.\n- Ligaments become relaxed.\n- The lens becomes thicker and more convex.",
      },
      {
        question: "Explain the mechanism of hearing with the help of the parts of the ear.",
        answer:
          "1. The pinna collects sound waves and directs them into the auditory canal.\n2. Sound waves vibrate the tympanum.\n3. Vibrations pass through the ear ossicles: malleus, incus and stapes.\n4. The stapes transfers vibrations to the oval window.\n5. Fluid movement in the cochlea stimulates hair cells in the Organ of Corti.\n6. The impulses reach the brain through the auditory nerve, producing the sensation of hearing.",
      },
      {
        question: "Explain the mechanism by which the vestibular system maintains body balance.",
        answer:
          "The vestibular system consists of three semicircular canals and the vestibule, which contains the utricle and saccule. The semicircular canals are arranged perpendicular to one another. During rotational movement of the head, endolymph moves and stimulates hair cells in the canals. Linear movement stimulates hair cells in the utricle and saccule. These impulses reach the brain through the vestibular nerve. The brain combines this information with impulses from the eyes and muscles to maintain body balance.",
      },
      {
        question: "Describe the different eye disorders and their causes.",
        answer:
          "1. Short-sightedness: The image forms in front of the retina; it may be associated with an enlarged eyeball.\n2. Long-sightedness: The image tends to form behind the retina.\n3. Astigmatism: Unequal curvature of the cornea or lens causes blurred vision.\n4. Cataract: The eye lens becomes opaque.\n5. Glaucoma: Increased pressure due to improper reabsorption of aqueous humour damages the optic nerve.\n6. Conjunctivitis: Infection of the conjunctiva.\n7. Diabetic retinopathy: Damage to retinal blood vessels due to uncontrolled diabetes.\n8. Night blindness: Often caused by Vitamin A deficiency.",
      },
      {
        question: "Explain how the sense of smell and taste are produced.",
        answer:
          "Smell: Smell-producing particles enter the nasal cavity and dissolve in mucus. They stimulate olfactory receptor neurons. The impulses travel through the olfactory nerve to the brain, producing the sensation of smell.\n\nTaste: Food substances dissolve in saliva and enter the pores of the taste buds. They stimulate chemoreceptors. The impulses travel through nerves to the brain and produce the sensation of taste.",
      },
    ],
  },
  {
    mark: "5 Mark Questions",
    description: "Long answer questions",
    questions: [
      {
        question: "Explain the structure of the human eye and the process of vision.",
        answer:
          "The human eye has three main layers. The sclera is the outer protective layer, the choroid is the middle layer and the retina is the inner layer containing photoreceptors. The cornea allows light to enter. The iris regulates the pupil size, while the lens focuses light on the retina.\n\nThe image formed on the retina stimulates rod and cone cells. Rod cells function in dim light, while cone cells help in bright light and colour vision. Photoreceptors produce changes in glutamate release, which influence bipolar cells. Impulses pass from bipolar cells to ganglion cells and then through the optic nerve to the visual centre of the brain. The brain interprets these impulses and vision is produced.",
      },
      {
        question: "Describe the role of photoreceptors in vision and explain colour vision.",
        answer:
          "The retina contains two types of photoreceptors: rods and cones. Rod cells are numerous and contain rhodopsin. They help vision in dim light and in shades of black and white. Cone cells contain photopsin and function in bright light.\n\nThere are three types of cone cells. S-cones are sensitive to short wavelengths corresponding to blue light. M-cones are sensitive to medium wavelengths corresponding to green light. L-cones are sensitive to long wavelengths corresponding to red light. Different combinations of stimulation of these cones produce different colour sensations. Stimulation of red and green cones together produces yellow, while stimulation of all three types produces white.",
      },
      {
        question: "Explain the structure and functioning of the human ear.",
        answer:
          "The human ear consists of the outer ear, middle ear and inner ear.\n\nThe outer ear includes the pinna and auditory canal. It collects sound waves and directs them towards the tympanum. The middle ear contains the ear ossicles: malleus, incus and stapes. They transmit and amplify vibrations. The Eustachian canal helps maintain equal air pressure on both sides of the tympanum.\n\nThe inner ear contains the cochlea and vestibular system. The cochlea contains three chambers filled with perilymph and endolymph. The Organ of Corti contains auditory receptor hair cells. Vibrations stimulate these cells and generate impulses. These impulses reach the brain through the auditory nerve and produce hearing.",
      },
      {
        question: "Explain the role of different sense organs and receptors in recognising stimuli.",
        answer:
          "The body recognises stimuli through specialised sensory receptors.\n\n1. Eyes contain photoreceptors that detect light and help vision.\n2. Ears contain mechanoreceptors that detect sound vibrations and help maintain body balance.\n3. Nose contains olfactory chemoreceptors that detect smell-producing particles.\n4. Tongue contains chemoreceptors in taste buds that detect dissolved food substances.\n5. Skin contains different receptors that detect touch, pressure, pain, temperature and vibration.\n\nThese receptors produce electrical impulses in response to stimuli. The impulses travel through sensory nerves to the brain, where they are interpreted and suitable responses are produced.",
      },
      {
        question: "Explain the importance of protecting the eyes and ears. Suggest suitable preventive measures.",
        answer:
          "Eyes and ears are important sense organs that help us interact with the surroundings. Their health must be protected through suitable habits.\n\nEye care:\n- Wash eyes with clean water when necessary.\n- Eat food rich in Vitamin A.\n- Avoid looking directly at intense light.\n- Reduce unnecessary screen time and take regular breaks.\n- Maintain proper lighting while reading.\n- Have regular eye examinations.\n- Seek medical attention for vision problems.\n\nEar care:\n- Avoid prolonged exposure to loud sounds.\n- Keep headphone volume at a safe level.\n- Use ear protection in noisy environments.\n- Do not insert sharp objects into the ear.\n- Seek medical advice for ear pain or hearing difficulty.\n\nEarly detection and proper treatment help prevent serious damage to vision and hearing.",
      },
    ],
  },
];

const chapters = [
  { number: "01", title: "Genetics of Life", href: "/sslc/biology/chapter-1" },
  { number: "02", title: "Paths of Evolution", href: "/sslc/biology/chapter-2" },
  { number: "03", title: "Behind Sensations", href: "/sslc/biology/chapter-3" },
  { number: "04", title: "Chapter 4", href: "/sslc/biology/chapter-4" },
  { number: "05", title: "Chapter 5", href: "/sslc/biology/chapter-5" },
];

const topics = [
  "Stimuli and Responses",
  "Receptors and Impulses",
  "Sensory Receptors and Senses",
  "Structure of the Eye",
  "Layers of the Eye",
  "Eye Chambers and Humours",
  "Pupil and Accommodation",
  "Retina and Photoreceptors",
  "Colour Vision",
  "Binocular Fusion",
  "Eye Diseases and Disorders",
  "Protection of the Eye",
  "Hearing",
  "Structure of the Ear",
  "Mechanism of Hearing",
  "Body Balance",
  "Olfaction",
  "Taste",
  "Receptors in the Skin",
  "Sensory Diversity in Organisms",
];

const quickLinks = [
  { title: "Textbook PDF", href: "#textbook" },
  { title: "Important Questions", href: "#important-questions" },
  { title: "Chapter Topics", href: "#chapter-topics" },
  { title: "Previous Chapter", href: "/sslc/biology/chapter-2" },
  { title: "Next Chapter", href: "/sslc/biology/chapter-4" },
];

const otherSubjects = [
  { title: "Physics", href: "/sslc/physics" },
  { title: "Chemistry", href: "/sslc/chemistry" },
  { title: "Biology", href: "/sslc/biology" },
  { title: "Mathematics", href: "/sslc/maths" },
  { title: "Social Science", href: "/sslc/social-science" },
];

export default function BiologyChapter3Page() {
  const totalQuestions = questionGroups.reduce(
    (total, group) => total + group.questions.length,
    0
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
        >
          <Link href="/" className="transition hover:text-indigo-600">
            Home
          </Link>
          <span>/</span>
          <Link href="/sslc" className="transition hover:text-indigo-600">
            SSLC
          </Link>
          <span>/</span>
          <Link
            href="/sslc/biology"
            className="transition hover:text-indigo-600"
          >
            Biology
          </Link>
          <span>/</span>
          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
            Chapter 3
          </span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Main Content */}
          <div className="min-w-0 space-y-6 lg:col-span-8">
            {/* Hero */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-700 to-indigo-600 px-6 py-8 text-white shadow-xl sm:px-8 sm:py-10">
              <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-indigo-300/10 blur-2xl" />

              <div className="relative">
                <div className="mb-4 inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-100">
                  Kerala State Syllabus · Class 10 Biology
                </div>

                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-100">
                  SSLC Biology · Chapter 03
                </p>

                <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.6rem]">
                  Behind Sensations
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-indigo-50 sm:text-base">
                  Study the fascinating processes behind our senses, sensory
                  receptors, vision, hearing, smell, taste and the way our
                  nervous system responds to the world around us.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1.5 text-xs font-semibold">
                    Chapter 3
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1.5 text-xs font-semibold">
                    English Medium
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1.5 text-xs font-semibold">
                    {totalQuestions} Important Questions
                  </span>
                </div>
              </div>
            </section>

            {/* Introduction */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-lg dark:bg-indigo-950">
                  <span aria-hidden="true">📘</span>
                </span>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    About This Chapter
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    SSLC Biology · Chapter Overview
                  </p>
                </div>
              </div>

              <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                Our body continuously recognises changes in the internal and
                external environment and responds to them. Sensory receptors
                detect different stimuli and produce impulses. These impulses
                are carried to the brain, where they are interpreted and
                suitable responses are coordinated. This chapter explains the
                structure and functions of the sense organs, including the
                mechanisms of vision, hearing, smell, taste and touch.
              </p>
            </section>

            {/* Textbook PDF */}
            <section
              id="textbook"
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Study Material
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
                    Chapter 3 Textbook PDF
                  </h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Behind Sensations · Biology X
                  </p>
                </div>
                <span className="rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-600 dark:bg-red-950/40 dark:text-red-400">
                  PDF
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-xl dark:bg-red-950">
                      📄
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white">
                        Biology Chapter 3 – English Medium
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Behind Sensations · Textbook
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <a
                      href="/pdf/sslc-biology-chapter-3-em.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-indigo-600 px-4 py-2.5 text-center text-sm font-bold text-white transition hover:bg-indigo-700"
                    >
                      View PDF
                    </a>
                    <a
                      href="/pdf/sslc-biology-chapter-3-em.pdf"
                      download
                      className="rounded-lg border border-indigo-200 bg-white px-4 py-2.5 text-center text-sm font-bold text-indigo-700 transition hover:bg-indigo-50 dark:border-slate-600 dark:bg-slate-900 dark:text-indigo-300 dark:hover:bg-slate-800"
                    >
                      Download
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="rounded-md bg-slate-100 px-2.5 py-1.5 dark:bg-slate-800">
                  Class 10
                </span>
                <span className="rounded-md bg-slate-100 px-2.5 py-1.5 dark:bg-slate-800">
                  Biology
                </span>
                <span className="rounded-md bg-slate-100 px-2.5 py-1.5 dark:bg-slate-800">
                  English Medium
                </span>
              </div>
            </section>

            {/* Important Questions */}
            <section
              id="important-questions"
              className="scroll-mt-24 space-y-5"
            >
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      Exam Preparation
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
                      Important Questions & Answers
                    </h2>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      Chapter-wise questions arranged according to marks.
                    </p>
                  </div>
                  <div className="rounded-xl bg-indigo-50 px-4 py-3 text-center dark:bg-indigo-950/50">
                    <p className="text-2xl font-extrabold text-indigo-700 dark:text-indigo-300">
                      {totalQuestions}
                    </p>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      Questions
                    </p>
                  </div>
                </div>
              </div>

              {questionGroups.map((group, groupIndex) => (
                <div
                  key={group.mark}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-gradient-to-r from-indigo-950 to-indigo-800 px-5 py-4 dark:border-slate-800 dark:from-indigo-950/50 dark:to-slate-900 sm:px-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-sm font-extrabold text-white shadow-sm">
                        {groupIndex + 1}
                      </span>
                      <div>
                        <h3 className="font-extrabold text-slate-900 dark:text-white">
                          {group.mark}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {group.description}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 shadow-sm dark:bg-slate-800 dark:text-indigo-300">
                      {group.questions.length} Questions
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {group.questions.map((item, index) => (
                      <details
                        key={item.question}
                        className="group px-5 py-4 sm:px-6"
                      >
                        <summary className="flex cursor-pointer list-none items-start gap-3">
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xs font-extrabold text-indigo-700 transition group-open:bg-indigo-600 group-open:text-white dark:bg-indigo-950/60 dark:text-indigo-300">
                            {index + 1}
                          </span>
                          <span className="flex-1 pt-1 text-sm font-semibold leading-6 text-slate-800 dark:text-slate-100">
                            {item.question}
                          </span>
                          <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-180 group-open:bg-indigo-100 group-open:text-indigo-700 dark:bg-slate-800 dark:text-slate-300 dark:group-open:bg-indigo-950 dark:group-open:text-indigo-300">
                            <svg
                              viewBox="0 0 20 20"
                              fill="none"
                              className="h-4 w-4"
                              aria-hidden="true"
                            >
                              <path
                                d="m5 7.5 5 5 5-5"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </summary>

                        <div className="ml-10 mt-4 rounded-xl border border-emerald-100 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                            Answer
                          </p>
                          <p className="whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-300">
                            {item.answer}
                          </p>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
            </section>

            {/* Chapter Topics */}
            <section
              id="chapter-topics"
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
            >
              <div className="mb-4">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Quick Revision
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
                  Chapter 3 – Important Topics
                </h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Revise the important concepts covered in this chapter.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {topics.map((topic, index) => (
                  <span
                    key={topic}
                    className="rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-800 dark:border-indigo-900/50 dark:bg-indigo-950/40 dark:text-indigo-300"
                  >
                    <span className="mr-1.5 text-indigo-500">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    {topic}
                  </span>
                ))}
              </div>
            </section>

            {/* Important Study Note */}
            <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900/50 dark:bg-amber-950/20 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="text-xl" aria-hidden="true">
                  💡
                </span>
                <div>
                  <h2 className="font-extrabold text-amber-900 dark:text-amber-300">
                    Study Tip
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-amber-900/80 dark:text-amber-200/80">
                    Give special attention to the diagrams of the eye, retina,
                    cochlea, taste buds and skin receptors. Practise labelling
                    the parts and explaining the pathways of vision, hearing,
                    smell and taste. Compare the functions of different
                    receptors while preparing for the examination.
                  </p>
                </div>
              </div>
            </section>

            {/* Chapter Navigation */}
            <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link
                href="/sslc/biology/chapter-2"
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  ← Previous Chapter
                </p>
                <h3 className="mt-2 font-extrabold text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  Chapter 2 – Paths of Evolution
                </h3>
              </Link>

              <Link
                href="/sslc/biology/chapter-4"
                className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700 sm:text-right"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Next Chapter →
                </p>
                <h3 className="mt-2 font-extrabold text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  Chapter 4 – Continue Learning
                </h3>
              </Link>
            </section>

            {/* Back to Biology */}
            <div className="text-center">
              <Link
                href="/sslc/biology"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-indigo-700"
              >
                <span aria-hidden="true">←</span>
                All SSLC Biology Chapters
              </Link>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            {/* Chapter List */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="bg-gradient-to-r from-indigo-700 to-indigo-600 px-5 py-4 text-white">
                <p className="text-[11px] font-bold uppercase tracking-widest text-indigo-100">
                  SSLC Biology
                </p>
                <h2 className="mt-1 text-lg font-extrabold">
                  All Chapters
                </h2>
                <p className="mt-1 text-xs text-indigo-100">
                  Chapter-wise study materials
                </p>
              </div>

              <div className="space-y-2 p-3">
                {chapters.map((chapter) => {
                  const active = chapter.number === "03";

                  return (
                    <Link
                      key={chapter.number}
                      href={chapter.href}
                      className={`flex items-center gap-3 rounded-xl border p-3 transition ${
                        active
                          ? "border-indigo-200 bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-950/50"
                          : "border-transparent bg-slate-50 hover:border-indigo-200 hover:bg-indigo-50 dark:bg-slate-800/60 dark:hover:border-indigo-900 dark:hover:bg-indigo-950/30"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                          active
                            ? "bg-indigo-600 text-white"
                            : "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                        }`}
                      >
                        {chapter.number}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-sm font-bold ${
                            active
                              ? "text-indigo-800 dark:text-indigo-300"
                              : "text-slate-700 dark:text-slate-200"
                          }`}
                        >
                          {chapter.title}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-slate-400">
                          Biology · Chapter {Number(chapter.number)}
                        </span>
                      </span>
                      {active ? (
                        <span className="rounded-full bg-indigo-600 px-2 py-1 text-[9px] font-extrabold uppercase text-white">
                          Current
                        </span>
                      ) : (
                        <span className="text-slate-400">›</span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Quick Links */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Quick Links
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Navigate through this chapter
              </p>

              <div className="mt-4 space-y-2">
                {quickLinks.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-300"
                  >
                    {item.title}
                    <span className="text-indigo-500">→</span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Other Subjects */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                SSLC Study Materials
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Explore other subjects
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {otherSubjects.map((subject) => (
                  <Link
                    key={subject.title}
                    href={subject.href}
                    className={`rounded-lg border px-3 py-3 text-center text-xs font-bold transition ${
                      subject.title === "Biology"
                        ? "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-950/30"
                    }`}
                  >
                    {subject.title}
                  </Link>
                ))}
              </div>
            </section>

            {/* YouTube Promo */}
            <section className="overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm dark:border-red-950 dark:bg-slate-900">
              <div className="bg-gradient-to-br from-red-600 to-rose-600 p-5 text-white">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-2xl">
                  ▶
                </div>
                <h2 className="mt-4 text-lg font-extrabold">
                  Exam Focus Plus
                </h2>
                <p className="mt-2 text-sm leading-6 text-red-50">
                  Watch video classes, question paper discussions and answer
                  key explanations for your SSLC examination.
                </p>
                <a
                  href="https://www.youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-extrabold text-red-600 transition hover:bg-red-50"
                >
                  Visit YouTube Channel
                  <span aria-hidden="true">→</span>
                </a>
              </div>
              <div className="px-5 py-3">
                <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Learn better with Exam Focus Plus video lessons and exam
                  preparation resources.
                </p>
              </div>
            </section>

            {/* Study Reminder */}
            <section className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/30">
              <h2 className="font-extrabold text-indigo-900 dark:text-indigo-300">
                Prepare Smart
              </h2>
              <p className="mt-2 text-sm leading-6 text-indigo-800/80 dark:text-indigo-200/80">
                Read the textbook, understand the diagrams and practise
                writing answers in your own words. Regular revision helps
                improve exam performance.
              </p>
            </section>
          </aside>
        </div>

        {/* Footer */}
        <footer className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <div>
              <Link
                href="/"
                className="text-base font-extrabold text-indigo-700 dark:text-indigo-400"
              >
                Exam Focus Plus
              </Link>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Kerala School Study Materials & Exam Updates
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Link href="/" className="transition hover:text-indigo-600">
                Home
              </Link>
              <Link href="/sslc" className="transition hover:text-indigo-600">
                SSLC
              </Link>
              <Link
                href="/sslc/biology"
                className="transition hover:text-indigo-600"
              >
                Biology
              </Link>
              <a
                href="https://www.youtube.com/@examfocusplus-hg7hb"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-red-600"
              >
                YouTube
              </a>
            </div>
          </div>

          <p className="mt-5 border-t border-slate-100 py-4 text-center text-[11px] text-slate-400 dark:border-slate-800">
            © {new Date().getFullYear()} Exam Focus Plus. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
