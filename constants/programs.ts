import type { Tone } from "@/lib/tones";
import { galleryImages } from "./images";

export interface Photo {
  src: string;
  alt: string;
}

export interface Program {
  /** Page address: /programs/<slug> */
  slug: string;
  title: string;
  summary: string;
  /** One paragraph per entry. */
  description: string[];
  activitiesTitle?: string;
  activities: string[];
  /** Practical details such as when and where. */
  facts: { label: string; value: string }[];
  tone: Tone;
  /** The first photo represents the program across the site. */
  photos: Photo[];
  /** Which part of the first photo to keep in view when it is cropped. */
  focus?: string;
  seo: { title: string; description: string };
}

/** The lead photos in order, then the rest of that gallery group. */
const photosFor = (group: string, lead: Photo[]): Photo[] => [
  ...lead,
  ...galleryImages
    .filter((img) => img.group === group && !lead.some((photo) => photo.src === img.thumbnail))
    .map((img) => ({ src: img.thumbnail, alt: img.alt })),
];

export const programs: Program[] = [
  {
    slug: "character-and-charisma-camps",
    title: "Character & Charisma Camps",
    summary:
      "Our annual holiday camp for boys and girls aged 4-15 develops godly character and ethics, helping them discover their potential to serve God and humanity.",
    description: [
      "Our annual holiday camp for boys and girls aged 4-15 began in August 2022. The camp aims to develop godly character and ethics in children, helping them discover their potential to serve God and humanity.",
      "The camps offer children an immersive experience combining faith education with practical skills, arts, and team-building activities. They create lasting memories while nurturing children's spiritual growth.",
    ],
    activitiesTitle: "What children do at camp",
    activities: [
      "Talks, Bible lessons and prayers",
      "Film shows",
      "Drawing, painting, bead making and knitting",
      "Cake making and hairstyling",
      "Musical keyboard training",
      "Games and physical exercises",
    ],
    facts: [
      { label: "Who it's for", value: "Boys and girls aged 4-15" },
      { label: "When", value: "August, in the school holidays" },
      { label: "Where", value: "Ibadan, Oyo State" },
      { label: "Cost", value: "Free" },
    ],
    tone: "red",
    photos: photosFor("Holiday camps", [
      { src: "/web/character-charisma/9.webp", alt: "A classroom full of children wearing number tags at camp" },
      { src: "/web/character-charisma/7.webp", alt: "Children seated in an orange classroom during camp" },
      { src: "/web/character-charisma/10.webp", alt: "Children learning in a baking class at camp" },
      { src: "/web/character-charisma/15.webp", alt: "Children gathered around a cake at camp" },
    ]),
    focus: "center 60%",
    seo: {
      title: "Free Christian Holiday Camp for Children in Ibadan | CCRM",
      description:
        "Character & Charisma Camp is CCRM's free August holiday camp in Ibadan for children aged 4-15, with Bible lessons, crafts, music, baking and games.",
    },
  },
  {
    slug: "game-outreach",
    title: "Monthly Game Outreach",
    summary:
      "On the first Sunday of every month, neighbourhood children join us for games and sports, followed by a brief sharing of God's Word and an altar call.",
    description: [
      "This event takes place on the first Sunday of every month at 4:30 pm. It is open to boys and girls in the neighbourhood, including those from non-Christian backgrounds.",
      "Various games and sports are played, followed by a brief sharing of God's Word and an altar call. Many children have invited Jesus into their hearts during these events. Snacks are served, and the children then depart. Some attendees have joined our weekly Bible Club programme.",
    ],
    activitiesTitle: "Games we play",
    activities: [
      "Bicycling",
      "Football and tennis",
      "Skipping ropes",
      "Balls in baskets",
      "Blindfold and candle games",
    ],
    facts: [
      { label: "Who it's for", value: "All boys and girls in the neighbourhood" },
      { label: "When", value: "First Sunday of every month, 4:30 pm" },
      { label: "Where", value: "Ajibode, Ibadan. Contact us for this month's venue" },
    ],
    tone: "green",
    photos: photosFor("Game outreach", [
      { src: "/web/game-outreach/6.webp", alt: "Children gathered around a football at a game outreach" },
      { src: "/web/game-outreach/2.webp", alt: "A boy playing with a ball on a tall post while others watch" },
      { src: "/web/game-outreach/13.webp", alt: "A small girl in a pink cycling helmet" },
    ]),
    focus: "center 30%",
    seo: {
      title: "Monthly Children's Games & Sports Outreach in Ibadan | CCRM",
      description:
        "Children in Ajibode, Ibadan join CCRM for games, sports and a short message from God's Word on the first Sunday of every month at 4:30 pm.",
    },
  },
  {
    slug: "bible-clubs",
    title: "Weekly Bible Clubs",
    summary:
      "Our weekly Bible Club is a great way for children to learn about God's love and make new friends.",
    description: [
      "Our Bible Clubs provide a fun, engaging environment where children learn biblical truths through stories, games, and creative activities. Meeting weekly, these clubs help children build a strong foundation of faith while developing meaningful friendships.",
      "God's Love Bible Club holds every Sunday evening, hosted by Evangelists Nick and Shola Icha. On the first Sunday of the month, club members invite their friends to the play field for our game outreach.",
    ],
    activitiesTitle: "What we do together",
    activities: [
      "Interactive Bible storytelling",
      "Character-building games and activities",
      "Songs and creative worship",
      "Craft projects that reinforce biblical lessons",
      "Small group discussions appropriate for different age groups",
    ],
    facts: [
      { label: "When", value: "Every Sunday evening, except first Sundays" },
      { label: "Where", value: "Ajibode, Ibadan. Contact us for directions" },
      { label: "Hosts", value: "Evangelists Nick and Shola Icha" },
    ],
    tone: "yellow",
    photos: [
      { src: "/web/hero-image.webp", alt: "A crowd of children laughing and waving at the camera" },
      { src: "/web/game-outreach/12.webp", alt: "Children listening to a short message from God's Word" },
      { src: "/web/game-outreach/9.webp", alt: "Children raising their hands during a message" },
    ],
    focus: "center 55%",
    seo: {
      title: "Weekly Children's Bible Club in Ajibode, Ibadan | CCRM",
      description:
        "Children learn about God's love through Bible stories, songs, games and crafts at CCRM's weekly Bible Club in Ajibode, Ibadan, every Sunday evening.",
    },
  },
  {
    slug: "easter-outreach",
    title: "Easter Outreach",
    summary:
      "On Easter Monday, children gather for worship, Bible lessons, lunch, and outdoor games, with an altar call for children to decide for Christ.",
    description: [
      "On Easter Monday at 10 am, the children gather for worship, a message and altar call. They are then released to their age-grouped classes for Bible lessons and activities. Lunch is served, followed by outdoor games, and every participant goes home with a gift pack.",
      "The outreach started in 2018 as a personal vision of Evangelist Shola Icha and was adopted as a CCRM project in 2022. Between about 175 and 400 children have attended each edition.",
    ],
    activitiesTitle: "What the day includes",
    activities: [
      "Worship and an Easter message",
      "Bible lessons in age-grouped classes",
      "A film show and mascot display",
      "Lunch and outdoor games",
      "A gift pack for every child",
    ],
    facts: [
      { label: "When", value: "Easter Monday, 10 am" },
      { label: "Where", value: "St. Matthew's Anglican Church Hall and Primary School field, Ajibode, Ibadan" },
    ],
    tone: "sky",
    photos: photosFor("Easter outreach", [
      { src: "/web/easter-outreach/5.webp", alt: "Children queuing for a trampoline at the Easter outreach" },
      { src: "/web/easter-outreach/1.webp", alt: "Children dancing with a purple dinosaur mascot" },
      { src: "/web/easter-outreach/2.webp", alt: "Children being served at the Easter outreach" },
    ]),
    seo: {
      title: "Easter Program for Children in Ibadan | CCRM Easter Outreach",
      description:
        "Every Easter Monday, CCRM welcomes children in Ajibode, Ibadan for worship, Bible lessons, lunch, games and gifts. See photos and how to take part.",
    },
  },
  {
    slug: "christmas-outreach",
    title: "Christmas Outreach",
    summary:
      "Children celebrate the birth of Christ with messages, Bible lessons, games, a visit from Father Christmas, meals and gifts.",
    description: [
      "Our Christmas programs share the joy and true meaning of the season through festive events for children and families. These celebrations create meaningful holiday traditions centered on the gift of Christ.",
      "The Christmas party is hosted jointly by CCRM and the Children Evangelism Ministry (CEM) campus unit of the University of Ibadan. About 120 children attended in 2021, about 150 in 2022 and over 200 in 2023.",
    ],
    activitiesTitle: "What the children enjoy",
    activities: [
      "Messages, Bible lessons and prayers",
      "A visit from Father Christmas",
      "Games",
      "Meal packs and gifts",
    ],
    facts: [
      { label: "When", value: "December, before Christmas" },
      { label: "Where", value: "Ibadan. The 2023 party was at Heritage Park, University of Ibadan" },
    ],
    tone: "blue",
    photos: photosFor("Christmas outreach", [
      { src: "/web/christmas-outreach/5.webp", alt: "Father Christmas with children at the outreach" },
      { src: "/web/christmas-outreach/2.webp", alt: "Children and Father Christmas around a cake" },
      { src: "/web/christmas-outreach/6.webp", alt: "Children lined up in front of balloons" },
    ]),
    focus: "center 32%",
    seo: {
      title: "Children's Christmas Party & Outreach in Ibadan | CCRM",
      description:
        "CCRM's Christmas outreach gives children in Ibadan Bible lessons, games, meals, gifts and a visit from Father Christmas. Over 200 attended in 2023.",
    },
  },
  {
    slug: "bible-distribution",
    title: "Free Bible Distribution",
    summary:
      "We place picture Bibles in the hands of little children, to introduce them to God's Word early in life.",
    description: [
      "CCRM has a vision of placing picture Bibles in the hands of little children in order to introduce them to God's Word early in life. Children love reading picture Bibles because they are illustrated with colourful pictures and feature interesting stories.",
      "By January 2024, over 50 copies had been given to children of nursery and primary age. You can partner with us in gifting children with picture Bibles.",
    ],
    activities: [],
    facts: [
      { label: "Who it's for", value: "Children of nursery and primary age" },
      { label: "Cost", value: "Free" },
    ],
    tone: "ink",
    photos: [
      { src: "/web/bible-distribution/2.webp", alt: "A girl in a pink dress holding up her new children's Bible" },
      { src: "/web/bible-distribution/1.webp", alt: "A boy holding his new picture Bible" },
    ],
    focus: "center 22%",
    seo: {
      title: "Free Children's Picture Bibles in Nigeria | CCRM",
      description:
        "CCRM gives free picture Bibles to nursery and primary age children in Nigeria. Read about the project and how you can help gift a child a Bible.",
    },
  },
  {
    slug: "training",
    title: "Training Programmes",
    summary:
      "Online and onsite training that equips children's teachers, caregivers, and parents to inspire and nurture young minds.",
    description: [
      "At CCRM, we're passionate about equipping children's teachers, caregivers, and parents with the skills and knowledge needed to inspire and nurture young minds.",
      "Our comprehensive training programmes, offered both online and onsite, provide practical insights and expert guidance on topics such as teaching, parenting, and spiritual growth. Join us and discover how you can make a lasting impact on the lives of children.",
    ],
    activitiesTitle: "What we cover",
    activities: [
      "Effective evangelism and discipleship strategies for children",
      "Creating engaging and interactive learning experiences",
      "Nurturing spiritual growth and development in children",
    ],
    facts: [
      { label: "Who it's for", value: "Children's teachers, caregivers and parents" },
      { label: "How", value: "Online and onsite" },
    ],
    tone: "red",
    photos: [
      { src: "/web/training/mum-train.webp", alt: "A CCRM trainer speaking at a training session" },
      { src: "/web/training/dad-train.webp", alt: "Two trainers presenting a Bible board game" },
    ],
    seo: {
      title: "Children's Ministry Training for Teachers & Parents | CCRM Nigeria",
      description:
        "Online and onsite training in Nigeria for Sunday school teachers, children's ministers, caregivers and parents on evangelism, teaching and discipleship.",
    },
  },
];

export const programPath = (program: Program) => `/programs/${program.slug}`;
