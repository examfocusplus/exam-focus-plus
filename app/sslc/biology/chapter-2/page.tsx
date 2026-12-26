import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "SSLC Biology Chapter 2 Paths of Evolution Notes & Questions Answers | Kerala Syllabus",
  description:
    "SSLC Biology Chapter 2 Paths of Evolution complete notes, important questions and answers in English Medium. Kerala State Syllabus Class 10 Biology.",
  alternates: {
    canonical: "https://examfocusplus.in/sslc/biology/chapter-2",
  },
};

type Question = {
  q: string;
  a: string;
};

const questions: Record<string, Question[]> = {
  one: [
    {
      q: "What is antibiotic resistance?",
      a: "Antibiotic resistance is the ability of bacteria to survive and multiply even in the presence of antibiotics.",
    },
    {
      q: "What is a superbug?",
      a: "Bacteria that develop resistance to multiple antibiotics are called superbugs or multidrug-resistant bacteria.",
    },
    {
      q: "What causes antibiotic resistance in bacteria?",
      a: "Mutations in the genes of bacteria can make them resistant to antibiotics.",
    },
    {
      q: "Who proposed Lamarckism?",
      a: "Jean Baptiste Lamarck.",
    },
    {
      q: "What is Lamarckism?",
      a: "Lamarckism is the theory of inheritance of acquired characters.",
    },
    {
      q: "Who proposed the theory of natural selection?",
      a: "Charles Darwin.",
    },
    {
      q: "What is Darwinism?",
      a: "Darwinism is the theory of evolution through natural selection proposed by Charles Darwin.",
    },
    {
      q: "Who accompanied Darwin's evolutionary ideas with similar findings?",
      a: "Alfred Russel Wallace.",
    },
    {
      q: "Name the book published by Charles Darwin in 1859.",
      a: "On the Origin of Species.",
    },
    {
      q: "Which ship did Darwin travel on during his voyage?",
      a: "H.M.S. Beagle.",
    },
    {
      q: "Who was Thomas Malthus?",
      a: "Thomas Malthus was an English economist and demographer whose ideas about population growth influenced Darwin.",
    },
    {
      q: "What is overproduction?",
      a: "The production of more offspring than the environment can support is called overproduction.",
    },
    {
      q: "What are variations?",
      a: "Differences shown by organisms of the same species in features such as size, immunity and seed production are called variations.",
    },
    {
      q: "What is the struggle for existence?",
      a: "Competition among organisms for limited resources such as food, shelter and mates is called the struggle for existence.",
    },
    {
      q: "What is natural selection?",
      a: "The process by which organisms with favourable variations survive and reproduce more successfully is called natural selection.",
    },
    {
      q: "What is Neo-Darwinism?",
      a: "Neo-Darwinism is the modern explanation of evolution that combines Darwin's theory of natural selection with genetics and other scientific findings.",
    },
    {
      q: "What is speciation?",
      a: "The formation of new species from existing populations is called speciation.",
    },
    {
      q: "What is LUCA?",
      a: "LUCA stands for Last Universal Common Ancestor, the common ancestor from which all present-day organisms are thought to have descended.",
    },
    {
      q: "What is MRCA?",
      a: "MRCA stands for Most Recent Common Ancestor shared by two or more species.",
    },
    {
      q: "What are fossils?",
      a: "Fossils are the preserved remains or traces of ancient organisms.",
    },
    {
      q: "What is the connecting link Archaeopteryx?",
      a: "Archaeopteryx is a fossil organism that possesses characteristic features of both reptiles and birds.",
    },
    {
      q: "Which protein is present in the respiratory pigment haemoglobin?",
      a: "Globin is the protein molecule present in haemoglobin.",
    },
    {
      q: "Which organisms are included in the group Primates?",
      a: "Monkeys, apes and humans belong to the group Primates.",
    },
    {
      q: "What is the basic structural and functional unit of the nervous system?",
      a: "Neuron.",
    },
    {
      q: "What are neuroglial cells?",
      a: "Neuroglial cells are supporting cells of the nervous system that provide nutrition, remove wastes and protect neurons.",
    },
    {
      q: "What is the longest fibre arising from the cell body of a neuron?",
      a: "Axon.",
    },
    {
      q: "What is a synapse?",
      a: "The junction where a nerve impulse is transferred from one neuron to another is called a synapse.",
    },
    {
      q: "Name a neurotransmitter.",
      a: "Acetylcholine.",
    },
    {
      q: "What is the myelin sheath?",
      a: "The myelin sheath is a covering made of a fatty substance called myelin around the axon of certain neurons.",
    },
    {
      q: "What are meninges?",
      a: "Meninges are the three protective membranes covering the brain and spinal cord.",
    },
    {
      q: "What is cerebrospinal fluid?",
      a: "Cerebrospinal fluid is the fluid present between the inner membranes of the meninges, in the brain cavities and in the central canal of the spinal cord.",
    },
    {
      q: "What is the largest part of the brain?",
      a: "Cerebrum.",
    },
    {
      q: "Which part of the brain maintains body balance?",
      a: "Cerebellum.",
    },
    {
      q: "What is a reflex action?",
      a: "A reflex action is a spontaneous and involuntary response to a stimulus.",
    },
    {
      q: "What is a reflex arc?",
      a: "The pathway through which impulses are transmitted during a reflex action is called a reflex arc.",
    },
    {
      q: "What is the neocortex?",
      a: "The neocortex is the six-layered, highly developed part of the cerebral cortex of mammals.",
    },
    {
      q: "Which part of the nervous system regulates involuntary activities?",
      a: "The autonomic nervous system.",
    },
    {
      q: "Name the two divisions of the autonomic nervous system.",
      a: "Sympathetic nervous system and parasympathetic nervous system.",
    },
    {
      q: "How many pairs of cranial nerves are present in humans?",
      a: "12 pairs.",
    },
    {
      q: "How many pairs of spinal nerves are present in humans?",
      a: "31 pairs.",
    },
  ],
  two: [
    {
      q: "How did tuberculosis bacteria become resistant to antibiotics?",
      a: "A mutation in a specific gene made some tuberculosis bacteria resistant to antibiotics. These mutated bacteria survived and multiplied even in the presence of antibiotics.",
    },
    {
      q: "How are superbugs formed?",
      a: "Antibiotic-resistant bacteria multiply and pass the resistance to their offspring. Further mutations may make them resistant to more antibiotics, resulting in multidrug-resistant strains called superbugs.",
    },
    {
      q: "Why is antibiotic resistance a major concern in healthcare?",
      a: "Antibiotic-resistant bacteria make commonly used antibiotics ineffective. This makes bacterial infections difficult to treat and creates serious challenges in healthcare.",
    },
    {
      q: "What are the indicators of Lamarckism?",
      a: "1. Change in environment. 2. Formation of acquired characters. 3. Inheritance of acquired characters. 4. Survival of giraffes with longer and shorter necks in a changed environment.",
    },
    {
      q: "Why was Lamarckism not accepted by later scientists?",
      a: "Later scientists proved that acquired characters do not bring changes in the genetic structure of organisms. Therefore, acquired characters are not inherited.",
    },
    {
      q: "How did the Galapagos finches influence Darwin's theory?",
      a: "Darwin observed variations in the shape and size of finches' beaks. He understood that birds with beaks suitable for available food resources survived and produced more offspring. This observation influenced his theory of natural selection.",
    },
    {
      q: "How did Thomas Malthus influence Darwin?",
      a: "Malthus explained that population grows rapidly while food production does not increase at the same rate. This may lead to poverty, disease and war. This idea influenced Darwin's understanding of the struggle for existence.",
    },
    {
      q: "What are the four important factors involved in natural selection?",
      a: "1. Overproduction. 2. Variations. 3. Struggle for existence. 4. Survival of the fittest.",
    },
    {
      q: "What is the difference between favourable and harmful variations?",
      a: "Favourable variations help organisms survive and reproduce in a particular environment. Harmful variations reduce their chances of survival and reproduction.",
    },
    {
      q: "How did Rosemary and Peter Grant provide evidence for evolution?",
      a: "They studied Galapagos finches from 1973 to 2012 and observed changes in beak size, depth and shape due to environmental conditions. DNA studies identified genes influencing these features, providing direct evidence for evolution.",
    },
    {
      q: "Why is Darwinism considered incomplete?",
      a: "Darwin did not know the genetic basis of variations and inheritance. He could not explain how variations originated or how they were transmitted to the next generations.",
    },
    {
      q: "How did Neo-Darwinism develop?",
      a: "Discoveries of Mendel, chromosomes and genes, along with studies in population genetics, palaeontology and environmental science, were added to Darwin's theory to develop Neo-Darwinism.",
    },
    {
      q: "What causes variations in organisms?",
      a: "Mutations, genetic recombination during sexual reproduction and gene flow are important causes of genetic variations.",
    },
    {
      q: "How does speciation take place?",
      a: "When populations become isolated, variations accumulate due to mutations, natural selection and genetic recombination. When members can no longer reproduce with each other, different species are formed.",
    },
    {
      q: "Differentiate between LUCA and MRCA.",
      a: "LUCA is the Last Universal Common Ancestor from which all present-day organisms are thought to have descended. MRCA is the Most Recent Common Ancestor shared by particular groups of organisms.",
    },
    {
      q: "How does molecular biology provide evidence for evolution?",
      a: "Comparing DNA nucleotide sequences and amino acid sequences of proteins among organisms helps identify their evolutionary relationships. Greater similarities indicate closer evolutionary relationships.",
    },
    {
      q: "What is the importance of fossils in studying evolution?",
      a: "Fossils reveal extinct organisms, gradual evolutionary changes and connecting links between groups. They help reconstruct the evolutionary history of life.",
    },
    {
      q: "What are homologous organs?",
      a: "Organs having similar internal structural patterns but differing in external structure and functions are called homologous organs. The forelimbs of humans, cats, whales and bats are examples.",
    },
    {
      q: "Mention two common characteristics of primates.",
      a: "1. Thumb that can be opposed to other fingers. 2. Binocular vision.",
    },
    {
      q: "What are the two categories of Anthropoidea?",
      a: "Cercopithecoidea and Hominoidea.",
    },
    {
      q: "What are the functions of neuroglial cells?",
      a: "They provide nutrition to neurons, eliminate wastes and act as defence cells.",
    },
    {
      q: "What are the functions of the myelin sheath?",
      a: "It acts as an insulator, increases the speed of impulse transmission, provides nourishment to neurons and protects axons from external injuries.",
    },
    {
      q: "Differentiate between grey matter and white matter.",
      a: "Grey matter contains cell bodies and parts of neurons without a myelin sheath. White matter contains more myelinated neurons.",
    },
    {
      q: "What are the functions of cerebrospinal fluid?",
      a: "It provides oxygen and nutrients to tissues, eliminates wastes, regulates pressure and protects the central nervous system from external injuries.",
    },
    {
      q: "What are the main parts of the central nervous system?",
      a: "Brain and spinal cord.",
    },
    {
      q: "What are the functions of the thalamus?",
      a: "Thalamus acts as a relay station for messages travelling to and from the cerebrum. Painkillers act on this part of the brain.",
    },
    {
      q: "What are the functions of the hypothalamus?",
      a: "It maintains homeostasis by regulating body temperature, hunger, thirst and emotions.",
    },
    {
      q: "What is the function of the medulla oblongata?",
      a: "It controls involuntary activities such as heartbeat, ventilation, vomiting, coughing and sneezing.",
    },
    {
      q: "What is the function of the pons?",
      a: "It coordinates muscular activities of the eye and face and regulates the rate of ventilation.",
    },
    {
      q: "What is the function of the midbrain?",
      a: "It performs the initial assessment of messages related to vision and hearing and plays a role in eye and eyebrow movements.",
    },
    {
      q: "What is the function of the spinal cord?",
      a: "It transmits messages from different parts of the body to the brain and carries instructions from the brain to different parts of the body.",
    },
    {
      q: "What is the function of a synapse?",
      a: "A synapse transfers nerve impulses from one neuron to another. It ensures one-way transmission and increases the speed of impulses.",
    },
    {
      q: "What are the functions of the autonomic nervous system?",
      a: "It regulates involuntary body activities. Its sympathetic division prepares the body for emergencies, while its parasympathetic division helps the body relax and perform routine activities.",
    },
    {
      q: "What is the difference between sensory and motor neurons?",
      a: "Sensory neurons transmit impulses from receptors towards the central nervous system. Motor neurons transmit instructions from the central nervous system to organs.",
    },
    {
      q: "What is a mixed nerve?",
      a: "A nerve containing both sensory neuron and motor neuron fibres is called a mixed nerve.",
    },
    {
      q: "What is the role of inter neurons?",
      a: "Inter neurons connect sensory neurons and motor neurons and help transmit impulses within the central nervous system.",
    },
    {
      q: "What is the function of the sympathetic nervous system?",
      a: "It prepares the body to respond to emergency situations by increasing heartbeat, dilating pupils and slowing digestion.",
    },
    {
      q: "What is the function of the parasympathetic nervous system?",
      a: "It prepares the body to relax and perform routine activities such as digestion by decreasing heartbeat and stimulating digestive activities.",
    },
  ],
  three: [
    {
      q: "Explain Lamarckism using the example of giraffes.",
      a: "According to Lamarckism, earlier giraffes had short necks. Due to food scarcity, they repeatedly stretched their necks to reach leaves on higher branches. Continuous use resulted in longer necks. Lamarck believed that this acquired character was inherited by the next generations, leading to long-necked giraffes.",
    },
    {
      q: "Explain Darwinism using the example of giraffes.",
      a: "According to Darwinism, giraffes showed variations in neck length. During competition for food, giraffes with longer necks could reach higher leaves and survived better. They reproduced and passed favourable variations to their offspring. Over generations, long-necked giraffes became dominant.",
    },
    {
      q: "Compare Lamarckism and Darwinism.",
      a: "Lamarckism states that environmental changes lead organisms to acquire characters through use and disuse, and these acquired characters are inherited. Darwinism states that variations already exist among organisms, and the environment selects favourable variations through natural selection. Organisms with favourable variations survive and reproduce more.",
    },
    {
      q: "Explain natural selection using Galapagos finches.",
      a: "Galapagos finches show variations in beak shape and size. Ground finches eat seeds, cactus finches feed on cactus and seeds, while tree finches eat insects. Birds with beaks suitable for the available food survive and produce more offspring. Over generations, favourable variations accumulate and populations may evolve into different species.",
    },
    {
      q: "Explain the four stages of Darwin's theory of natural selection.",
      a: "1. Overproduction: Organisms produce more offspring than the environment can support. 2. Variations: Individuals show differences in their characteristics. 3. Struggle for existence: Organisms compete for limited resources. 4. Survival of the fittest: Organisms with favourable variations survive and reproduce more successfully.",
    },
    {
      q: "How does natural selection lead to the formation of new species?",
      a: "Organisms with favourable variations survive and pass those variations to their offspring. Over many generations, variations accumulate. Eventually, some populations become unable to reproduce with members of the original species, resulting in the formation of new species.",
    },
    {
      q: "Explain the significance of the research conducted by Rosemary and Peter Grant.",
      a: "They studied Galapagos finches for several decades and observed changes in beak size, depth and shape due to drought and food availability. DNA sequencing identified BMP4 and ALX7 genes influencing beak features. Their research provided direct evidence for evolution through genetics, anatomy and molecular biology.",
    },
    {
      q: "Explain how isolation leads to speciation.",
      a: "Ecological or other factors may isolate members of a population. Mutations, natural selection and genetic recombination produce variations in the isolated groups. These variations accumulate over time. When members of the groups become unable to reproduce with each other, they evolve into different species.",
    },
    {
      q: "Explain how molecular biology supports evolutionary relationships.",
      a: "The nucleotide sequence of DNA and the amino acid sequence of proteins can be compared among organisms. Organisms with greater similarities in these sequences have closer evolutionary relationships. For example, the beta chain of haemoglobin in chimpanzees has no amino acid difference compared with humans, indicating a close evolutionary relationship.",
    },
    {
      q: "How do fossils provide evidence for evolution?",
      a: "Fossils show that organic evolution is a gradual process. They reveal extinct organisms such as dinosaurs and mammoths. Connecting-link fossils such as Archaeopteryx show characteristics of different groups and help identify evolutionary relationships.",
    },
    {
      q: "Explain the importance of comparative anatomy in evolution.",
      a: "Comparative anatomy studies similarities and differences in the internal structures of organisms. The forelimbs of humans, cats, whales and bats have similar basic bone arrangements but differ in external structure and function. Such similarities indicate common ancestry.",
    },
    {
      q: "Explain the evolutionary trend in human cranial capacity.",
      a: "Human cranial capacity increased from about 350 cm³ in Sahelanthropus tchadensis to about 450 cm³ in Australopithecus, 600 cm³ in Homo habilis, 900 cm³ in Homo erectus, 1350 cm³ in Homo neanderthalensis and 1450 cm³ in Homo sapiens.",
    },
    {
      q: "What is the significance of brain development in human evolution?",
      a: "The increase in brain capacity supported complex social behaviour, tool-making, language and higher-level thinking. It helped humans adapt to changing environments, develop culture and use advanced technologies.",
    },
    {
      q: "Explain the structure of a neuron.",
      a: "The cell body or cyton contains the nucleus, cytoplasm and cell organelles. Dendrons arise from the cell body and branch into dendrites. They receive messages and transmit them to the cyton. The axon carries impulses away from the cell body. Its branches are called axonites, and their tips contain synaptic knobs with neurotransmitters.",
    },
    {
      q: "Explain the role of neuroglial cells in the nervous system.",
      a: "Neuroglial cells support neurons. They provide nutrients, eliminate wastes and act as defence cells. They can divide but cannot receive stimuli or transmit messages like neurons.",
    },
    {
      q: "Explain the transmission of impulses through a neuron.",
      a: "When a neuron is not stimulated, the outer surface of its cell membrane is positively charged and the inner surface is negatively charged. When stimulated, positive ions enter the cell, causing a temporary change in electrical charge. This change travels along the neuron as a nerve impulse.",
    },
    {
      q: "Explain the transmission of impulses through a synapse.",
      a: "When an impulse reaches the synaptic knob, neurotransmitters are released into the synaptic cleft. They bind to receptors on the postsynaptic membrane and stimulate the next neuron. Thus, impulses pass from one neuron to another in one direction.",
    },
    {
      q: "Explain the protection of the brain and spinal cord.",
      a: "The brain and spinal cord are protected by three layers of meninges. Cerebrospinal fluid present between the inner membranes, in the brain cavities and in the central canal of the spinal cord provides cushioning, nutrients, waste removal and pressure regulation.",
    },
    {
      q: "Explain the functions of the cerebrum and cerebellum.",
      a: "Cerebrum is the largest part of the brain. It is responsible for memory, intelligence, thinking, imagination, problem-solving, planning and voluntary movements. Cerebellum coordinates muscular activities and maintains body balance.",
    },
    {
      q: "Explain the functions of the autonomic nervous system.",
      a: "The autonomic nervous system regulates involuntary activities. The sympathetic system prepares the body for emergencies, increasing heartbeat and dilating pupils while slowing digestion. The parasympathetic system promotes relaxation, decreases heartbeat and stimulates digestion.",
    },
    {
      q: "Explain the parts of a reflex arc.",
      a: "A reflex arc includes receptor, sensory neuron, inter neuron, motor neuron and effector. The receptor receives the stimulus. The sensory neuron carries impulses to the central nervous system. The inter neuron connects neurons. The motor neuron carries instructions to the effector, which produces the response.",
    },
    {
      q: "How does the nervous system show evolutionary development in different organisms?",
      a: "Hydra has a neural network without a control centre. Planaria has a pair of nerve ganglia in the head region. In insects, neurons in the head region form a more developed brain, with paired nerve fibres and ganglia in body segments. This shows increasing complexity in the nervous system.",
    },
    {
      q: "How does the neocortex contribute to human intelligence?",
      a: "The neocortex is a six-layered structure of the cerebral cortex and is highly developed in humans. It contains approximately 16 billion neurons, each forming many synapses. These synapses support thinking, decision-making, learning and recalling.",
    },
    {
      q: "How do RNA viruses evolve rapidly?",
      a: "RNA has a greater possibility of undergoing mutations than DNA. Some mutations help viruses overcome host immunity, resist antiviral drugs and use host cells more effectively. Natural selection allows favourable variants to spread.",
    },
    {
      q: "Write the functions of the spinal cord.",
      a: "The spinal cord transmits messages from different parts of the body to the brain and carries instructions from the brain to different parts of the body. It also plays a role in certain reflex actions.",
    },
  ],
  four: [
    {
      q: "Differentiate between Lamarckism and Darwinism.",
      a: "Lamarckism: 1. Organisms acquire characters due to environmental changes. 2. Use and disuse of organs lead to changes. 3. Acquired characters are inherited. 4. Giraffes developed longer necks by continuously stretching them.\n\nDarwinism: 1. Variations already exist among organisms. 2. Organisms compete for limited resources. 3. Favourable variations are selected by the environment. 4. Giraffes with longer necks survived and reproduced more successfully.",
    },
    {
      q: "Explain the formation of superbugs and its impact on healthcare.",
      a: "Mutations may make bacteria resistant to antibiotics. Resistant bacteria survive treatment and multiply. They transmit resistance to their offspring. Further mutations may provide resistance to multiple antibiotics, forming multidrug-resistant strains called superbugs. Common antibiotics become ineffective against them, creating serious challenges in healthcare.",
    },
    {
      q: "Explain the major evidences supporting evolution.",
      a: "1. Molecular biology: Similarities in DNA and protein sequences reveal evolutionary relationships. 2. Comparative anatomy: Similar internal structures of organs indicate common ancestry. 3. Fossils: Fossils reveal extinct organisms, gradual changes and connecting links. 4. Distribution of organisms: The distribution of organisms on Earth helps understand their evolutionary relationships.",
    },
    {
      q: "Describe the evolution of humans based on the major fossil groups.",
      a: "Sahelanthropus tchadensis: An early link in the human evolutionary series, fossils found in Chad, Africa. Australopithecus: Fossils from Africa indicate bipedalism. Homo habilis: Had a large skull, made stone tools and began hunting. Homo erectus: Walked upright, used stone weapons and was omnivorous. Homo neanderthalensis: Had a sloping forehead, thick eyebrows and buried dead bodies. Homo sapiens: Modern humans who developed technology, agriculture, animal domestication and cities.",
    },
    {
      q: "Explain the structure and functions of the human nervous system.",
      a: "The nervous system consists of the central nervous system and peripheral nervous system. The central nervous system includes the brain and spinal cord. The peripheral nervous system includes 12 pairs of cranial nerves, 31 pairs of spinal nerves, receptors and nerve ganglia. It receives information and coordinates body activities.",
    },
    {
      q: "Explain the functions of the different parts of the brain.",
      a: "Cerebrum: Thinking, memory, intelligence, imagination and voluntary movements. Cerebellum: Balance and coordination of muscular activities. Thalamus: Relay station for messages to and from the cerebrum. Hypothalamus: Regulates temperature, hunger, thirst and emotions. Midbrain: Initial assessment of vision and hearing messages. Pons: Coordinates eye and face muscles and regulates ventilation. Medulla oblongata: Controls heartbeat, breathing, vomiting, coughing and sneezing.",
    },
  ],
  five: [
    {
      q: "Explain Darwin's theory of natural selection in detail.",
      a: "Darwin's theory of natural selection is based on four important factors.\n\n1. Overproduction: Organisms produce more offspring than the environment can support.\n\n2. Variations: Organisms show differences in characteristics such as size, immunity and seed production. Variations may be favourable or harmful.\n\n3. Struggle for existence: Resources such as food, shelter and mates are limited. This leads to competition among organisms.\n\n4. Survival of the fittest: Organisms with favourable variations survive and reproduce more successfully. These variations are passed to the next generations. Over time, variations accumulate and may lead to the formation of new species.",
    },
    {
      q: "Describe the evidences of evolution based on molecular biology, comparative anatomy and fossils.",
      a: "Molecular biology: Comparing DNA nucleotide sequences and amino acid sequences of proteins helps identify evolutionary relationships. Greater similarities indicate closer relationships.\n\nComparative anatomy: Similarities in internal structures provide evidence of common ancestry. The forelimbs of humans, cats, whales and bats have similar basic bone arrangements despite differences in functions.\n\nFossils: Fossils are remains or traces of ancient organisms. They show gradual evolutionary changes, extinct species and connecting links. Archaeopteryx has features of reptiles and birds, while horse fossils show gradual changes in leg length.",
    },
    {
      q: "Explain the evolution of the human nervous system and the importance of brain development.",
      a: "The nervous system evolved from simple structures to highly complex systems. Hydra has a neural network without a control centre. Planaria has a pair of nerve ganglia in the head region. In insects, neurons form a more developed brain and ganglia in body segments.\n\nDuring human evolution, brain capacity increased significantly. The development of the neocortex enabled advanced mental activities such as thinking, decision-making, learning and recalling. Increased brain capacity supported language, tool-making, complex social behaviour, culture and technological development.",
    },
    {
      q: "Explain the structure of a neuron and the transmission of nerve impulses through a synapse.",
      a: "The neuron consists of a cell body or cyton, dendrons, dendrites, axon, axonites and synaptic knobs. Dendrites receive messages from adjacent neurons and transmit them to the cyton. The axon carries impulses away from the cell body to the axonites.\n\nWhen an impulse reaches the synaptic knob, neurotransmitters are released into the synaptic cleft. These chemicals bind to receptors on the postsynaptic membrane and stimulate the next neuron. Synapses ensure one-way transmission of impulses.",
    },
    {
      q: "Explain the structure and functions of the central nervous system and the protection of its parts.",
      a: "The central nervous system consists of the brain and spinal cord.\n\nThe brain controls and coordinates body activities. Cerebrum is responsible for thinking, memory and voluntary movements. Cerebellum maintains balance. Thalamus relays messages. Hypothalamus regulates homeostasis. Midbrain, pons and medulla oblongata coordinate visual, auditory, respiratory and other involuntary activities.\n\nThe spinal cord transmits messages between the brain and different body parts and participates in reflex actions.\n\nThe brain and spinal cord are protected by three layers of meninges and cerebrospinal fluid. The fluid provides nutrients, removes wastes, regulates pressure and protects against injuries.",
    },
  ],
};

