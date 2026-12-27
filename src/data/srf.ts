export type SrfQuote = {
  text: string;
  source: string;
};

export type SrfImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit: string;
  creditHref: string;
};

export type SrfVideo = {
  id: string;
  title: string;
  teacher: string;
};

export type SrfLink = {
  href: string;
  label: string;
};

export type SrfSection = {
  id: string;
  title: string;
  paragraphs: string[];
  quotes?: SrfQuote[];
  image?: SrfImage;
  videos?: SrfVideo[];
  links?: SrfLink[];
};

export type SrfPage = {
  id: string;
  href: string;
  kicker: string;
  title: string;
  lede: string;
  sections: SrfSection[];
};

export const srfNav: Array<{ href: string; label: string; id: string }> = [
  { href: "/self-realization.html", label: "Yogananda", id: "self-realization" },
  { href: "/yoga-of-jesus.html", label: "Yoga of Jesus", id: "yoga-of-jesus" },
  { href: "/lineage.html", label: "Lineage", id: "lineage" },
  { href: "/after-yogananda.html", label: "After Yogananda", id: "after-yogananda" },
  { href: "/watch.html", label: "Watch", id: "watch" },
  { href: "/read-free.html", label: "Read free", id: "read-free" },
  { href: "/mans-eternal-quest.html", label: "Man’s Eternal Quest", id: "mans-eternal-quest" },
  { href: "/practice.html", label: "Practice", id: "practice" },
];

const yoganandaPortrait: SrfImage = {
  src: "/images/yogananda-1946.jpg",
  alt: "Paramahansa Yogananda, portrait from the 1946 first edition of Autobiography of a Yogi",
  width: 208,
  height: 250,
  credit:
    "Paramahansa Yogananda, 1946. Public domain in the United States: published 1931–1963, copyright not renewed. Wikimedia Commons.",
  creditHref: "https://commons.wikimedia.org/wiki/File:Paramahansa_Yogananda.jpg",
};

const yoganandaMeditating: SrfImage = {
  src: "/images/yogananda-meditating.jpg",
  alt: "Paramahansa Yogananda seated in meditation",
  width: 300,
  height: 444,
  credit:
    "Paramahansa Yogananda meditating, dated 6 January 1910 on the Commons file page. Public domain in the United States: published 1931–1963, copyright not renewed. Wikimedia Commons.",
  creditHref: "https://commons.wikimedia.org/wiki/File:Paramahansa-Yogananda-meditating.jpg",
};

const lahiriPortrait: SrfImage = {
  src: "/images/lahiri-mahasaya.jpg",
  alt: "Lahiri Mahasaya seated in meditation",
  width: 720,
  height: 880,
  credit:
    "Lahiri Mahasaya, from the illustrated 1946 Autobiography of a Yogi. Public domain in the United States: copyright of the 1946 edition was not renewed. Wikimedia Commons.",
  creditHref: "https://commons.wikimedia.org/wiki/File:Lahiri_Mahasaya.jpg",
};

const yukteswarPortrait: SrfImage = {
  src: "/images/sri-yukteswar.jpg",
  alt: "Swami Sri Yukteswar standing in the pose published in the 1946 Autobiography of a Yogi",
  width: 640,
  height: 1037,
  credit:
    "Swami Sri Yukteswar, from the 1946 first edition of Autobiography of a Yogi. Public domain in the United States: copyright of the 1946 edition was not renewed. Wikimedia Commons.",
  creditHref: "https://commons.wikimedia.org/wiki/File:Swami_Sri_Yukteswar_Pose.jpg",
};

