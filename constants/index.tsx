import {
  BookOpen,
  Facebook,
  FileText,
  Gamepad,
  Mail,
  PhoneCallIcon,
  Video,
} from "lucide-react";
import fleshandspirit from "@/public/games/flesh-and-spirit.webp";
import overcomers from "@/public/games/overcomers.webp";
import lovecity from "@/public/games/love-city.webp";
import godsArmour from "@/public/games/gods-armour.webp";
import godsPower from "@/public/games/gods-power.webp";
import soulwinner from "@/public/games/soulwinner.webp";
import gospelTract from "@/public/resources/gospel-tracts.jpg";
import visualAids from "@/public/resources/training-kits.jpg";
import holySpiritFlashcards from "@/public/resources/holy-spirit-flashcards.jpg";
import holySpiritManual from "@/public/resources/holy-spirit-manual.jpg";
import salvationFlashcards from "@/public/resources/salvation-flashcards.jpg";
import salvationManual from "@/public/resources/salvation-manual.jpg";


export const footerLinks = [
  {
    name: "About Us",
    url: "/about",
  },
  {
    name: "Contact Us",
    url: "/contact",
  },
  {
    name: "Newsletter",
    url: "/newsletter",
  },
];

export const socialLinks = [
  {
    icon: <Facebook color="white" />,
    url: "https://www.facebook.com/share/1JUd8RDpPk/",
  },
  {
    icon: <Mail color="white" />,
    url: "mailto:ccrmjuly2022@gmail.com",
  },
  {
    icon: <PhoneCallIcon color="white" />,
    url: "07043454841",
  },
];

export const involvementWays = [
  {
    title: "Volunteering",
    description:
      "Serve as a volunteer in our programmes or offer professional services",
  },
  {
    title: "Prayer Partner",
    description:
      "Join our weekly WhatsApp prayer meetings on Mondays (18:00 WAT)",
  },
  {
    title: "Financial Partner",
    description: "Provide regular financial support for our ministry work",
  },
  {
    title: "Donor",
    description: "Donate materials, gift items, equipment, properties, etc.",
  },
  {
    title: "Invitation",
    description: "Invite us to reach children in your community",
  },
  {
    title: "Patron",
    description: "Serve as a patron of CCRM on recommendation",
  },
];

export const needs = [
  "Intercessors",
  "Volunteers",
  "CCRM offices/accommodation",
  "Office equipment and accessories",
  "A bus",
  "Game and sports equipment",
  "Gadgets and tools for recreational and resource centres",
  "Play fields to host games and sports outreaches",
  "Financial support",
];

export const aims = [
  "Communicate God's Word in creative and fun ways to children",
  "Create, publish, and distribute resource materials for children",
  "Provide resource and recreational centres for children, parents, and children's ministers",
  "Distribute children's Bibles and other resource materials",
  "Teach children God's Word for life transformation using resource materials",
  "Win children to Christ through evangelistic and educational programmes",
  "Focus on developing godly character alongside spiritual gifts and talents",
  "Provide counselling and training for parents and children's ministers",
  "Establish a children's discipleship programme/junior Bible school",
  "Offer practical aid (charity, scholarships) to children and those in need",
];

export const resourceCategories = [
  {
    title: "Curriculum Materials",
    description:
      "Comprehensive, age-appropriate Bible study materials for different contexts",
    icon: <BookOpen className="h-7 w-7" />,
    tone: "sky" as const,
  },
  {
    title: "Activity Guides",
    description:
      "Creative activities, games, and crafts that reinforce biblical lessons",
    icon: <FileText className="h-7 w-7" />,
    tone: "green" as const,
  },
  {
    title: "Visual Resources",
    description:
      "Videos, presentations, and visual aids to enhance children's learning",
    icon: <Video className="h-7 w-7" />,
    tone: "blue" as const,
  },
  {
    title: "Bible Games",
    description:
      "Godly games that teach children about biblical truths and character-building",
    icon: <Gamepad className="h-7 w-7" />,
    tone: "red" as const,
  },
];