const topics = [
  "Antibiotic Resistance and Superbugs",
  "Lamarckism – Inheritance of Acquired Characters",
  "Darwinism – Natural Selection",
  "Galapagos Finches and Evolution",
  "Overproduction, Variations and Struggle for Existence",
  "Survival of the Fittest",
  "Neo-Darwinism",
  "Speciation, LUCA and MRCA",
  "Molecular Biology as Evidence for Evolution",
  "Comparative Anatomy and Fossil Evidences",
  "Human Evolution and Cranial Capacity",
  "Human Nervous System",
  "Neurons and Neuroglial Cells",
  "Myelin Sheath and Synapse",
  "Brain, Spinal Cord and Cerebrospinal Fluid",
  "Transmission of Nerve Impulses",
  "Autonomic Nervous System",
  "Reflex Action and Reflex Arc",
  "Evolution of the Nervous System",
];

const resources = [
  {
    title: "English Medium Textbook",
    description: "SSLC Biology Chapter 2 – Paths of Evolution",
    href: "/pdf/sslc-biology-chapter-2-em.pdf",
    language: "English Medium",
  },
  {
    title: "Malayalam Medium Textbook",
    description: "SSLC Biology Chapter 2 – പരിണാമപാതകൾ",
    href: "/pdf/sslc-biology-chapter-2-mm.pdf",
    language: "Malayalam Medium",
  },
];