export const watchGroups: Array<{ teacher: string; videos: SrfVideo[] }> = [
  {
    teacher: "Paramahansa Yogananda",
    videos: [
      {
        id: "zwBZ0YvZSCY",
        title: "God Is as Real as You Are",
        teacher: "Paramahansa Yogananda",
      },
      {
        id: "aHPNZdAFLdA",
        title: "Paramahansa Yogananda on Kriya Yoga — The Greatest Proof of God",
        teacher: "Paramahansa Yogananda",
      },
      {
        id: "jHpqPPpfx5E",
        title: "The Real Meaning of Christmas: Tuning In to Christ Consciousness",
        teacher: "Paramahansa Yogananda",
      },
    ],
  },
  {
    teacher: "Guided meditations",
    videos: [
      { id: "9_TxV8hZddg", title: "A Beginner's Meditation", teacher: "Self-Realization Fellowship" },
      {
        id: "IGdWdIE5aDk",
        title: "Guided Meditation on Expansion of Consciousness",
        teacher: "Self-Realization Fellowship",
      },
      {
        id: "uCXtMNyYQMo",
        title: "Guided Meditation on Anchoring Yourself in Calmness",
        teacher: "Self-Realization Fellowship",
      },
      {
        id: "8uudA4w7e9M",
        title: "Guided Meditation on God as Light",
        teacher: "Self-Realization Fellowship",
      },
      {
        id: "LDl7nK2QUrg",
        title: "Guided Meditation on Creating an Inner Environment for Success",
        teacher: "Self-Realization Fellowship",
      },
      {
        id: "bGnmr3mxrAg",
        title: "Guided Meditation to Experience a Flow of Cosmic Peace",
        teacher: "Self-Realization Fellowship",
      },
    ],
  },
  {
    teacher: "Sri Daya Mata",
    videos: [
      {
        id: "kmDfAq0fEM8",
        title: "Opening Your Heart to God’s Presence",
        teacher: "Sri Daya Mata",
      },
      {
        id: "eL54GQXRGvI",
        title: "Karma Yoga: Balancing Activity and Meditation",
        teacher: "Sri Daya Mata",
      },
      {
        id: "QKD71YLHRuM",
        title: "Finding Divine Peace and Balance",
        teacher: "Sri Daya Mata",
      },
    ],
  },
  {
    teacher: "Sri Mrinalini Mata",
    videos: [
      {
        id: "5mJ0PLvGB18",
        title: "How to Know You Are Making Spiritual Progress",
        teacher: "Sri Mrinalini Mata",
      },
      {
        id: "OvK-M4l3sr0",
        title: "Practice Kriya Yoga Every Day",
        teacher: "Sri Mrinalini Mata",
      },
      {
        id: "fxt0VLnNeO8",
        title: "The Interior Life",
        teacher: "Sri Mrinalini Mata",
      },
    ],
  },
  {
    teacher: "Brother Chidananda",
    videos: [
      {
        id: "-Mxf7alEQjw",
        title: "Overcoming Fear With Divine Vibrations",
        teacher: "Brother Chidananda",
      },
    ],
  },
];