/** e.g. ₦3,000 */
export const formatPrice = (naira: number) => `₦${naira.toLocaleString("en-NG")}`;

export const resourcePhones = [
  { href: "tel:+2347084925570", label: "0708 492 5570" },
  { href: "tel:+2348062302890", label: "0806 230 2890" },
];

export const featuredResources = [
  {
    slug: "flesh-and-spirit",
    title: "Flesh & Spirit",
    details: "The board shows works of the flesh such as anger, jealousy, lying, stealing and cheating, alongside the fire and dove of the Holy Spirit, with a crown to reach at the end.",
    contents: [] as string[],
    seo: {
      title: "Flesh & Spirit Bible Board Game | Character Building for Children | CCRM",
      description: "A Bible board game from Nigeria that builds godly character and encourages Spirit-filled living. Great for children, teens and families. Order from CCRM.",
    },
    description: {
      title: "Build godly character and live a Spirit-filled life! This game:",
      body: [
        "Challenges you to make wise choices and develop Christ-like character",
        "Encourages Spirit-led living, helping you overcome the flesh",
        "Discourages lying, stealing, anger and more",
        "Fosters a deeper understanding of spiritual growth and maturity",
      ],
    },
    type: "Bible Board Game",
    price: 3000,
    image: fleshandspirit,
  },
  {
    slug: "love-city",
    title: "Love City",
    details: "The heart-shaped board takes players through a whole city, with a church, hospital, market, school, bank, prison, playground, street corner and Bible club. At each stop there are people to love in practical ways.",
    contents: [] as string[],
    seo: {
      title: "Love City Bible Board Game | Practical Christian Living | CCRM",
      description: "Love City is a Bible board game that teaches children to visit the sick, help the poor, give to God and share Christ's love. Order from CCRM Nigeria.",
    },
    description: {
      title:
        "Live out your faith in a city that needs love! This game encourages:",
      body: [
        "Practical Christian living: visit the sick and prisoners, help the poor, and give to God",
        "Selfless acts of kindness: experience the joy of serving others",
        "Sharing Christ's love with those around you",
      ],
    },
    type: "Bible Board Game",
    price: 3000,
    image: lovecity,
  },
  {
    slug: "overcomers",
    title: "Overcomers",
    details: "The Overcomers wheel is played with power cards. Around it, players face the flesh, worldliness and Satan's stronghold.",
    contents: [] as string[],
    seo: {
      title: "Overcomers Bible Board Game | Victorious Christian Living | CCRM",
      description: "Overcomers is a Bible board game that teaches children and teens how to overcome sin and Satan, with 7 principles for victorious Christian living.",
    },
    description: {
      title: "Join the battle for spiritual victory! Players will discover:",
      body: [
        "How to conquer sin and Satan's stronghold",
        "7 powerful principles for victorious Christian living",
        "Soul-winning adventure",
      ],
    },
    type: "Bible Board Game",
    price: 3000,
    image: overcomers,
  },
  {
    slug: "gods-armour",
    title: "God's Armour",
    details: "The pack has armour cards for the player to use against the attack cards, each with a Bible verse.",
    contents: ["Armour cards, such as Sword of the Spirit and Helmet of Salvation", "Attack cards", "The Name of Jesus and Holy Ghost cards"] as string[],
    seo: {
      title: "God's Armour Bible Card Game | Ephesians 6 for Children | CCRM",
      description: "A Bible card game from Nigeria that teaches children, teens and families to overcome attacks and temptations with the armour of God. Order for N1,500.",
    },
    description: {
      title: "Put on the armour of God! Players will learn:",
      body: ["How to overcome attacks and temptations using the pieces of God's armour"],
    },
    type: "Bible Card Game",
    price: 1500,
    image: godsArmour,
  },
  {
    slug: "gods-power",
    title: "God's Power",
    details: "Attack cards show what the enemy does, such as sickness and affliction. Power cards show how to overcome, each with a Bible verse.",
    contents: ["Attack cards", "Power cards, such as Faith, Praise and Prayer"] as string[],
    seo: {
      title: "God's Power Bible Card Game | Faith, Prayer & Praise | CCRM",
      description: "A Bible card game that teaches children and teens to overcome through faith, prayer, praise, worship and God's Word. Order from CCRM Nigeria for N1,500.",
    },
    description: {
      title: "Overcome attacks from the kingdom of darkness! Players will learn to use:",
      body: ["Faith, prayer, praise and worship", "The Name and the Blood of Jesus", "God's Word", "Holy Ghost power"],
    },
    type: "Bible Card Game",
    price: 1500,
    image: godsPower,
  },
  {
    slug: "soulwinner",
    title: "Soulwinner",
    details: "The pack has cards that show ways to tell others about Jesus, and cards for the souls won.",
    contents: ["Cards with ways to share your faith", "Soul cards", "Key cards"] as string[],
    seo: {
      title: "Soulwinner Bible Card Game | Evangelism for Children | CCRM",
      description: "A Bible card game that teaches children, teens and families how to share their faith and win souls for Christ. Order from CCRM Nigeria for N1,500.",
    },
    description: {
      title: "Learn how to evangelise and win souls! Players will use:",
      body: ["Personal testimony", "Songs and drama", "Scriptures", "Showing love to others"],
    },
    type: "Bible Card Game",
    price: 1500,
    image: soulwinner,
  },
  {
    slug: "childrens-gospel-tract",
    title: "Children's Gospel Tract",
    details: "The tract is titled \"A Brand New Life\". Each page has a picture, a short explanation and Bible verses to read.",
    contents: ["All have sinned", "Everyone needs God", "God's amazing love", "Repent and turn to Jesus", "A new life", "You need to grow as a child of God", "Everlasting life"] as string[],
    seo: {
      title: "Children's Gospel Tract: A Brand New Life | CCRM Nigeria",
      description: "An illustrated gospel tract that explains salvation to children in simple words, with pictures and Bible verses. Hard copies available from CCRM.",
    },
    description: {
      title:
        "A child-friendly gospel presentation designed to clearly communicate salvation.",
      body: [
        "Simple and engaging message of new life in Christ",
        "Colorful illustrations for easy understanding",
      ],
    },
    type: "Gospel Tracts",
    isNewRelease: true,
    image: gospelTract,
  },

  {
    slug: "visual-aids-training-kit",
    title: "Visual Aids Training Kit",
    details: "The kit gives children's teachers samples and pictures they can use in class.",
    contents: ["A sample Bible lesson", "Activity samples: colouring, a maze, a word search and picture matching", "Visualised memory verses and a memory verse craft", "Stick figure and facial expression drawing", "Picture sets on salvation, the Holy Spirit, talents and gifts, and practical Christianity and career"] as string[],
    seo: {
      title: "Visual Aids Training Kit for Sunday School Teachers | CCRM",
      description: "A teaching kit for Sunday school and children's church: sample Bible lesson, activity sheets, visualised memory verses and picture sets. From CCRM Nigeria.",
    },
    description: {
      title:
        "A complete visual teaching toolkit to enhance children's ministry lessons.",
      body: [
        "Illustrated teaching aids and activity sheets",
        "Structured lesson guidance for teachers",
      ],
    },
    type: "Training Material",
    isNewRelease: true,
    image: visualAids,
  },

  {
    slug: "holy-spirit-flashcards",
    title: "Holy Spirit Lesson Flashcards",
    details: "Each picture card shows one thing the Bible teaches about the Holy Spirit, with a verse to read.",
    contents: ["Gentle and peaceful, like a dove", "Our Comforter", "Our Teacher", "Our Helper", "Our Advocate", "He empowers us", "A voice in our conscience", "He anoints us", "He purifies us with His fire", "He flows like rivers out of our hearts"] as string[],
    seo: {
      title: "Holy Spirit Flashcards for Children | Bible Lesson Cards | CCRM",
      description: "Illustrated flashcards that teach children who the Holy Spirit is, with a Bible verse on each card. For Sunday school, Bible clubs and outreach.",
    },
    description: {
      title:
        "Engaging flashcards designed to teach children about the Holy Spirit.",
      body: [
        "Biblical truths made simple and memorable",
        "Perfect for classroom and outreach settings",
      ],
    },
    type: "Flashcards",
    isNewRelease: true,
    image: holySpiritFlashcards,
  },

  {
    slug: "holy-spirit-teachers-manual",
    title: "Holy Spirit Lesson Teacher's Manual",
    details: "The manual goes with the Holy Spirit flashcards. It gives the teacher simple words and scriptures for each picture.",
    contents: ["A lesson for each picture, from the dove to living water", "How to receive the baptism of the Holy Spirit", "Steps with scripture references", "A note to the teacher on preparing and praying with children"] as string[],
    seo: {
      title: "Holy Spirit Lesson Teacher's Manual for Children's Ministry | CCRM",
      description: "A teacher's manual for teaching children about the Holy Spirit, with scripture references and a lesson for each flashcard. Order from CCRM Nigeria.",
    },
    description: {
      title:
        "A comprehensive guide to teaching children about the Holy Spirit.",
      body: [
        "Structured lesson plans and teaching notes",
        "Scripture references and practical applications",
      ],
    },
    type: "Teacher's Manual",
    isNewRelease: true,
    image: holySpiritManual,
  },

  {
    slug: "salvation-discipleship-flashcards",
    title: "Salvation & Discipleship Flashcards",
    details: "Twelve picture cards take children from the need for salvation to living as a follower of Jesus.",
    contents: ["All have sinned", "Everyone needs God", "God loves everyone", "Jesus died to save everyone", "Turn to Jesus and receive a new life", "Everlasting life", "Follow Jesus", "Pray, read your Bible and be filled with the Holy Spirit", "Go to church", "Go to Bible club", "Love everyone like Jesus", "Tell others about Jesus"] as string[],
    seo: {
      title: "Salvation & Discipleship Flashcards for Children | CCRM",
      description: "Twelve illustrated flashcards that explain salvation and discipleship to children, with Bible verses. For Bible clubs, Sunday school and outreach.",
    },
    description: {
      title:
        "Visual flashcards that explain salvation and foundational discipleship truths.",
      body: [
        "Clear gospel teaching for young learners",
        "Great for Bible clubs and outreach",
      ],
    },
    type: "Flashcards",
    isNewRelease: true,
    image: salvationFlashcards,
  },

  {
    slug: "salvation-discipleship-teachers-manual",
    title: "Salvation & Discipleship Lessons - Teacher's Manual",
    details: "The manual goes with the Salvation & Discipleship flashcards. Each of its 12 lessons has scriptures to read, words for the teacher to say and a one-line lesson to remember.",
    contents: ["All have sinned", "Everyone needs God", "God's amazing love", "God's Lamb for sacrifice", "Turn to Jesus, and a new life", "Everlasting life", "Follow Jesus", "Stay connected and strong", "Church family", "Bible club", "Love like Jesus", "Tell others"] as string[],
    seo: {
      title: "Salvation & Discipleship Lessons for Children: Teacher's Manual | CCRM",
      description: "12 ready-to-teach Bible lessons on salvation and discipleship for children, with scriptures and teacher's words. Order the manual from CCRM Nigeria.",
    },
    description: {
      title:
        "A structured curriculum for teaching salvation and discipleship principles.",
      body: [
        "Step-by-step lesson breakdown",
        "Practical tools for effective children's ministry",
      ],
    },
    type: "Teacher's Manual",
    isNewRelease: true,
    image: salvationManual,
  },

];