function QuestionSection({
  title,
  mark,
  items,
}: {
  title: string;
  mark: string;
  items: Question[];
}) {
  return (
    <section className="mb-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4">
        <h3 className="text-base font-bold text-slate-900">{title}</h3>
        <span className="shrink-0 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
          {mark} Mark
        </span>
      </div>
      <div className="divide-y divide-slate-100">
        {items.map((item, index) => (
          <details key={index} className="group px-5 py-4">
            <summary className="flex cursor-pointer list-none items-start gap-3 text-sm font-semibold leading-6 text-slate-800 marker:hidden">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xs font-bold text-indigo-700">
                {index + 1}
              </span>
              <span className="flex-1">{item.q}</span>
              <span className="text-indigo-600 transition-transform group-open:rotate-180">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </summary>
            <div className="ml-9 mt-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 text-sm leading-7 text-slate-700">
              <p className="mb-1 font-bold text-indigo-800">Answer</p>
              <p className="whitespace-pre-line">{item.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function SidebarCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 bg-slate-50 px-5 py-4">
        <h3 className="font-bold text-slate-900">{title}</h3>
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

export default function BiologyChapter2Page() {
  return (
    <main className="min-h-screen bg-slate-50 pb-12">
      <div className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 lg:px-8">
        <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <Link href="/" className="hover:text-indigo-700">
            Home
          </Link>
          <span>/</span>
          <Link href="/sslc" className="hover:text-indigo-700">
            SSLC
          </Link>
          <span>/</span>
          <Link href="/sslc/biology" className="hover:text-indigo-700">
            Biology
          </Link>
          <span>/</span>
          <span className="font-semibold text-indigo-700">
            Chapter 2 – Paths of Evolution
          </span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <section className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-950 to-blue-800 px-6 py-7 text-white shadow-lg sm:px-8">
              <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/5" />
              <div className="absolute -bottom-20 right-24 h-44 w-44 rounded-full bg-blue-400/10" />
              <div className="relative">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-200">
                  Kerala State Syllabus • Class 10
                </p>
                <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                  Paths of Evolution
                </h1>
                <p className="mt-2 text-sm font-medium text-indigo-100">
                  SSLC Biology – Chapter 2
                </p>
                <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">
                  Complete chapter study materials, important questions and
                  answers covering evolution, natural selection, human
                  evolution and the nervous system.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Chapter 2", "19 Topics", "1–5 Mark Questions"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>
            </section>

            <section className="mb-7">
              <div className="mb-4">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Study Materials
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                  Chapter Textbook PDFs
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Read or download the chapter textbook in your preferred
                  medium.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {resources.map((resource) => (
                  <div
                    key={resource.language}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                        <svg
                          className="h-6 w-6"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        >
                          <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
                          <path d="M14 3v5h5M9 13h6M9 17h6" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-900">
                          {resource.title}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {resource.description}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <a
                        href={resource.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 rounded-lg bg-indigo-700 px-3 py-2.5 text-center text-xs font-bold text-white transition hover:bg-indigo-800"
                      >
                        View PDF
                      </a>
                      <a
                        href={resource.href}
                        download
                        className="rounded-lg border border-indigo-200 px-3 py-2.5 text-xs font-bold text-indigo-700 transition hover:bg-indigo-50"
                      >
                        Download
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-6">
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Exam Preparation
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                  Important Questions & Answers
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Chapter-wise questions arranged according to mark categories.
                  Click each question to view its answer.
                </p>
              </div>
              <QuestionSection
                title="Very Short Answer Questions"
                mark="1"
                items={questions.one}
              />
              <QuestionSection
                title="Short Answer Questions"
                mark="2"
                items={questions.two}
              />
              <QuestionSection
                title="Short Essay Questions"
                mark="3"
                items={questions.three}
              />
              <QuestionSection
                title="Essay Questions"
                mark="4"
                items={questions.four}
              />
              <QuestionSection
                title="Long Answer Questions"
                mark="5"
                items={questions.five}
              />
            </section>

            <section className="mb-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Chapter Summary
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                Chapter Overview
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Evolution explains the origin and development of biodiversity.
                Lamarck proposed the inheritance of acquired characters, while
                Darwin explained evolution through natural selection. Modern
                evolutionary theory combines natural selection with genetics.
                Molecular biology, comparative anatomy and fossils provide
                evidence for evolution. Human evolution shows the development
                of larger brain capacity and complex behaviour. The human
                nervous system controls and coordinates body activities through
                neurons, the brain, spinal cord and nerves.
              </p>
              <h3 className="mb-3 mt-6 font-bold text-slate-900">
                Important Topics
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {topics.map((topic, index) => (
                  <div
                    key={topic}
                    className="flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-2.5 text-sm text-slate-700"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-indigo-100 text-[10px] font-bold text-indigo-700">
                      {index + 1}
                    </span>
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-900">
                Biology Chapter Navigation
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link
                  href="/sslc/biology/chapter-1"
                  className="rounded-xl border border-slate-200 p-3 transition hover:border-indigo-300 hover:bg-indigo-50"
                >
                  <span className="block text-xs text-slate-500">
                    Previous Chapter
                  </span>
                  <span className="mt-1 block text-sm font-bold text-indigo-800">
                    Chapter 1
                  </span>
                  <span className="mt-1 block text-xs text-slate-600">
                    Genetics of Life
                  </span>
                </Link>
                <Link
                  href="/sslc/biology"
                  className="rounded-xl border border-slate-200 p-3 text-right transition hover:border-indigo-300 hover:bg-indigo-50"
                >
                  <span className="block text-xs text-slate-500">
                    Subject Page
                  </span>
                  <span className="mt-1 block text-sm font-bold text-indigo-800">
                    Biology
                  </span>
                  <span className="mt-1 block text-xs text-slate-600">
                    All Chapters
                  </span>
                </Link>
              </div>
            </section>
          </div>

          <aside className="min-w-0 lg:col-span-4">
            <SidebarCard title="Chapter at a Glance">
              <div className="space-y-3">
                {[
                  ["Subject", "Biology"],
                  ["Class", "SSLC – Class 10"],
                  ["Chapter", "Chapter 2"],
                  ["Title", "Paths of Evolution"],
                  ["Question Categories", "1, 2, 3, 4 & 5 Marks"],
                  ["Medium", "English & Malayalam"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-start justify-between gap-3 border-b border-slate-100 pb-2.5 last:border-0 last:pb-0"
                  >
                    <span className="text-xs text-slate-500">{label}</span>
                    <span className="text-right text-xs font-bold text-slate-800">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </SidebarCard>

            <SidebarCard title="Chapter Resources">
              <div className="space-y-2">
                {resources.map((resource) => (
                  <a
                    key={resource.language}
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 transition hover:border-indigo-300 hover:bg-indigo-50"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-800">
                        {resource.language}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500">
                        Chapter textbook PDF
                      </p>
                    </div>
                    <span className="text-xs font-bold text-indigo-700">
                      View →
                    </span>
                  </a>
                ))}
              </div>
            </SidebarCard>

            <SidebarCard title="Evolution – Quick Reference">
              <div className="space-y-3 text-sm">
                <div className="rounded-xl bg-indigo-50 p-3">
                  <p className="font-bold text-indigo-900">Lamarckism</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Theory of inheritance of acquired characters.
                  </p>
                </div>
                <div className="rounded-xl bg-blue-50 p-3">
                  <p className="font-bold text-blue-900">Darwinism</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Theory of evolution through natural selection.
                  </p>
                </div>
                <div className="rounded-xl bg-sky-50 p-3">
                  <p className="font-bold text-sky-900">Neo-Darwinism</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Natural selection explained with modern genetic concepts.
                  </p>
                </div>
                <div className="rounded-xl bg-emerald-50 p-3">
                  <p className="font-bold text-emerald-900">Speciation</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Formation of new species from existing populations.
                  </p>
                </div>
              </div>
            </SidebarCard>

            <SidebarCard title="Important Scientists">
              <div className="space-y-3">
                {[
                  ["Jean Baptiste Lamarck", "1744–1829"],
                  ["Charles Darwin", "1809–1882"],
                  ["Thomas Malthus", "1766–1834"],
                  ["Alfred Russel Wallace", "1823–1913"],
                  ["Rosemary and Peter Grant", "Finch evolution research"],
                ].map(([name, detail]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2 last:border-0 last:pb-0"
                  >
                    <span className="text-xs font-semibold text-slate-800">
                      {name}
                    </span>
                    <span className="text-right text-[10px] text-slate-500">
                      {detail}
                    </span>
                  </div>
                ))}
              </div>
            </SidebarCard>

            <SidebarCard title="Human Evolution – Quick Facts">
              <div className="space-y-2">
                {[
                  ["Sahelanthropus tchadensis", "350 cm³"],
                  ["Australopithecus", "450 cm³"],
                  ["Homo habilis", "600 cm³"],
                  ["Homo erectus", "900 cm³"],
                  ["Homo neanderthalensis", "1350 cm³"],
                  ["Homo sapiens", "1450 cm³"],
                ].map(([name, capacity]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2"
                  >
                    <span className="text-xs text-slate-700">{name}</span>
                    <span className="shrink-0 text-xs font-extrabold text-indigo-700">
                      {capacity}
                    </span>
                  </div>
                ))}
              </div>
            </SidebarCard>

            <SidebarCard title="Nervous System – Quick Facts">
              <div className="space-y-3">
                {[
                  ["Cranial nerves", "12 pairs"],
                  ["Spinal nerves", "31 pairs"],
                  ["Neocortex", "Six layers"],
                  ["Neocortex neurons", "Approx. 16 billion"],
                  ["Neurotransmitter example", "Acetylcholine"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2 last:border-0 last:pb-0"
                  >
                    <span className="text-xs text-slate-500">{label}</span>
                    <span className="text-right text-xs font-bold text-slate-800">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </SidebarCard>

            <SidebarCard title="Biology Chapters">
              <div className="space-y-2">
                <Link
                  href="/sslc/biology/chapter-1"
                  className="flex items-center gap-3 rounded-xl p-3 text-sm transition hover:bg-indigo-50"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
                    01
                  </span>
                  <span className="text-xs font-semibold text-slate-700">
                    Genetics of Life
                  </span>
                </Link>
                <div className="flex items-center gap-3 rounded-xl bg-indigo-50 p-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-700 text-xs font-bold text-white">
                    02
                  </span>
                  <span className="text-xs font-bold text-indigo-900">
                    Paths of Evolution
                  </span>
                </div>
              </div>
            </SidebarCard>

            <section className="mb-5 overflow-hidden rounded-2xl border-2 border-red-200 bg-white shadow-sm">
              <div className="bg-red-50 px-5 py-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-red-600">
                  Exam Focus Plus
                </p>
                <h3 className="mt-1 text-lg font-extrabold text-slate-900">
                  Learn Better. Score Higher.
                </h3>
              </div>
              <div className="p-5">
                <p className="text-sm leading-6 text-slate-600">
                  Watch SSLC Biology classes, chapter explanations, question
                  paper discussions and answer key videos.
                </p>
                <a
                  href="https://www.youtube.com/@examfocusplus-hg7hb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                  </svg>
                  Subscribe on YouTube
                </a>
              </div>
            </section>

            <SidebarCard title="Study Tip">
              <div className="rounded-xl bg-amber-50 p-4">
                <p className="text-sm font-bold text-amber-900">
                  Understand the concepts
                </p>
                <p className="mt-2 text-xs leading-6 text-slate-700">
                  Study the differences between Lamarckism and Darwinism
                  carefully. Practise the evolutionary tree, human cranial
                  capacity, parts of the brain and reflex arc diagrams. Revise
                  the functions of each part of the nervous system.
                </p>
              </div>
            </SidebarCard>
          </aside>
        </div>

        <footer className="mt-8 border-t border-slate-200 pt-6 text-center">
          <p className="text-sm font-bold text-slate-700">
            Exam Focus Plus
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Kerala School Study Materials & Exam Updates
          </p>
          <p className="mt-2 text-xs text-slate-400">
            SSLC Biology – Chapter 2: Paths of Evolution
          </p>
        </footer>
      </div>
    </main>
  );
}