export type PageId =
  | "cover"
  | "introduction"
  | "teaching"
  | "play-environments"
  | "development-wellbeing"
  | "cognitive-development"
  | "social-development"
  | "emotional-development"
  | "language-literacy"
  | "perceptual-development"
  | "references"
  | "ai-bibliography";

export type SectionId = Exclude<PageId, "cover">;

export type Reference = {
  text: string;
  urls?: string[];
};

export type ParagraphBlock = {
  kind: "paragraph";
  lead?: string;
  text: string;
};

export type TableBlock = {
  kind: "table";
  caption: string;
  columns: string[];
  rows: string[][];
  stack?: boolean;
};

export type ReferencesBlock = {
  kind: "references";
  items: Reference[];
};

export type ListBlock = {
  kind: "list";
  lead?: string;
  items: { label: string; text: string }[];
};

export type ReportBlock =
  | ParagraphBlock
  | ListBlock
  | TableBlock
  | ReferencesBlock;

export type ReportSection = {
  id: SectionId;
  number: number | null;
  title: string;
  blocks: ReportBlock[];
};

export type NavItem = {
  id: PageId;
  label: string;
  marker: string;
};

export const reportMeta = {
  eyebrow: "ETCH206 Assessment 2 – Digital Portfolio",
  course:
    "2026 T3 ETCH206 Development Assessment and Planning (0–3 Years)",
  assessment: "Assessment 2: Digital Portfolio",
  title:
    "Facilitating Infant and Toddler Development, Learning and Wellbeing: Digital Portfolio",
  submittedBy: "Submitted by",
  submittedToLabel: "Submitted to",
  submittedTo: "Manjeet Sidhu",
  dateLabel: "Date of submission",
  date: "22 November 2026",
} as const;

export const students: { name: string; id: string }[] = [
  { name: "Reeju Deuja", id: "IKO3006639" },
  { name: "Namita Bhusal", id: "IKO3007371" },
  { name: "Manisha Lamichhane", id: "IKO3008123" },
  { name: "Jastina Khadka", id: "IKO3002711" },
];

export const navigation: NavItem[] = [
  { id: "cover", label: "Cover", marker: "00" },
  { id: "introduction", label: "Introduction", marker: "01" },
  {
    id: "teaching",
    label: "Teaching Infant and Toddler Education",
    marker: "02",
  },
  {
    id: "play-environments",
    label: "Infant and Toddler Play Environments",
    marker: "03",
  },
  {
    id: "development-wellbeing",
    label: "Supporting the Development and Wellbeing of Infants and Toddlers",
    marker: "04",
  },
  {
    id: "cognitive-development",
    label: "Supporting Cognitive Development",
    marker: "05",
  },
  {
    id: "social-development",
    label: "Fostering Social Development",
    marker: "06",
  },
  {
    id: "emotional-development",
    label: "Fostering Emotional Development",
    marker: "07",
  },
  {
    id: "language-literacy",
    label: "Facilitating Language and Literacy Development",
    marker: "08",
  },
  {
    id: "perceptual-development",
    label: "Perceptual Development and the Five Senses",
    marker: "09",
  },
  { id: "references", label: "References", marker: "R" },
  {
    id: "ai-bibliography",
    label: "Generative AI bibliography",
    marker: "AI",
  },
];

