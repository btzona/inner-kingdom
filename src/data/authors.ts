export type Passage = {
  text: string;
  source: string;
};

export type Author = {
  id: string;
  name: string;
  intro: string;
  passages: Passage[];
};

export const authors: Author[] = [
  {
    id: "tolstoy",
    name: "Leo Tolstoy",
    intro:
      "Tolstoy reads Jesus as a teaching of inward life: the kingdom is already present, and true life begins when a person recognizes that presence in himself.",
    passages: [
      {
        text: "I felt that what I had been standing on had collapsed and that I had nothing left under my feet. What I had lived on no longer existed, and there was nothing left.",
        source: "A Confession, translated by Aylmer Maude",
      },
      {
        text: "I live, really live, only when I feel Him and seek Him. “What more do you seek?” exclaimed a voice within me. “This is He. He is that without which one cannot live. To know God and to live is one and the same thing. God is life.”",
        source: "A Confession, translated by Aylmer Maude",
      },
      {
        text: "In place of all the rules of the old religions, this doctrine sets up only a type of inward perfection, truth, and love in the person of Christ, and—as a result of this inward perfection being attained by men—also the outward perfection foretold by the Prophets—the kingdom of God, when all men will cease to learn to make war, when all shall be taught of God and united in love, and the lion will lie down with the lamb.",
        source:
          "The Kingdom of God Is Within You, translated by Constance Garnett",
      },
      {
        text: "The true life, according to preceding religions, consists in carrying out rules, the law; according to Christ's teaching it consists in an ever closer approximation to the divine perfection held up before every man, and recognized within himself by every man, in an ever closer and closer approach to the perfect fusion of his will in the will of God, that fusion toward which man strives, and the attainment of which would be the destruction of the life we know.",
        source:
          "The Kingdom of God Is Within You, translated by Constance Garnett",
      },
      {
        text: "The Kingdom of God is not in any definite time or place. It is like lightning-here, there and everywhere. And it has neither time nor place, for the Kingdom of God that I preach is within you.",
        source: "The Gospel in Brief, translated by Aylmer Maude",
      },
      {
        text: "The spirit is the living thing within you which lives in freedom and reason; it is that of which you know neither the beginning nor the end and which every man feels within him.",
        source: "The Gospel in Brief, translated by Aylmer Maude",
      },
    ],
  },
  {
    id: "eckhart",
    name: "Meister Eckhart",
    intro:
      "Eckhart speaks of a spark in the soul that is one with God, and of letting go until seeing and being seen become the same act.",
    passages: [
      {
        text: "My eye can see colour because it is free to be coloured. When I see blue or white, my eye which is seeing the colour is taking the colour that it sees. The eye wherein I see God is the same eye wherein God sees me; my eye and God's eye are one eye, one vision, one knowing, one love.",
        source:
          "Sermon 96, “Riddance,” translated by C. de B. Evans (1924)",
      },
      {
        text: "There is something in the soul so nearly kin to God that it is one and not united. It is one; it has naught in common with naught and is naught to aught. Anything created is naught. It is remote and alien from creature.",
        source:
          "Sermon 96, “Riddance,” translated by C. de B. Evans (1924)",
      },
      {
        text: "Man's last and highest leave-taking is leaving God for God. St Paul left God for God: he left everything he could give or take of God, every concept of God. In leaving these he left God for God since God remained to him in his essential self; not as a concept of himself, nor yet as an acquired thing, but God in his essential actuality.",
        source:
          "Sermon 96, “Riddance,” translated by C. de B. Evans (1924)",
      },
      {
        text: "No man heareth my word or my teaching till he be free from self. To hear God's Word demands absolute selfsurrender. Hearer and heard are one in the eternal Word.",
        source:
          "Sermon 96, “Riddance,” translated by C. de B. Evans (1924)",
      },
      {
        text: "There is a power in the soul which splits off what is base and is absorbed into God. To wit, the spark of the soul. My soul becomes more one with God than food does with my soul.",
        source:
          "Sermon 32, “The Soul Spark,” translated by C. de B. Evans (1924)",
      },
      {
        text: "God is born in us as soon as all our soul-powers, which hitherto have been tied and bound, are absolutely free (and passive) and when the mind is stilled and sense troubles us no longer. Then the Father begets in us his Son.",
        source:
          "Sermon 59, “The Just Lives in Eternity,” translated by C. de B. Evans (1924)",
      },
    ],
  },
  {
    id: "merton",
    name: "Thomas Merton",
    intro:
      "Merton distinguishes the constructed false self from the true self hidden in God, and treats contemplation as waking to what is already real.",
    passages: [
      {
        text: "Hence contemplation is a sudden gift of awareness, an awakening to the Real within all that is real. A vivid awareness of infinite Being at the roots of our own limited being.",
        source: "New Seeds of Contemplation",
      },
      {
        text: "Every one of us is shadowed by an illusory person: a false self.",
        source: "New Seeds of Contemplation, “Things in Their Identity”",
      },
      {
        text: "My false and private self is the one who wants to exist outside the reach of God's will and God's love—outside of reality and outside of life. And such a self cannot help but be an illusion.",
        source: "New Seeds of Contemplation, “Things in Their Identity”",
      },
      {
        text: "Therefore there is only one problem on which all my existence, my peace and my happiness depend: to discover myself in discovering God. If I find Him I will find myself and if I find my true self I will find Him.",
        source: "New Seeds of Contemplation, “Things in Their Identity”",
      },
      {
        text: "The only true joy on earth is to escape from the prison of our own false self, and enter by love into union with the Life Who dwells and sings within the essence of every creature and in the core of our own souls.",
        source: "New Seeds of Contemplation",
      },
      {
        text: "In Louisville, at the corner of Fourth and Walnut, in the center of the shopping district, I was suddenly overwhelmed with the realization that I loved all those people, that they were mine and I theirs, that we could not be alien to one another even though we were total strangers. It was like waking from a dream of separateness, of spurious self-isolation in a special world, the world of renunciation and supposed holiness. The whole illusion of a separate holy existence is a dream.",
        source: "Conjectures of a Guilty Bystander",
      },
    ],
  },
  {
    id: "yogananda",
    name: "Paramahansa Yogananda",
    intro:
      "Yogananda presents Jesus as one who realized Christ Consciousness, and the second coming as that same awakening in each person.",
    passages: [
      {
        text: "In titling this work The Second Coming of Christ, I am not referring to a literal return of Jesus to earth. He came two thousand years ago and, after imparting a universal path to God's kingdom, was crucified and resurrected; his reappearance to the masses now is not necessary for the fulfillment of his teachings. What is necessary is for the cosmic wisdom and divine perception of Jesus to speak again through each one's own experience and understanding of the infinite Christ Consciousness that was incarnate in Jesus. That will be his true Second Coming.",
        source: "The Second Coming of Christ, Introduction",
      },
      {
        text: "There is a distinguishing difference of meaning between Jesus and Christ. His given name was Jesus; his honorific title was “Christ.” In his little human body called Jesus was born the vast Christ Consciousness, the omniscient Intelligence of God omnipresent in every part and particle of creation. This Consciousness is the “only begotten Son of God,” so designated because it is the sole perfect reflection in creation of the Transcendental Absolute, Spirit or God the Father.",
        source: "The Second Coming of Christ, Introduction",
      },
      {
        text: "Realization is to attune one's consciousness with Christ; then the right comprehension will come.",
        source: "The Second Coming of Christ, Introduction",
      },
      {
        text: "Christ-wisdom has to be grasped by communion, not by rationalization. The only reliable standard of scriptural interpretation is the testimony of actual perception—to go into that state of consciousness in which the prophets perceived the truths they expounded and thereby witness the meaning they intended.",
        source: "The Second Coming of Christ, Introduction",
      },
      {
        text: "God the Son is the Christ Consciousness (Brahma or Kutastha Chaitanya) existing within vibratory creation; this Christ Consciousness is the “only begotten” or sole reflection of the Uncreated Infinite.",
        source: "Autobiography of a Yogi",
      },
      {
        text: "Jesus meant, never that he was the sole Son of God, but that no man can attain the unqualified Absolute, the transcendent Father beyond creation, until he has first manifested the “Son” or activating Christ Consciousness within creation. Jesus, who had achieved entire oneness with that Christ Consciousness, identified himself with it inasmuch as his own ego had long since been dissolved.",
        source:
          "Autobiography of a Yogi, Sri Yukteswar as recorded by Paramahansa Yogananda",
      },
    ],
  },
  {
    id: "thomas",
    name: "The Gospel of Thomas",
    intro:
      "The Gospel of Thomas is a collection of sayings attributed to the living Jesus, centered on self-knowledge and a kingdom already present.",
    passages: [
      {
        text: "Whoever finds the interpretation of these sayings will not experience death.",
        source: "Gospel of Thomas, Saying 1, translated by Thomas O. Lambdin",
      },
      {
        text: "If those who lead you say to you, “See, the kingdom is in the sky,” then the birds of the sky will precede you. If they say to you, “It is in the sea,” then the fish will precede you. Rather, the kingdom is inside of you, and it is outside of you. When you come to know yourselves, then you will become known, and you will realize that it is you who are the sons of the living father. But if you will not know yourselves, you dwell in poverty and it is you who are that poverty.",
        source: "Gospel of Thomas, Saying 3, translated by Thomas O. Lambdin",
      },
      {
        text: "Jesus saw infants being suckled. He said to his disciples, “These infants being suckled are like those who enter the kingdom.” They said to him, “Shall we then, as children, enter the kingdom?” Jesus said to them, “When you make the two one, and when you make the inside like the outside and the outside like the inside, and the above like the below, and when you make the male and the female one and the same, so that the male not be male nor the female female; and when you fashion eyes in the place of an eye, and a hand in place of a hand, and a foot in place of a foot, and a likeness in place of a likeness; then will you enter the kingdom.”",
        source: "Gospel of Thomas, Saying 22, translated by Thomas O. Lambdin",
      },
      {
        text: "That which you have will save you if you bring it forth from yourselves. That which you do not have within you will kill you if you do not have it within you.",
        source: "Gospel of Thomas, Saying 70, translated by Thomas O. Lambdin",
      },
      {
        text: "It is I who am the light which is above them all. It is I who am the all. From me did the all come forth, and unto me did the all extend. Split a piece of wood, and I am there. Lift up the stone, and you will find me there.",
        source: "Gospel of Thomas, Saying 77, translated by Thomas O. Lambdin",
      },
      {
        text: "His disciples said to him, “When will the kingdom come?” “It will not come by waiting for it. It will not be a matter of saying ‘here it is’ or ‘there it is.’ Rather, the kingdom of the father is spread out upon the earth, and men do not see it.”",
        source: "Gospel of Thomas, Saying 113, translated by Thomas O. Lambdin",
      },
    ],
  },
  {
    id: "philip",
    name: "The Gospel of Philip",
    intro:
      "The Gospel of Philip treats truth as something the world can receive only through images, and awakening as seeing oneself in the light.",
    passages: [
      {
        text: "Truth did not come into the world naked, but it came in types and images. The world will not receive truth in any other way. There is a rebirth and an image of rebirth. It is certainly necessary to be born again through the image. Which one? Resurrection. The image must rise again through the image. The bridal chamber and the image must enter through the image into the truth: this is the restoration.",
        source:
          "Gospel of Philip, translated by Wesley W. Isenberg, Nag Hammadi Codex II",
      },
      {
        text: "It is not possible for anyone to see anything of the things that actually exist unless he becomes like them. This is not the way with man in the world: he sees the sun without being a sun; and he sees the heaven and the earth and all other things, but he is not these things. This is quite in keeping with the truth. But you saw something of that place, and you became those things. You saw the Spirit, you became spirit. You saw Christ, you became Christ. You saw the Father, you shall become Father. So in this place you see everything and do not see yourself, but in that place you do see yourself - and what you see you shall become.",
        source:
          "Gospel of Philip, translated by Wesley W. Isenberg, Nag Hammadi Codex II",
      },
      {
        text: "Those who say they will die first and then rise are in error. If they do not first receive the resurrection while they live, when they die they will receive nothing.",
        source:
          "Gospel of Philip, translated by Wesley W. Isenberg, Nag Hammadi Codex II",
      },
      {
        text: "Ignorance is the mother of all evil. Ignorance will result in death, because those who come from ignorance neither were nor are nor shall be. [...] will be perfect when all the truth is revealed. For truth is like ignorance: while it is hidden, it rests in itself, but when it is revealed and is recognized, it is praised, inasmuch as it is stronger than ignorance and error. It gives freedom. The Word said, “If you know the truth, the truth will make you free” (Jn 8:32). Ignorance is a slave. Knowledge is freedom. If we know the truth, we shall find the fruits of the truth within us. If we are joined to it, it will bring our fulfillment.",
        source:
          "Gospel of Philip, translated by Wesley W. Isenberg, Nag Hammadi Codex II",
      },
      {
        text: "The powers do not see those who are clothed in the perfect light, and consequently are not able to detain them. One will clothe himself in this light sacramentally in the union.",
        source:
          "Gospel of Philip, translated by Wesley W. Isenberg, Nag Hammadi Codex II",
      },
      {
        text: "Names given to the worldly are very deceptive, for they divert our thoughts from what is correct to what is incorrect. Thus one who hears the word “God” does not perceive what is correct, but perceives what is incorrect. So also with “the Father” and “the Son” and “the Holy Spirit” and “life” and “light” and “resurrection” and “the Church (Ekklesia)” and all the rest - people do not perceive what is correct but they perceive what is incorrect, unless they have come to know what is correct.",
        source:
          "Gospel of Philip, translated by Wesley W. Isenberg, Nag Hammadi Codex II",
      },
    ],
  },
];
