export type LifeQuote = {
  text: string;
  source: string;
  note?: string;
};

export type LifeSection = {
  id: string;
  title: string;
  framing: string;
  quotes: LifeQuote[];
};

export const lifePage = {
  title: "Life, Abundantly",
  kicker: "The fierce, full-life Jesus",
  intro:
    "For a long time Jesus looked like a soft comforter for people who were already broken. That picture is too small. The sayings below are about a life that is awake, trained, and fully used.",
  sections: [
    {
      id: "full-life",
      title: "Called to full life",
      framing:
        "The aim is not merely to be soothed. It is to live at full strength: whole, developed, and able to do the work in front of you.",
      quotes: [
        {
          text: "The thief only comes to steal, kill, and destroy. I came that they may have life, and may have it abundantly.",
          source: "John 10:10, World English Bible",
        },
        {
          text: "Therefore you shall be perfect, just as your Father in heaven is perfect.",
          source: "Matthew 5:48, World English Bible",
          note: "The Greek word behind “perfect” is teleios: complete, whole, fully developed. The call is to become finished in the sense of grown, not frozen into a spotless ideal.",
        },
        {
          text: "Most certainly I tell you, he who believes in me, the works that I do, he will do also; and he will do greater works than these, because I am going to my Father.",
          source: "John 14:12, World English Bible",
        },
      ],
    },
    {
      id: "fire",
      title: "Fire and edge",
      framing:
        "This is the part that cuts through comfort and habit. Waking up is not always gentle. A buried gift, left unused out of fear, is the thing that gets rebuked.",
      quotes: [
        {
          text: "The Passover of the Jews was at hand, and Jesus went up to Jerusalem. He found in the temple those who sold oxen, sheep, and doves, and the changers of money sitting. He made a whip of cords, and threw all out of the temple, both the sheep and the oxen; and he poured out the changers’ money, and overthrew their tables. To those who sold the doves, he said, “Take these things out of here! Don’t make my Father’s house a marketplace!”",
          source: "John 2:13–16, World English Bible",
        },
        {
          text: "Don’t think that I came to send peace on the earth. I didn’t come to send peace, but a sword.",
          source: "Matthew 10:34, World English Bible",
          note: "Read here as a waking edge: the teaching cuts through settled comfort and habit.",
        },
        {
          text: "“For it is like a man, going into another country, who called his own servants, and entrusted his goods to them. To one he gave five talents, to another two, to another one; to each according to his own ability. Then he went on his journey. Immediately he who received the five talents went and traded with them, and made another five talents. In the same way, he also who got the two gained another two. But he who received the one talent went away and dug in the earth, and hid his lord’s money. “Now after a long time the lord of those servants came, and reconciled accounts with them. He who received the five talents came and brought another five talents, saying, ‘Lord, you delivered to me five talents. Behold, I have gained another five talents besides them.’ “His lord said to him, ‘Well done, good and faithful servant. You have been faithful over a few things, I will set you over many things. Enter into the joy of your lord.’ “He also who got the two talents came and said, ‘Lord, you delivered to me two talents. Behold, I have gained another two talents besides them.’ “His lord said to him, ‘Well done, good and faithful servant. You have been faithful over a few things, I will set you over many things. Enter into the joy of your lord.’ “He also who had received the one talent came and said, ‘Lord, I knew you that you are a hard man, reaping where you did not sow, and gathering where you did not scatter. I was afraid, and went away and hid your talent in the earth. Behold, you have what is yours.’ “But his lord answered him, ‘You wicked and slothful servant. You knew that I reap where I didn’t sow, and gather where I didn’t scatter. You ought therefore to have deposited my money with the bankers, and at my coming I should have received back my own with interest. Take away therefore the talent from him, and give it to him who has the ten talents. For to everyone who has will be given, and he will have abundance, but from him who doesn’t have, even that which he has will be taken away. Throw out the unprofitable servant into the outer darkness, where there will be weeping and gnashing of teeth.’",
          source: "Matthew 25:14–30, World English Bible",
          note: "The servant who buried the gift out of fear is the one rebuked. The ones who used what they were given are the ones praised.",
        },
      ],
    },
    {
      id: "resilience",
      title: "Resilience and mental attitude",
      framing:
        "Ask. Keep looking. Knock. Do not hand tomorrow your whole nervous system. The stance is steady, not frantic.",
      quotes: [
        {
          text: "Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you.",
          source: "Matthew 7:7, World English Bible",
        },
        {
          text: "He said to them, “Because of your unbelief. For most certainly I tell you, if you have faith as a grain of mustard seed, you will tell this mountain, ‘Move from here to there,’ and it will move; and nothing will be impossible for you.”",
          source: "Matthew 17:20, World English Bible",
        },
        {
          text: "Therefore don’t be anxious for tomorrow, for tomorrow will be anxious for itself. Each day’s own evil is sufficient.",
          source: "Matthew 6:34, World English Bible",
        },
        {
          text: "I have told you these things, that in me you may have peace. In the world you have oppression; but cheer up! I have overcome the world.",
          source: "John 16:33, World English Bible",
        },
      ],
    },
    {
      id: "mystics",
      title: "The mystics go further",
      framing:
        "The later readers do not soften this. They push the same demand inward: keep seeking until the search disturbs you, train the will, and face the fear instead of bargaining with it.",
      quotes: [
        {
          text: "Let him who seeks continue seeking until he finds. When he finds, he will become troubled. When he becomes troubled, he will be astonished, and he will rule over the All.",
          source: "Gospel of Thomas, Saying 2, translated by Thomas O. Lambdin",
        },
        {
          text: "By will power anything can be materialized in this world. In all cases, it is the Cosmic Vibration (Prakriti, Holy Ghost) that informs all matter. This vibration can be consciously wielded by the will power of Christlike beings who unite themselves with the Directing Intelligence of God’s will in the Holy Vibration.",
          source: "Paramahansa Yogananda, The Second Coming of Christ",
        },
        {
          text: "If we must be afraid let us be afraid of what is really alarming, and not what we imagine as alarming.",
          source:
            "Leo Tolstoy, The Kingdom of God Is Within You, translated by Constance Garnett",
        },
        {
          text: "It is this violent effort to rise above external conditions to the recognition and realization of truth by which the kingdom of heaven is taken, and it is this effort of violence which must and can be made in our times.",
          source:
            "Leo Tolstoy, The Kingdom of God Is Within You, translated by Constance Garnett",
        },
      ],
    },
  ] satisfies LifeSection[],
};