export const sections: ReportSection[] = [
  {
    "id": "introduction",
    "number": 1,
    "title": "Introduction",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Infant and toddler education includes relationship-based activities and interactions that are part of the curriculum (Dean et al., 2019; Kaywork, 2020). The materials in this collection can assist infant-toddler educators in supporting learning and development in cognitive, social-emotional, language-literacy, and visual areas through age three."
      },
      {
        "kind": "paragraph",
        "lead": "Theories:",
        "text": "Attachment theory highlights the importance of adults to whom infants attach and with whom infants can explore at their own pace (Garvis et al., 2019). Piaget's theory of the sensorimotor stage suggests that infants gain knowledge of their environment through their senses and physical contact with objects. Vygotsky's sociocultural theory says learning happens through social contact and support (Garvis et al., 2019; Kaywork, 2020). Bronfenbrenner's ecological systems theory involves the relationship between infants, their families, and communities. Research on infant neurology indicates that play and other interactions promote brain development (Harding, 2023). These theories provide ideas for other roles that educators can play."
      },
      {
        "kind": "paragraph",
        "lead": "Frameworks:",
        "text": "Practices are guided by the outcomes of learning in the Early Years Learning Framework V2.0 (EYLF; Australian Government Department of Education, [AGDE], 2022): Identity, Being and Becoming, Connection with and Contribution to the World, Health and Physical Development, Wellbeing, and Communication and Language Skills. Other frameworks include the NQS quality standards. Child development observations can be enhanced by knowledge of developmental milestones (Petty, 2009) and learning progressions (Australian Education Research Organisation, [AERO], 2023a, 2023b, 2023c), though these tools should not be used for outcome prediction and standardisation for individual children."
      },
      {
        "kind": "paragraph",
        "lead": "Approaches:",
        "text": "Approaches used in early childhood care and education include relationship based, play-based, holistic, inclusive, and family-centred approaches. Competencies for early childhood providers are described by Zero to Three (Dean et al., 2019). A holistic approach to teaching and learning includes multiple outcomes for one activity, like rolling a ball."
      }
    ]
  },
  {
    "id": "teaching",
    "number": 2,
    "title": "Teaching Infant and Toddler Education",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Effective teaching practices involve responding to each child's cues. Teacher roles and techniques include:"
      },
      {
        "kind": "paragraph",
        "lead": "Primary care and daily routines:",
        "text": "A consistent caregiver provides comfort to young children by offering nappy changes and other meals and sleep-related care. A single consistent caregiver for nappy changes can engage in conversation and other interactions with infants during nappy changes (Dean et al., 2019; Masterson, 2018)."
      },
      {
        "kind": "paragraph",
        "lead": "Intentional teaching:",
        "text": "Teachers use strategies and guidance to encourage children to learn independently. Strategies include offering a second block to a toddler rather than helping them build a tower. (Arthur et al., 2024; Masterson, 2018)."
      },
      {
        "kind": "paragraph",
        "lead": "Observe and document:",
        "text": "Plan and reflect using the early years learning framework planning cycle. Educators observe and evaluate children's learning against early years learning framework outcomes and plan and reflect. Documenting that a toddler repeatedly places objects in one container can lead to more containers for the child (Arthur et al., 2024; Australian Children's Education and Care Quality Authority [ACECQA], 2022)."
      },
      {
        "kind": "paragraph",
        "lead": "Language engagement:",
        "text": "infants are more responsive to playful, sing-song teaching techniques. Standard speech by teachers helps children develop language skills once they begin to talk (Kaywork, 2020)."
      },
      {
        "kind": "paragraph",
        "lead": "Family partnerships and cultural awareness:",
        "text": "Teachers acquire vocabulary in children's home languages. Research on translanguaging indicates benefits of home language use for communication with infants and toddlers (Zheng et al., 2024)."
      },
      {
        "kind": "paragraph",
        "lead": "Inclusion:",
        "text": "Teachers adjust teaching activities to accommodate individual students and plan across subject areas rather than teaching discrete skills (Garvis et al., 2019)."
      },
      {
        "kind": "paragraph",
        "text": "Teaching techniques for toddlers include providing more choices and experiences and allowing more practice with activities. Repetition of activities is helpful for toddlers (Masterson, 2018)."
      }
    ]
  },
  {
    "id": "play-environments",
    "number": 3,
    "title": "Infant and Toddler Play Environments",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "The environment is an essential resource for learning, supporting play and other social interactions (Kaywork, 2020; State Capacity Building Center, 2018). Guidelines for effective play environments include"
      },
      {
        "kind": "paragraph",
        "lead": "Safe and secure:",
        "text": "Remove or reduce risks and choose age-appropriate toys and other supplies to avoid choking hazards, as young children frequently explore objects in their mouths. Teachers buy nondangerous and long-lasting toys and other supplies from reliable vendors for young children (Kaywork, 2020)."
      },
      {
        "kind": "paragraph",
        "lead": "Zoned with flexibility:",
        "text": "Quiet spaces for play and social interaction are provided in addition to spaces that promote crawling and walking. Low shelves allow children to access learning resources (Clarke, 2021)."
      },
      {
        "kind": "paragraph",
        "lead": "Sensory and multifunctional:",
        "text": "Loose parts, including baby baskets and mirrors, made from a variety of materials, including soft and hard natural and manufactured materials, offer young children other ways to play with objects, such as putting them in their mouths and throwing them (Clarke, 2021; Harding, 2023)."
      },
      {
        "kind": "paragraph",
        "lead": "Indoors and outdoors:",
        "text": "Offering safe and supervised outdoor play and other sensory and developmentally appropriate experiences for children, including babies, is an important practice (ACECQA, 2026)."
      },
      {
        "kind": "paragraph",
        "lead": "Calm and tidy:",
        "text": "Many toys and other items can be distracting for young children. Strategies teachers may use to reduce distraction include rotating toys and activities to maintain interest (State Capacity Building Center, 2018)."
      },
      {
        "kind": "paragraph",
        "lead": "Culturally inclusive:",
        "text": "Display family photos and items from home cultures, including books and other natural materials, to help children feel welcomed and accepted (Clarke, 2021)."
      },
      {
        "kind": "paragraph",
        "text": "Educators observe infants' and toddlers' interactions with their environments and make adjustments. Quality practices in early childhood settings can be measured using the Infant/Toddler Environment Rating Scale (Teachers College, Columbia University, 2021) and NQS Quality Area 3."
      }
    ]
  },
  {
    "id": "development-wellbeing",
    "number": 4,
    "title": "Supporting the Development and Wellbeing of Infants and Toddlers",
    "blocks": [
      {
        "kind": "paragraph",
        "lead": "Development and learning are interconnected:",
        "text": "Teachers take a holistic approach to children's development, not just particular skill areas, in planning instruction (Garvis et al., 2019). Strategies to support learning include"
      },
      {
        "kind": "paragraph",
        "lead": "Secure attachment:",
        "text": "Physical contact and comfort from regular caregivers and others help children learn by offering emotional support (Zero to Three, 2021b)."
      },
      {
        "kind": "paragraph",
        "lead": "Uninterrupted play:",
        "text": "Teachers give students time for continuous play because it helps them build physical and mental skills (Harding, 2023)."
      },
      {
        "kind": "paragraph",
        "lead": "Learning through routines:",
        "text": "Routines around meals, sleep, and hygiene can help with language learning (Masterson, 2018)."
      },
      {
        "kind": "paragraph",
        "lead": "Physical health:",
        "text": "Opportunities for physical activity and sleep and regular access to nutritious foods and outdoor spaces support learning and development (ACECQA, 2026)."
      },
      {
        "kind": "paragraph",
        "lead": "Opportunities for observation based on learning trajectories:",
        "text": "Established milestones and learning trajectories can offer opportunities for teachers to observe and identify students who may need additional help (AERO, 2023a, 2023b, 2023c; Petty, 2009)."
      },
      {
        "kind": "paragraph",
        "lead": "Family collaborations:",
        "text": "Families can provide valuable insights about a child's needs and service planning (Dean et al., 2019)."
      },
      {
        "kind": "paragraph",
        "lead": "Learning resources:",
        "text": "We have seven learning resources used in Sections 5 to 9 and in our seven videos. Our seven learning resources represent all five learning contexts."
      },
      {
        "kind": "table",
        "caption": "Learning resources",
        "columns": [
          "Material",
          "Type",
          "Main domain",
          "How it supports development"
        ],
        "rows": [
          [
            "Dear Zoo (Campbell, 1982)",
            "Picture book",
            "Cognitive",
            "Lift-the-flap hiding builds object permanence and prediction, as children guess and remember the sequence."
          ],
          [
            "Where Is the Green Sheep? (Fox & Horacek, 2004)",
            "Picture book",
            "Language and literacy",
            "Rhyme, repetition and simple vocabulary invite children to point, name and join in."
          ],
          [
            "\"The Wheels on the Bus\" (traditional)",
            "Song",
            "Social",
            "Shared actions build belonging and turn-taking as children imitate peers."
          ],
          [
            "\"If You're Happy and You Know It\" (traditional)",
            "Song",
            "Emotional",
            "Actions for different feelings give children gestures and words to express emotions."
          ],
          [
            "\"Round and Round the Garden\" (traditional)",
            "Rhyme",
            "Perceptual",
            "Anticipation and a gentle tickle on the palm link touch, sound and rhythm."
          ],
          [
            "\"Hush, Little Baby\" (traditional)",
            "Lullaby",
            "Emotional",
            "A slow, soothing voice supports co-regulation and attachment."
          ],
          [
            "\"Copy Me\" freeze-and-dance (original)",
            "Movement game",
            "Cognitive",
            "Copying and stopping on cue builds attention, memory and early self-control (AERO, 2023a)."
          ]
        ],
        "stack": true
      }
    ]
  },
  {
    "id": "cognitive-development",
    "number": 5,
    "title": "Supporting Cognitive Development",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Cognitive development includes reasoning and memory skills in children. Cognitive skills in infants develop through sensory and motor play and other experiences, such as learning about object permanence and cause and effect. Cognitive skills in toddlers develop through pretend play and other experiences, such as learning concepts related to mathematics (Garvis et al., 2019; Kaywork, 2020). Development of executive functions, such as attention and working memory, in children develops gradually through responsive play experiences (AERO, 2023a)."
      },
      {
        "kind": "paragraph",
        "lead": "Educator skills:",
        "text": "Skills educators can use to support children include observing children at play and asking open-ended questions, providing multiple opportunities for learning, assisting children without giving them answers, and explaining to children what they have learned (Dean et al., 2019; Masterson, 2018)."
      },
      {
        "kind": "list",
        "lead": "Curriculum topics:",
        "items": [
          {
            "label": "Math and numeracy:",
            "text": "Filling, emptying and sorting objects by color."
          },
          {
            "label": "Science:",
            "text": "Dropping and rolling objects; basic concepts about motion (Harding, 2023)."
          },
          {
            "label": "Engineering:",
            "text": "Making towers and ramps from blocks and cardboard."
          }
        ]
      },
      {
        "kind": "table",
        "caption": "Learning experiences",
        "columns": [
          "Age and experience",
          "Learning intention and EYLF outcome",
          "Educator strategies and safety"
        ],
        "rows": [
          [
            "0–12 months: Hide and find (Science)",
            "Baby finds a partly hidden toy, showing early object permanence. Outcome 4: confident and involved learners.",
            "Narrate \"Where's the rattle?\", celebrate finds and repeat. Use objects that pass the small-parts (choke tube) test and supervise closely."
          ],
          [
            "12–24 months: Post and stack (Mathematics)",
            "Toddler explores \"in\", \"out\" and \"more\" by posting blocks into containers. Outcome 4.",
            "Use position and quantity words, vary container sizes and let the child lead. Choose sturdy containers without sharp edges."
          ],
          [
            "2–3 years: Ramps and rollers (Engineering)",
            "Children predict and test which objects roll, building early reasoning. Outcomes 4 and 5: effective communicators.",
            "Ask \"What do you think will happen?\" and record their ideas. Secure the ramp and keep walkways clear."
          ]
        ],
        "stack": true
      },
      {
        "kind": "paragraph",
        "lead": "Materials.",
        "text": "Dear Zoo (Campbell, 1982) builds prediction and memory, and \"Copy Me\" builds attention and self-control (AERO, 2023a)."
      }
    ]
  },
  {
    "id": "social-development",
    "number": 6,
    "title": "Fostering Social Development",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Social development includes a child's ability to form relationships and share physical space with other people. Relationships between children and teachers can support relationships between children. Infant relationships with teachers are based mainly on visual cues, such as facial expressions. Toddler relationships with teachers grow from solitary and side-by-side play with other children to cooperative and contentious play with other children as toddlers learn to interact with peers (AERO, 2023c; Kaywork, 2020; Petty, 2009)."
      },
      {
        "kind": "paragraph",
        "lead": "Educator skills:",
        "text": "Educators build warm relationships with children. They model expected behaviour for children. They comment on children's activities, such as, \"You both want the truck.\" They use techniques other than punishment to help children resolve conflicts. They work with parents to understand their cultural values. (Arthur et al., 2024; Dean et al., 2019; Zero to Three, 2021a)"
      },
      {
        "kind": "list",
        "lead": "Curriculum activities:",
        "items": [
          {
            "label": "Humanities and social sciences:",
            "text": "activities using family photos and classroom plants."
          },
          {
            "label": "Drama and puppet activities:",
            "text": "puppets that greet students by name."
          },
          {
            "label": "Movement and music:",
            "text": "group singing with action words."
          }
        ]
      },
      {
        "kind": "table",
        "caption": "Learning experiences",
        "columns": [
          "Age and experience",
          "Learning intention and EYLF outcome",
          "Educator strategies and safety"
        ],
        "rows": [
          [
            "0–12 months: Mirror and me (Humanities)",
            "Baby responds to faces and sounds, beginning social connection. Outcome 1: identity.",
            "Respond to every coo, and name faces and feelings. Use a shatterproof mirror, fixed securely, and supervise tummy time."
          ],
          [
            "12–24 months: Puppet hello (Drama and puppetry)",
            "Toddlers greet others with a wave, word or hug. Outcome 2: connection with and contribution to the world.",
            "Model gentle touch and welcome shy children without pressure. Choose puppets with securely attached eyes and no loose parts."
          ],
          [
            "2–3 years: Our picnic (Humanities)",
            "Children practise sharing and turn-taking in pretend play. Outcome 2.",
            "Prompt \"Your turn, then Mia's turn\" and provide duplicates of popular items. Use unbreakable plates and no small play food."
          ]
        ],
        "stack": true
      },
      {
        "kind": "paragraph",
        "lead": "Materials.",
        "text": "\"The Wheels on the Bus\" builds belonging through shared actions, and Where Is the Green Sheep? (Fox & Horacek, 2004) invites children to read together."
      }
    ]
  },
  {
    "id": "emotional-development",
    "number": 7,
    "title": "Fostering Emotional Development",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Emotional development involves learning about emotions and how to manage them. Positive attachments to caregivers help children manage emotional stress. Ways to support emotional development in infants and toddlers include strategies and supports offered by primary caregivers (Kaywork, 2020; Zero to Three, 2021b). Crying and smiling are ways infants express needs. Toddlers have intense emotions and limited ability to manage them. Tantrums in toddlers are a way of communicating (Raising Children Network, 2021c)."
      },
      {
        "kind": "paragraph",
        "lead": "Educator skills:",
        "text": "Educators can respond quickly and positively, regulate children's behaviour alongside them, name feelings (\"You're sad Mum has gone\"), and account for differences in children's needs (AERO, 2023c; Dean et al., 2019; Zero to Three, 2021a)."
      },
      {
        "kind": "list",
        "lead": "Curriculum activities:",
        "items": [
          {
            "label": "Art:",
            "text": "Finger paints and play dough. Expressed feelings."
          },
          {
            "label": "Music and movement:",
            "text": "Lullabies and rocking. Expressed feelings."
          },
          {
            "label": "Dramatic play and puppetry:",
            "text": "Stuffed animals and puppets. Expressed feelings of happiness, sadness, and sleepiness."
          }
        ]
      },
      {
        "kind": "table",
        "caption": "Learning experiences",
        "columns": [
          "Age and experience",
          "Learning intention and EYLF outcome",
          "Educator strategies and safety"
        ],
        "rows": [
          [
            "0–12 months: Sway and sing (Movement and music)",
            "Baby calms and connects through a familiar voice and rhythm. Outcome 3: wellbeing.",
            "Hold the baby close, match tone and pace to their cues and keep eye contact. Support the head and neck, and lay a sleepy baby on their back in a cot."
          ],
          [
            "12–24 months: Teddy needs a cuddle (Drama)",
            "Toddler shows early empathy by comforting a teddy. Outcome 3.",
            "Model pats and soft words, and name the feeling (\"Teddy feels sad\"). Use soft toys without button eyes or loose parts."
          ],
          [
            "2–3 years: Colour my feeling (Art)",
            "Children express feelings through colour and talk. Outcomes 3 and 5: effective communicators.",
            "Accept every choice and ask \"Tell me about your picture\" rather than labelling feelings for them. Use non-toxic, washable paint and supervise."
          ]
        ],
        "stack": true
      },
      {
        "kind": "paragraph",
        "lead": "Materials.",
        "text": "\"If You're Happy and You Know It\" gives children actions to express feelings, and \"Hush, Little Baby\" supports calm and connection."
      }
    ]
  },
  {
    "id": "language-literacy",
    "number": 8,
    "title": "Facilitating Language and Literacy Development",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Language and literacy skills include listening, cooing and babbling, talking, interest in books and music, and other print materials. Language and literacy skills begin at birth and are fostered through social interactions, including cooing and babbling by infants, talking after 1 year of age, and rapid increases in vocabulary and complex language skills among toddlers (AERO, 2023b; Petty, 2009; Raising Children Network, 2021b)."
      },
      {
        "kind": "paragraph",
        "lead": "Educator skills:",
        "text": "Educators speak and sing to children often, give children time to respond, build on and ask open-ended questions about children's responses. Techniques to use with young children include talking and singing often with children, asking children questions, expanding and asking open-ended questions about what children say. Recommended resources for infants include board books with few or simple pictures and cloth books; recommended resources for toddlers include simple storybooks (Dean et al., 2019; Kaywork, 2020). Honor children's home languages. Code-switching, or switching between languages, is a common practice in many bilingual homes (Zheng et al., 2024)."
      },
      {
        "kind": "list",
        "lead": "Curriculum resources:",
        "items": [
          {
            "label": "Language and literacy:",
            "text": "Joint reading and rhyming and sharing books activities."
          },
          {
            "label": "Technology:",
            "text": "Devices to record and play children's voices."
          },
          {
            "label": "Drama and puppetry:",
            "text": "Puppets that can speak to children."
          }
        ]
      },
      {
        "kind": "table",
        "caption": "Learning experiences",
        "columns": [
          "Age and experience",
          "Learning intention and EYLF outcome",
          "Educator strategies and safety"
        ],
        "rows": [
          [
            "0–12 months: Baby conversations (Language and literacy)",
            "Baby takes turns in vocal exchanges, laying foundations for communication. Outcome 5: effective communicators.",
            "Imitate sounds, pause and smile so the baby can \"answer\". Use cloth or board books with no detachable parts."
          ],
          [
            "12–24 months: Point and name (Drama and puppetry)",
            "Toddlers link words to pictures and objects. Outcome 5.",
            "A puppet \"searches\" through Where Is the Green Sheep? while the educator repeats clear words and adds one new word. Use puppets without loose parts."
          ],
          [
            "2–3 years: Our story recorder (Technologies)",
            "Children tell a short story and hear their own voice, extending vocabulary and sentences. Outcomes 4 and 5.",
            "Ask \"What happened next?\" and keep screen time brief and shared. Place the device on a stable surface, keep cords away and get family permission before saving recordings."
          ]
        ],
        "stack": true
      },
      {
        "kind": "paragraph",
        "lead": "Materials.",
        "text": "Where Is the Green Sheep? (Fox & Horacek, 2004) offers rhyme and repetition, and \"Round and Round the Garden\" builds listening and anticipation. Educators need not finish a book; the interaction matters more."
      }
    ]
  },
  {
    "id": "perceptual-development",
    "number": 9,
    "title": "Perceptual Development and the Five Senses",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Perception involves the way the brain interprets information from the eyes, ears, skin, tongue, and nose. Newborns can perceive information and quickly progress in their perceptional abilities, with preferences for faces and other visual images as well as sounds they recognise. Toddlers and preschoolers learn about and interact with their surroundings using visual and other sensory and motor skills (Aral & Saglam, 2016; Hewer, 2017; Kaywork, 2020)."
      },
      {
        "kind": "paragraph",
        "lead": "Educator skills:",
        "text": "Skills for educators include offering varied and appropriate sensory experiences, following children's interests, identifying signs of overstimulation in children, naming sensory experiences for children, and offering objects that are too large to present a choking hazard (Kaywork, 2020; Masterson, 2018)."
      },
      {
        "kind": "list",
        "lead": "Curriculum activities:",
        "items": [
          {
            "label": "Art:",
            "text": "Finger paints. Clay and collage projects."
          },
          {
            "label": "Science:",
            "text": "Projects related to sun and shade. Shadow-building projects."
          },
          {
            "label": "Music and movement:",
            "text": "Rattles, shakers, and drums."
          },
          {
            "label": "STEAM:",
            "text": "Melting coloured ice in water projects combine art and math with science activities."
          }
        ]
      },
      {
        "kind": "table",
        "caption": "Learning experiences",
        "columns": [
          "Age and experience",
          "Learning intention and EYLF outcome",
          "Educator strategies and safety"
        ],
        "rows": [
          [
            "0–12 months: Texture basket (Science)",
            "Baby explores soft, smooth, crinkly and bumpy objects by touch and mouth, refining sensory discrimination. Outcome 4: confident and involved learners.",
            "Follow the baby's interest and describe each texture (\"soft\", \"bumpy\"). Use clean, large objects with no small parts, and supervise closely."
          ],
          [
            "12–24 months: Shake and listen (Movement and music)",
            "Toddlers notice differences in sound and match them with movement. Outcomes 3 and 4.",
            "Model fast and slow, loud and soft, and join in the rhythm. Seal containers securely and check them daily."
          ],
          [
            "2–3 years: Melting colours (Integrated STEAM)",
            "Children observe change and mix colours through touch and sight. Outcome 4.",
            "Ask \"How does it feel?\" and \"What changed?\" Use non-toxic food colouring, limit cold contact time and wipe spills promptly."
          ]
        ],
        "stack": true
      },
      {
        "kind": "paragraph",
        "lead": "Materials.",
        "text": "\"Round and Round the Garden\" brings anticipation and gentle touch to the palm, and \"Hush, Little Baby\" develops listening to a familiar voice."
      }
    ]
  },
  {
    "id": "references",
    "number": null,
    "title": "References",
    "blocks": [
      {
        "kind": "references",
        "items": [
          {
            "text": "Aral, N., & Saglam, M. (2016). Perception development in infants."
          },
          {
            "text": "Arthur, L., Beecher, B., Death, E., Dockett, S., & Farmer, S. (2024). Programming and planning in early childhood settings (9th ed.). Cengage."
          },
          {
            "text": "Australian Children's Education and Care Quality Authority. (2022). The Early Years Learning Framework planning cycle.",
            "urls": [
              "https://www.acecqa.gov.au/sites/default/files/2023-03/EYLF-planning-cycle-A3.pdf"
            ]
          },
          {
            "text": "Australian Children's Education and Care Quality Authority. (2026). Babies and outdoor play.",
            "urls": [
              "https://www.acecqa.gov.au/sites/default/files/2026-01/QA3%20Babies%20and%20outdoor%20play.pdf"
            ]
          },
          {
            "text": "Australian Education Research Organisation. (2023a). Learning trajectory: Executive functions."
          },
          {
            "text": "Australian Education Research Organisation. (2023b). Learning trajectory: Language and communication."
          },
          {
            "text": "Australian Education Research Organisation. (2023c). Learning trajectory: Social and emotional development."
          },
          {
            "text": "Australian Government Department of Education. (2022). Belonging, being and becoming: The Early Years Learning Framework for Australia (V2.0)."
          },
          {
            "text": "Campbell, R. (1982). Dear zoo. Macmillan."
          },
          {
            "text": "Clarke, J. (2021). Playful learning spaces for babies and toddlers. The Empowered Educator Online.",
            "urls": [
              "https://theempowerededucatoronline.com/2017/08/playful-learning-spaces-for-babies-and-toddlers.html/"
            ]
          },
          {
            "text": "Dean, A., LeMoine, S., & Mayoral, M. (2019). Zero to Three critical competencies for infant-toddler educators. Zero to Three."
          },
          {
            "text": "Fox, M., & Horacek, J. (2004). Where is the green sheep? Viking."
          },
          {
            "text": "Garvis, S., Phillipson, S., Clarke, S., Harrison, L., McCormack, J., & Pendergast, D. (2019). Child development and learning. Oxford University Press."
          },
          {
            "text": "Harding, J. (2023). The brain that loves to play: A visual guide to child development, play, and brain growth. Taylor & Francis Group."
          },
          {
            "text": "Hewer, M. (2017). Perception and play: How children view the world.",
            "urls": [
              "https://www.psychologicalscience.org/observer/perception-and-play-how-children-view-the-world"
            ]
          },
          {
            "text": "Kaywork, J. (2020). An educator's guide to infant and toddler development: Understanding and responding appropriately. Routledge, Taylor & Francis Group."
          },
          {
            "text": "Masterson, M. L. (2018). Let's talk toddlers: A practical guide to high-quality teaching. Redleaf Press."
          },
          {
            "text": "Petty, K. (2009). Developmental milestones of young children. Redleaf Press."
          },
          {
            "text": "Raising Children Network. (2021a, February 22). Babies (3–12 months) [Website].",
            "urls": [
              "https://raisingchildren.net.au/babies"
            ]
          },
          {
            "text": "Raising Children Network. (2021b, February 22). Newborns (0–3 months) [Website].",
            "urls": [
              "https://raisingchildren.net.au/newborns"
            ]
          },
          {
            "text": "Raising Children Network. (2021c, February 22). Toddlers (1–3 years) [Website].",
            "urls": [
              "https://raisingchildren.net.au/toddlers"
            ]
          },
          {
            "text": "State Capacity Building Center. (2018). Creating nurturing environments for infants and toddlers.",
            "urls": [
              "https://childcareta.acf.hhs.gov/sites/default/files/public/itrg_article_preparing_the_environment.pdf"
            ]
          },
          {
            "text": "Teachers College, Columbia University. (2021). Environment rating scales: Infant/toddler environment rating scale.",
            "urls": [
              "https://ers.fpg.unc.edu/related-works.html"
            ]
          },
          {
            "text": "Zero to Three. (2021a, February 22). Challenging behaviors.",
            "urls": [
              "https://www.zerotothree.org/issue-areas/early-development/"
            ]
          },
          {
            "text": "Zero to Three. (2021b, February 22). Infant and early childhood mental health.",
            "urls": [
              "https://www.zerotothree.org/issue-areas/infant-and-early-childhood-mental-health/"
            ]
          },
          {
            "text": "Zheng, F., Degotardi, S., & Djonov, E. (2024). Translanguaging practices in infant rooms: Case studies of Chinese-Australian bilingual infant-educator interactions. International Journal of Bilingual Education and Bilingualism.",
            "urls": [
              "https://www.tandfonline.com/doi/full/10.1080/13670050.2024.2320843"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ai-bibliography",
    "number": null,
    "title": "Generative AI bibliography",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "This assessment utilised AI such as Grammarly to check spelling, grammar and structure."
      },
      {
        "kind": "references",
        "items": [
          {
            "text": "Grammarly. (2026). Grammarly. Grammarly.com.",
            "urls": [
              "https://www.grammarly.com"
            ]
          },
          {
            "text": "I used AI to better understand the topic and fix my reference. OpenAI. (2026). ChatGPT [Large language model].",
            "urls": [
              "https://chatgpt.com/",
              "https://chatgpt.com/share/6b027fba-10a4-83ec-bec7-f8b65a711f52?ogimg=plain"
            ]
          }
        ]
      }
    ]
  }
];