export const srfPages: SrfPage[] = [
  {
    id: "self-realization",
    href: "/self-realization.html",
    kicker: "Self-Realization",
    title: "Paramahansa Yogananda",
    lede: "A teacher of the kingdom within: meditation, joy, and a living friendship with God. He came west in 1920 and founded Self-Realization Fellowship so that seekers could practice, not only believe.",
    sections: [
      {
        id: "life",
        title: "A brief life",
        paragraphs: [
          "Paramahansa Yogananda was born Mukunda Lal Ghosh on January 5, 1893, in Gorakhpur, India. In 1910, at seventeen, he met his guru, Swami Sri Yukteswar. After graduating from Calcutta University in 1915, he took monastic vows and received the name Yogananda: bliss through divine union.",
          "He arrived in Boston in September 1920 and spoke at the International Congress of Religious Liberals. That same year he founded Self-Realization Fellowship. For more than thirty years he taught meditation and balanced spiritual living across America. He entered mahasamadhi, a master’s conscious leaving of the body, on March 7, 1952, in Los Angeles.",
          "These dates follow Self-Realization Fellowship’s own life of Yogananda.",
        ],
        image: yoganandaPortrait,
        links: [
          {
            href: "https://yogananda.org/a-beloved-world-teacher",
            label: "SRF: A Beloved World Teacher",
          },
        ],
      },
      {
        id: "meditation",
        title: "The inward path",
        paragraphs: [
          "Yogananda taught that the search ends where it begins: in the stillness of one’s own consciousness. Meditation, for him, was a science of turning the life force inward until the soul knows its oneness with God.",
        ],
        image: yoganandaMeditating,
      },
      {
        id: "christ",
        title: "Christ Consciousness",
        paragraphs: [
          "Yogananda distinguished Jesus, the man, from the Christ Consciousness that was born in him: the infinite intelligence of God present in every particle of creation. The “second coming,” in this reading, is not a spectacle in the sky. It is the awakening of that same consciousness in the devotee, through meditation.",
          "He paired Jesus and Krishna because he heard one teaching in both: the kingdom is within, and God-union is a lived experience. Krishna’s yoga in the Bhagavad Gita and Jesus’ call to enter the kingdom within are, for Yogananda, two voices of the same science of the soul.",
        ],
        quotes: [
          {
            text: "There is a distinguishing difference of meaning between Jesus and Christ. His given name was Jesus; his honorific title was “Christ.”",
            source: "Paramahansa Yogananda, The Second Coming of Christ",
          },
          {
            text: "In titling this work The Second Coming of Christ, I am not referring to a literal return of Jesus to earth.",
            source: "Paramahansa Yogananda, The Second Coming of Christ",
          },
          {
            text: "Contact with this Consciousness, experienced in the ever new joy of meditation, will be the real second coming of Christ—and it will take place right in the devotee’s own consciousness.",
            source: "Paramahansa Yogananda, The Second Coming of Christ",
          },
        ],
        links: [
          {
            href: "https://yogananda.org/the-hidden-truths-in-the-gospels",
            label: "SRF excerpts from The Second Coming of Christ",
          },
        ],
      },
      {
        id: "quotes",
        title: "Short words to live by",
        paragraphs: [
          "A few verified lines. The Autobiography lines are from the 1946 first edition, which is in the public domain in the United States. The other lines are short excerpts published by Self-Realization Fellowship, attributed to the named books.",
        ],
        quotes: [
          {
            text: "Little mother, thy son will be a yogi. As a spiritual engine, he will carry many souls to God’s kingdom.",
            source:
              "Lahiri Mahasaya, as recorded in Autobiography of a Yogi, 1946 first edition",
          },
          {
            text: "The Kriya Yoga which I am giving to the world through you in this nineteenth century is a revival of the same science which Krishna gave, millenniums ago, to Arjuna, and which was later known to Patanjali, and to Christ, St. John, St. Paul, and other disciples.",
            source:
              "Mahavatar Babaji, as recorded in Autobiography of a Yogi, 1946 first edition",
          },
          {
            text: "Do little things in an extraordinary way; be the best one in your line.",
            source: "Paramahansa Yogananda, Man’s Eternal Quest",
          },
          {
            text: "Though you be defeated a hundred times, be determined that you are nonetheless going to conquer.",
            source: "Paramahansa Yogananda, Man’s Eternal Quest",
          },
          {
            text: "By the definite science of meditation known for millenniums to the yogis and sages of India, and to Jesus, any seeker of God can enlarge the caliber of his consciousness to omniscience—to receive within himself the Universal Intelligence of God.",
            source: "Paramahansa Yogananda, The Second Coming of Christ",
          },
        ],
      },
      {
        id: "explore",
        title: "Continue in this section",
        paragraphs: [
          "The pages below follow the teaching from the Gospels, through the lineage, into practice, reading, and listening.",
        ],
        links: srfNav
          .filter((item) => item.id !== "self-realization")
          .map((item) => ({ href: item.href, label: item.label })),
      },
    ],
  },
  {
    id: "yoga-of-jesus",
    href: "/yoga-of-jesus.html",
    kicker: "Self-Realization",
    title: "The Yoga of Jesus",
    lede: "Yogananda read the Gospels as a manual of inward practice. The Yoga of Jesus gathers that reading from his longer commentary, The Second Coming of Christ.",
    sections: [
      {
        id: "book",
        title: "A concise Gospel commentary",
        paragraphs: [
          "Self-Realization Fellowship describes The Yoga of Jesus as a selection from The Second Coming of Christ. In that work Yogananda presents Jesus as one who knew the principles of yoga and taught a universal path of God-realization. The quotes on this page are short excerpts that SRF itself has published from The Second Coming of Christ.",
        ],
        links: [
          {
            href: "https://bookstore.yogananda-srf.org/product/the-yoga-of-jesus/",
            label: "SRF bookstore: The Yoga of Jesus",
          },
          {
            href: "https://yogananda.org/the-hidden-truths-in-the-gospels",
            label: "Official excerpts from The Second Coming of Christ",
          },
        ],
      },
      {
        id: "single-eye",
        title: "The single eye",
        paragraphs: [
          "Matthew 6:22 says, “The light of the body is the eye: if therefore thine eye be single, thy whole body shall be full of light.” Self-Realization Fellowship teaches that Yogananda identified this single eye with the spiritual eye, the point between the eyebrows, the center of intuition and of Christ Consciousness in the body.",
          "The invitation is practical and quiet: gather the scattered gaze, and let the inner eye become one. When attention is whole, the body, mind, and life fill with light.",
        ],
        links: [
          {
            href: "https://yogananda.org/blog/light-of-the-spiritual-eye",
            label: "SRF: Light of the Spiritual Eye",
          },
          {
            href: "https://yogananda.org/a-beginners-meditation",
            label: "SRF: A beginner’s meditation",
          },
        ],
      },
      {
        id: "kingdom",
        title: "The kingdom within",
        paragraphs: [
          "Yogananda heard Jesus’ “kingdom of God within you” as the same inward sovereignty Krishna teaches in the Bhagavad Gita: the soul restored to its rightful place. Meditation is how that kingdom is entered.",
        ],
        quotes: [
          {
            text: "There is a beautiful accord between the teachings of Jesus Christ to enter the “kingdom of God within you” and the teachings of Yoga set forth by Lord Krishna in the Bhagavad Gita to restore King Soul, the reflection of God in man, to its rightful rulership of the bodily kingdom, with full realization of the soul’s godly states of consciousness.",
            source: "Paramahansa Yogananda, The Second Coming of Christ",
          },
          {
            text: "Jesus wants temples to be established in human souls, first and foremost; then established outwardly in physical places of worship.",
            source: "Paramahansa Yogananda, The Second Coming of Christ",
          },
        ],
      },
      {
        id: "meditation-teaching",
        title: "Meditation and Jesus’ teaching",
        paragraphs: [
          "For Yogananda, the parables were not the whole of Jesus’ gift. To close disciples, he taught the mysteries of the kingdom, and those mysteries open through inner awakening in meditation. The receptive perceive by intuition what the merely curious hear and do not understand.",
        ],
        quotes: [
          {
            text: "The ultimate truths of heaven and the kingdom of God, the reality that lies behind sensory perception and beyond the cogitations of the rationalizing mind, can only be grasped by intuition—awakening the intuitive knowing, the pure comprehension, of the soul.",
            source: "Paramahansa Yogananda, The Second Coming of Christ",
          },
        ],
      },
      {
        id: "christ-and-jesus",
        title: "Christ Consciousness and Jesus the man",
        paragraphs: [
          "Yogananda’s reading keeps two truths together. Jesus lived, taught, loved, and suffered as a man. The Christ Consciousness that manifested in him is universal, and it can be received by any sincere seeker. Jesus belongs to all who seek God, not to one sect alone.",
        ],
        quotes: [
          {
            text: "In his little human body called Jesus was born the vast Christ Consciousness, the omniscient Intelligence of God omnipresent in every part and particle of creation.",
            source: "Paramahansa Yogananda, The Second Coming of Christ",
          },
          {
            text: "As the Christ Consciousness is universal, so does Jesus Christ belong to all.",
            source: "Paramahansa Yogananda, The Second Coming of Christ",
          },
        ],
      },
    ],
  },
  {
    id: "lineage",
    href: "/lineage.html",
    kicker: "Self-Realization",
    title: "The Lineage",
    lede: "Yogananda’s line of gurus: Mahavatar Babaji, Lahiri Mahasaya, and Swami Sri Yukteswar. Each prepared the way for Kriya Yoga to be offered in the modern world.",
    sections: [
      {
        id: "babaji",
        title: "Mahavatar Babaji",
        paragraphs: [
          "Self-Realization Fellowship notes that there are no historical records of Babaji’s birth and ordinary life. In Autobiography of a Yogi, Yogananda describes him as a deathless master of the Himalayas who revived Kriya Yoga for this age and asked Lahiri Mahasaya to teach it to sincere seekers.",
          "Shortly before Yogananda left for America in 1920, Babaji came to him in Calcutta. SRF records Babaji’s charge: “You are the one I have chosen to spread the message of Kriya Yoga in the West.”",
          "A portrait of Babaji appears on Wikimedia Commons, but the file page does not carry a clear United States public-domain license. That image is not reproduced here.",
        ],
        quotes: [
          {
            text: "Whenever anyone utters with reverence the name of Babaji, that devotee attracts an instant spiritual blessing.",
            source:
              "Lahiri Mahasaya, as recorded in Autobiography of a Yogi, 1946 first edition",
          },
        ],
        links: [
          {
            href: "https://yogananda.org/lineage-and-leadership",
            label: "SRF: Lineage and Leadership",
          },
          {
            href: "https://en.wikisource.org/wiki/Autobiography_of_a_Yogi/Chapter_33",
            label: "1946 Autobiography, chapter 33",
          },
        ],
      },
      {
        id: "lahiri",
        title: "Lahiri Mahasaya",
        paragraphs: [
          "Lahiri Mahasaya was born on September 30, 1828, in Ghurni, Bengal. At thirty-three, in the Himalayan foothills near Ranikhet, he met Babaji, received Kriya Yoga, and was asked to give it to all who humbly asked. He returned to Banaras and lived as a householder, an office worker, and a guru.",
          "Yogananda’s parents were his disciples. When Yogananda was an infant, Lahiri Mahasaya blessed him. He entered mahasamadhi in Banaras on September 26, 1895.",
        ],
        image: lahiriPortrait,
        quotes: [
          {
            text: "Just as the fragrance of flowers cannot be suppressed, so Lahiri Mahasaya, quietly living as an ideal householder, could not hide his innate glory.",
            source: "Autobiography of a Yogi, 1946 first edition",
          },
        ],
        links: [
          {
            href: "https://en.wikisource.org/wiki/Autobiography_of_a_Yogi/Chapter_35",
            label: "1946 Autobiography, chapter 35",
          },
        ],
      },
      {
        id: "yukteswar",
        title: "Swami Sri Yukteswar",
        paragraphs: [
          "Swami Sri Yukteswar was born on May 10, 1855, in Serampore, Bengal. A disciple of Lahiri Mahasaya, he was known for wisdom, discipline, and a longing to show the harmony of the scriptures of East and West. In 1894 he met Babaji, who asked him to write on that underlying unity. The book became The Holy Science.",
          "Yogananda came to him in 1910. Yukteswar told him that Babaji had promised to send a disciple to be trained for the West. Under that training Yogananda was prepared for his mission. Sri Yukteswar entered mahasamadhi on March 9, 1936.",
        ],
        image: yukteswarPortrait,
        quotes: [
          {
            text: "O my own, you have come to me! How many years I have waited for you!",
            source:
              "Sri Yukteswar, as recorded in Autobiography of a Yogi, 1946 first edition, chapter 10",
          },
          {
            text: "Kriya Yoga is an instrument through which human evolution can be quickened.",
            source:
              "Sri Yukteswar, as recorded in Autobiography of a Yogi, 1946 first edition, chapter 26",
          },
        ],
        links: [
          {
            href: "https://en.wikisource.org/wiki/Autobiography_of_a_Yogi/Chapter_10",
            label: "1946 Autobiography, chapter 10",
          },
        ],
      },
    ],
  },
  {
    id: "after-yogananda",
    href: "/after-yogananda.html",
    kicker: "Self-Realization",
    title: "After Yogananda",
    lede: "Yogananda asked that he be the last guru in the SRF line. Those who followed served as presidents and spiritual heads, carrying the teachings forward. Their photographs belong to Self-Realization Fellowship, so this page links to the official pages and uses official videos where they exist.",
    sections: [
      {
        id: "janakananda",
        title: "Rajarsi Janakananda",
        paragraphs: [
          "Rajarsi Janakananda, born James J. Lynn on May 5, 1892, in Archibald, Louisiana, met Yogananda in Kansas City in 1932. Yogananda lovingly called him “Saint Lynn.” In 1951 he received the monastic title Rajarsi Janakananda. He succeeded Yogananda as president in March 1952 and served until his passing on February 20, 1955.",
          "No official Self-Realization Fellowship YouTube talk by Rajarsi Janakananda was found for embedding. His life is told on the official SRF page.",
        ],
        links: [
          {
            href: "https://yogananda.org/rajarsi-janakananda",
            label: "SRF: Rajarsi Janakananda",
          },
        ],
      },
      {
        id: "gyanamata",
        title: "Sri Gyanamata",
        paragraphs: [
          "Sri Gyanamata was born Edith Anne Ruth D’Evelyn in 1869 in Canada. Her motto was “God Alone.” SRF’s note on the book God Alone says she met Yogananda in Seattle in 1925. The society’s longer life of Yogananda lists that Seattle meeting in 1924. Both are official SRF pages; the year is given here as those pages give it.",
          "In 1932, after her husband’s passing, she entered the SRF ashram in Los Angeles and received the name Gyanamata, Mother of Wisdom. SRF records that she passed in 1951, and that Yogananda said she had attained liberation. No official SRF talk video by Gyanamata herself was found for embedding.",
        ],
        quotes: [
          {
            text: "A great saint has gone away....But she has left spiritual footprints here forever.",
            source:
              "Paramahansa Yogananda, after the passing of Sri Gyanamata, quoted by Self-Realization Fellowship",
          },
          {
            text: "Everybody looked to her as an example. Whoever was sincere and came near her was changed.",
            source:
              "Paramahansa Yogananda, quoted by Self-Realization Fellowship in its note on God Alone",
          },
        ],
        links: [
          {
            href: "https://yogananda.org/blog/now-available-god-alone-the-life-and-letters-of-a-saint-as-an-ebook",
            label: "SRF: God Alone, the life of Sri Gyanamata",
          },
          {
            href: "https://yogananda.org/transmission-of-divine-consciousness",
            label: "SRF: The Transmission of Divine Consciousness",
          },
        ],
      },
      {
        id: "daya-mata",
        title: "Sri Daya Mata",
        paragraphs: [
          "Sri Daya Mata was born Faye Wright in Salt Lake City on January 31, 1914. She met Yogananda in 1931 and soon entered his ashram. She succeeded Rajarsi Janakananda as president in 1955 and served until her passing on November 30, 2010, more than fifty-five years of leadership.",
        ],
        quotes: [
          {
            text: "Now my work is finished; your work begins.",
            source:
              "Paramahansa Yogananda to Sri Daya Mata, as recorded by Self-Realization Fellowship",
          },
        ],
        videos: [
          {
            id: "kmDfAq0fEM8",
            title: "Opening Your Heart to God’s Presence",
            teacher: "Sri Daya Mata",
          },
        ],
        links: [
          { href: "https://yogananda.org/sri-daya-mata", label: "SRF: Sri Daya Mata" },
        ],
      },
      {
        id: "mrinalini",
        title: "Sri Mrinalini Mata",
        paragraphs: [
          "Sri Mrinalini Mata was born in 1931 in Wichita, Kansas. She met Yogananda in December 1945, at fourteen, and soon entered the Encinitas ashram. He trained her especially to edit his Lessons, writings, and talks. She served as vice president for forty-five years, then as president from January 7, 2011, until her passing on August 3, 2017.",
        ],
        quotes: [
          {
            text: "She was destined for this work.",
            source:
              "Paramahansa Yogananda, letter to Rajarsi Janakananda, 1950, as quoted by Self-Realization Fellowship",
          },
          {
            text: "God showed it to me when I first saw her spirit.",
            source:
              "Paramahansa Yogananda, letter to Rajarsi Janakananda, 1950, as quoted by Self-Realization Fellowship",
          },
        ],
        videos: [
          {
            id: "5mJ0PLvGB18",
            title: "How to Know You Are Making Spiritual Progress",
            teacher: "Sri Mrinalini Mata",
          },
        ],
        links: [
          {
            href: "https://yogananda.org/a-channel-of-the-gurus-love-and-wisdom",
            label: "SRF: Sri Mrinalini Mata",
          },
        ],
      },
      {
        id: "chidananda",
        title: "Brother Chidananda",
        paragraphs: [
          "On August 30, 2017, Brother Chidananda became the fifth president and spiritual head of Self-Realization Fellowship / Yogoda Satsanga Society of India. He has been a monk for more than forty years. He worked closely with Sri Mrinalini Mata on the editing and publishing of Yogananda’s writings, and Sri Daya Mata appointed him to the SRF and YSS boards in 2009.",
        ],
        quotes: [
          {
            text: "At first when you look into that space it may be only darkness, but behind that darkness is the light of the soul, the very presence of Spirit in the human form.",
            source:
              "Brother Chidananda, quoted by Self-Realization Fellowship in “Light of the Spiritual Eye”",
          },
        ],
        videos: [
          {
            id: "-Mxf7alEQjw",
            title: "Overcoming Fear With Divine Vibrations",
            teacher: "Brother Chidananda",
          },
        ],
        links: [
          {
            href: "https://yogananda.org/blog/news-srf-announces-new-president",
            label: "SRF: Brother Chidananda elected president",
          },
          {
            href: "https://yogananda.org/lineage-and-leadership",
            label: "SRF: Lineage and Leadership",
          },
        ],
      },
    ],
  },
  {
    id: "watch",
    href: "/watch.html",
    kicker: "Self-Realization",
    title: "Watch and Listen",
    lede: "Talks and guided meditations from the official Self-Realization Fellowship YouTube channel, @YoganandaSRF, grouped by teacher.",
    sections: watchGroups.map((group) => ({
      id: group.teacher.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: group.teacher,
      paragraphs: [
        group.teacher === "Guided meditations"
          ? "These guided sittings are published by Self-Realization Fellowship for beginners and for those already practicing."
          : `Official recordings associated with ${group.teacher}.`,
      ],
      videos: group.videos,
    })),
  },
  {
    id: "read-free",
    href: "/read-free.html",
    kicker: "Self-Realization",
    title: "Read Free",
    lede: "The 1946 first edition of Autobiography of a Yogi is in the public domain in the United States. Later SRF editions are revised and remain under copyright. The free texts linked here are the 1946 edition.",
    sections: [
      {
        id: "texts",
        title: "The full 1946 text",
        paragraphs: [
          "Project Gutenberg lists Autobiography of a Yogi as free in the United States. Wikisource states that the 1946 edition entered the public domain in the United States on January 1, 1975, because the copyright was not renewed.",
        ],
        links: [
          {
            href: "https://www.gutenberg.org/ebooks/7452",
            label: "Project Gutenberg: Autobiography of a Yogi",
          },
          {
            href: "https://www.gutenberg.org/files/7452/7452-h/7452-h.htm",
            label: "Project Gutenberg HTML edition",
          },
          {
            href: "https://en.wikisource.org/wiki/Autobiography_of_a_Yogi",
            label: "Wikisource: Autobiography of a Yogi (1946)",
          },
        ],
      },
      {
        id: "chapters",
        title: "Where to begin",
        paragraphs: [
          "The book is a life story, and it rewards a slow reading from the start. If you want the heart of the lineage first, these chapters are a good doorway. Titles follow the 1946 contents.",
        ],
        links: [
          {
            href: "https://en.wikisource.org/wiki/Autobiography_of_a_Yogi/Chapter_10",
            label: "Chapter 10: I Meet my Master, Sri Yukteswar",
          },
          {
            href: "https://en.wikisource.org/wiki/Autobiography_of_a_Yogi/Chapter_26",
            label: "Chapter 26: The Science of Kriya Yoga",
          },
          {
            href: "https://en.wikisource.org/wiki/Autobiography_of_a_Yogi/Chapter_33",
            label: "Chapter 33: Babaji, the Yogi-Christ of Modern India",
          },
          {
            href: "https://en.wikisource.org/wiki/Autobiography_of_a_Yogi/Chapter_35",
            label: "Chapter 35: The Christlike Life of Lahiri Mahasaya",
          },
          {
            href: "https://en.wikisource.org/wiki/Autobiography_of_a_Yogi/Chapter_43",
            label: "Chapter 43: The Resurrection of Sri Yukteswar",
          },
        ],
      },
      {
        id: "excerpts",
        title: "Short excerpts from the 1946 text",
        paragraphs: [
          "These lines are quoted from the public-domain 1946 edition. They are invitations into the chapters, not a substitute for them.",
        ],
        quotes: [
          {
            text: "O my own, you have come to me! How many years I have waited for you!",
            source: "Autobiography of a Yogi, 1946, chapter 10",
          },
          {
            text: "Kriya Yoga is a simple, psychophysiological method by which the human blood is decarbonized and recharged with oxygen.",
            source: "Autobiography of a Yogi, 1946, chapter 26",
          },
          {
            text: "The Mahavatar is in constant communion with Christ; together they send out vibrations of redemption, and have planned the spiritual technique of salvation for this age.",
            source: "Autobiography of a Yogi, 1946, chapter 33",
          },
          {
            text: "Yes, my child, I am the same. This is a flesh and blood body.",
            source:
              "Sri Yukteswar, as recorded in Autobiography of a Yogi, 1946, chapter 43",
          },
        ],
      },
    ],
  },
  {
    id: "mans-eternal-quest",
    href: "/mans-eternal-quest.html",
    kicker: "Self-Realization",
    title: "Man’s Eternal Quest",
    lede: "Collected Talks and Essays, Volume I. This book is published by Self-Realization Fellowship and remains under copyright. The full text is not reproduced here.",
    sections: [
      {
        id: "about",
        title: "What the book holds",
        paragraphs: [
          "The official SRF bookstore describes Man’s Eternal Quest as a book about God’s place in a person’s life, hopes, will, and work. Yogananda speaks of the oneness of the soul and its Creator, and of a practical path: knowing God as the basis of daily living.",
          "Topics named by the publisher include healing, the universality of yoga, God as light and joy, evenmindedness in a world of change, reincarnation, making religion scientific, and the dream nature of the world. The talks were gathered from Yogananda’s recorded lectures and published by SRF.",
        ],
        links: [
          {
            href: "https://bookstore.yogananda-srf.org/product/mans-eternal-quest/",
            label: "SRF bookstore: Man’s Eternal Quest",
          },
        ],
      },
      {
        id: "quotes",
        title: "A few short lines",
        paragraphs: [
          "These sentences are from “Increasing the Power of Initiative,” published by Self-Realization Fellowship as an excerpt from Man’s Eternal Quest. They are quoted briefly, with the book named.",
        ],
        quotes: [
          {
            text: "Do little things in an extraordinary way; be the best one in your line.",
            source: "Paramahansa Yogananda, Man’s Eternal Quest",
          },
          {
            text: "Never mind the past. Though your errors be as deep as the ocean, the soul itself cannot be swallowed up by them.",
            source: "Paramahansa Yogananda, Man’s Eternal Quest",
          },
          {
            text: "Defeat is not meant to last for an eternity. Defeat is a temporary test for you.",
            source: "Paramahansa Yogananda, Man’s Eternal Quest",
          },
          {
            text: "Though you be defeated a hundred times, be determined that you are nonetheless going to conquer.",
            source: "Paramahansa Yogananda, Man’s Eternal Quest",
          },
        ],
        links: [
          {
            href: "https://yogananda.org/blog/infinite-power-sustains-you",
            label: "SRF excerpt: The Infinite Power That Sustains You",
          },
        ],
      },
    ],
  },
  {
    id: "practice",
    href: "/practice.html",
    kicker: "Self-Realization",
    title: "Practice",
    lede: "Begin where you are. A few quiet minutes, a sincere wish to know God, and the willingness to return tomorrow. The full techniques are taught by Self-Realization Fellowship.",
    sections: [
      {
        id: "begin",
        title: "How to begin",
        paragraphs: [
          "Self-Realization Fellowship offers a free beginner’s meditation: a quiet place, an erect and relaxed spine, the gaze gently lifted toward the point between the eyebrows, a short breathing preparation, and a prayer. You can try that sitting today.",
          "The same society offers the Self-Realization Fellowship Lessons, a home-study course. The basic series is eighteen lessons, sent every two weeks for about nine months. The official Lessons page lists the current cost and timing.",
        ],
        videos: [
          {
            id: "9_TxV8hZddg",
            title: "A Beginner's Meditation",
            teacher: "Self-Realization Fellowship",
          },
        ],
        links: [
          {
            href: "https://yogananda.org/a-beginners-meditation",
            label: "SRF: A beginner’s meditation",
          },
          {
            href: "https://yogananda.org/lessons",
            label: "SRF Lessons: learn and enroll",
          },
        ],
      },
      {
        id: "energization",
        title: "Energization Exercises",
        paragraphs: [
          "SRF describes the Energization Exercises as a way to draw energy consciously into the body from the Cosmic Source. The practice is meant to recharge and relax the body and to prepare it for meditation. Step-by-step instruction belongs to the Lessons and to SRF’s own teaching materials. This page does not reproduce the exercises.",
        ],
      },
      {
        id: "hong-sau",
        title: "Hong-Sau, in brief",
        paragraphs: [
          "Hong-Sau is the concentration technique taught in the basic Lessons. SRF describes it as a way to withdraw thought and energy from outward distractions so that attention can be focused. With practice, that gathered attention can be turned toward the Divine within. The technique itself is given in the Lessons; only this high-level outline is offered here.",
        ],
      },
      {
        id: "kriya",
        title: "The Kriya Yoga path",
        paragraphs: [
          "Kriya Yoga is the heart of Yogananda’s path: a science of life-force control that leads toward God-realization. SRF teaches that students first practice Energization, Hong-Sau, and the Aum technique of meditation. After those have been learned and practiced through the basic Lessons, a student who wishes may apply for Kriya Yoga initiation.",
          "Autobiography of a Yogi itself says the full technique is not given in a book for the general public. It is received from a qualified teacher. The invitation is to begin with meditation, and to let the path unfold through sincere practice.",
        ],
        quotes: [
          {
            text: "Kriya Yoga is an instrument through which human evolution can be quickened.",
            source:
              "Sri Yukteswar, as recorded in Autobiography of a Yogi, 1946 first edition",
          },
        ],
        links: [
          {
            href: "https://yogananda.org/lessons",
            label: "SRF: Lessons and Kriya Yoga",
          },
          {
            href: "https://yogananda.org/lineage-and-leadership",
            label: "SRF: the line of gurus",
          },
        ],
      },
    ],
  },
];

export function srfPageById(id: string): SrfPage | undefined {
  return srfPages.find((item) => item.id === id);
}

export const srfVideoCount = new Set(
  srfPages.flatMap((page) =>
    page.sections.flatMap((section) => section.videos?.map((video) => video.id) ?? []),
  ),
).size;
