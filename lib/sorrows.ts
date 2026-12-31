// The Rosary (Chaplet) of the Seven Sorrows of Mary — as revived through
// Our Lady of Kibeho. Prayers follow the text used at Kibeho and in the
// Kibeho novena booklet. Scripture excerpts adapted from the New American
// Bible, Revised Edition (NABRE). Sacred art: public-domain works via
// Wikimedia Commons.
//
// Plain TypeScript only (no enums / runtime-only TS syntax) so that
// scripts/build-pdf.mjs can import this file directly with Node.

export type Sorrow = {
  number: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  slug: string;
  ordinal: string;
  title: string;
  shortTitle: string;
  scriptureRef: string;
  scriptureText: string;
  reflection: string;
  prayer: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imageCredit: string;
};

export const SORROWS: Sorrow[] = [
  {
    number: 1,
    slug: "prophecy-of-simeon",
    ordinal: "First",
    title: "The Prophecy of Simeon",
    shortTitle: "Prophecy of Simeon",
    scriptureRef: "Luke 2:22–35",
    scriptureText:
      "Simeon blessed them and said to Mary his mother, “Behold, this child is destined for the fall and rise of many in Israel, and to be a sign that will be contradicted (and you yourself a sword will pierce) so that the thoughts of many hearts may be revealed.”",
    reflection:
      "At Jesus’ presentation in the Temple, Simeon, guided by the Holy Spirit, recognized Him as the promised Messiah and praised God. He foretold Jesus’ saving mission and future opposition, and Mary’s sorrow. Mary accepted the prophecy, lovingly bearing joy and foreknowledge of her Son’s suffering, with steadfast faith and obedience.",
    prayer: [
      "Beloved Mother Mary, whose Heart suffered beyond bearing because of us, teach us to suffer with you and with love, and to accept all the suffering God deems it necessary to send our way. Let us suffer, and may our suffering be known to God only, like yours and that of Jesus. Do not let us show our suffering to the world, so it will matter more and be used to atone for the sins of the world.",
      "You, Mother, who suffered with the Savior of the world, we offer you our suffering, and the suffering of the world, because we are your children. Join those sorrows to your own and to those of the Lord Jesus Christ, then offer them to God the Father. You are a Mother greater than all.",
    ],
    image: "/sorrows/sorrow-1.jpg",
    imageWidth: 989,
    imageHeight: 1000,
    imageAlt:
      "Giotto’s fresco of the Presentation in the Temple: Mary hands the Child Jesus to the aged Simeon",
    imageCredit: "Giotto, Presentation at the Temple (c. 1305), Scrovegni Chapel, Padua",
  },
  {
    number: 2,
    slug: "flight-into-egypt",
    ordinal: "Second",
    title: "The Flight into Egypt",
    shortTitle: "Flight into Egypt",
    scriptureRef: "Matthew 2:13–15",
    scriptureText:
      "The angel of the Lord appeared to Joseph in a dream and said, “Rise, take the child and his mother, flee to Egypt, and stay there until I tell you. Herod is going to search for the child to destroy him.” Joseph rose and took the child and his mother by night and departed for Egypt.",
    reflection:
      "Warned by an angel, Mary and Joseph fled urgently to Egypt to save Jesus from Herod. Leaving everything behind, Mary trusted God’s guidance. She suffered seeing her Child cold and endangered, enduring fear, exhaustion, and loneliness, her heart constantly anguished yet focused entirely on protecting and comforting Jesus.",
    prayer: [
      "Beloved Mother, who has suffered so much, give to us your courageous heart. Please pray for us to have strength so that we can be brave like you and accept with love the suffering God sends our way. Help us to also accept all the suffering we inflict upon ourselves and the suffering inflicted upon us by others. Heavenly Mother, you, in union with Jesus, purify our suffering so that we may give glory to God and save our souls.",
    ],
    image: "/sorrows/sorrow-2.jpg",
    imageWidth: 983,
    imageHeight: 1000,
    imageAlt:
      "Giotto’s fresco of the Flight into Egypt: Mary holds the Child on a donkey led by Joseph, an angel going before them",
    imageCredit: "Giotto, Flight into Egypt (c. 1305), Scrovegni Chapel, Padua",
  },
  {
    number: 3,
    slug: "loss-of-jesus-in-the-temple",
    ordinal: "Third",
    title: "The Loss of Jesus in the Temple",
    shortTitle: "Loss in the Temple",
    scriptureRef: "Luke 2:41–52",
    scriptureText:
      "Not finding him, they returned to Jerusalem to look for him. After three days they found him in the temple, sitting in the midst of the teachers. … His mother said to him, “Son, why have you done this to us? Your father and I have been looking for you with great anxiety.”",
    reflection:
      "Mary loved Jesus above herself as her divine Son. When He was lost after Jerusalem, her sorrow was overwhelming, mirroring His future abandonment. She searched anxiously, blaming herself, though blameless. What pained her most was His silent decision to remain behind, despite His perfect obedience and faithfulness to God’s will.",
    prayer: [
      "Beloved Mother, teach us to accept all our sufferings because of our sins and to atone for the sins of the whole world.",
    ],
    image: "/sorrows/sorrow-3.jpg",
    imageWidth: 997,
    imageHeight: 1000,
    imageAlt:
      "Giotto’s fresco of the young Jesus among the teachers in the Temple, as Mary and Joseph arrive",
    imageCredit: "Giotto, Christ among the Doctors (c. 1305), Scrovegni Chapel, Padua",
  },
  {
    number: 4,
    slug: "mary-meets-jesus-on-the-way-to-calvary",
    ordinal: "Fourth",
    title: "Mary Meets Jesus on the Way to Calvary",
    shortTitle: "The Way to Calvary",
    scriptureRef: "Luke 23:27–31",
    scriptureText:
      "A large crowd of people followed Jesus, including many women who mourned and lamented him. Jesus turned to them and said, “Daughters of Jerusalem, do not weep for me; weep instead for yourselves and for your children.”",
    reflection:
      "Mary watched Jesus carry the cross, already knowing His death awaited. Seeing Him beaten, weakened, and falling under its weight, she was overwhelmed with anguish. When their eyes met, they shared one suffering heart. Unable to intervene, mother and Son entrusted their pain completely to God’s will.",
    prayer: [
      "Beloved Mother, so stricken with grief, help us to bear our own suffering with courage and love so that we may relieve your Sorrowful Heart and that of Jesus. In doing so, may we give glory to God Who gave you and Jesus to humanity.",
      "As you suffered, teach us to suffer silently and patiently. Grant unto us the grace of loving God in everything. O Mother of Sorrows, most afflicted of all mothers, have mercy on the sinners of the whole world.",
    ],
    image: "/sorrows/sorrow-4.jpg",
    imageWidth: 1000,
    imageHeight: 989,
    imageAlt:
      "Giotto’s fresco of the Road to Calvary: Jesus carries the cross while Mary follows, held back by a soldier",
    imageCredit: "Giotto, Road to Calvary (c. 1305), Scrovegni Chapel, Padua",
  },
  {
    number: 5,
    slug: "mary-stands-at-the-foot-of-the-cross",
    ordinal: "Fifth",
    title: "Mary Stands at the Foot of the Cross",
    shortTitle: "At the Foot of the Cross",
    scriptureRef: "John 19:25–27",
    scriptureText:
      "Standing by the cross of Jesus were his mother and his mother’s sister, Mary the wife of Clopas, and Mary of Magdala. When Jesus saw his mother and the disciple there whom he loved, he said to his mother, “Woman, behold, your son.” Then he said to the disciple, “Behold, your mother.” And from that hour the disciple took her into his home.",
    reflection:
      "Mary followed Jesus to Calvary, silently sharing His suffering as He was mocked, stripped, and crucified. She felt every blow and nail in her heart as soldiers tortured Him. Jesus endured hours on the Cross, His greatest agony being His mother’s sorrow, until He mercifully died.",
    prayer: [
      "Beloved Mother, Queen of the Martyrs, give us the courage you had in all your sufferings so that we may unite our sufferings with yours and give glory to God. Help us follow all His commandments and those of the Church so that Our Lord’s sacrifice will not be in vain, and all sinners in the world will be saved.",
    ],
    image: "/sorrows/sorrow-5.jpg",
    imageWidth: 1000,
    imageHeight: 913,
    imageAlt:
      "Giotto’s fresco of the Crucifixion, with Mary fainting into the arms of the holy women at the foot of the cross",
    imageCredit: "Giotto, Crucifixion (c. 1305), Scrovegni Chapel, Padua",
  },
  {
    number: 6,
    slug: "mary-receives-the-body-of-jesus",
    ordinal: "Sixth",
    title: "Mary Receives the Dead Body of Jesus in Her Arms",
    shortTitle: "The Body in Her Arms",
    scriptureRef: "John 19:38–40",
    scriptureText:
      "Joseph of Arimathea asked Pilate if he could remove the body of Jesus. And Pilate permitted it. So he came and took his body. Nicodemus also came, bringing a mixture of myrrh and aloes. They took the body of Jesus and bound it with burial cloths along with the spices.",
    reflection:
      "After Jesus was taken down from the Cross, Mary lovingly received and washed His wounded Body. Seeing His terrible injuries, she recalled His life from birth to death. Though overwhelmed by sorrow, she remained strong, praying that all humanity would accept God’s love and be saved through her Son’s sacrifice.",
    prayer: [
      "We thank you, Beloved Mother, for your courage as you stood beneath your dying Child to comfort Him on the Cross. As our Savior drew His last breath, you became a wonderful Mother to all of us; you became the Blessed Mother of the world.",
      "We know that you love us more than our own earthly parents do. We implore you to be our advocate before the Throne of Mercy and Grace so that we can truly become your children. We thank you for Jesus, our Savior and Redeemer, and we thank Jesus for giving you to us. Please pray for us, Mother.",
    ],
    image: "/sorrows/sorrow-6.jpg",
    imageWidth: 1000,
    imageHeight: 925,
    imageAlt:
      "Giotto’s fresco of the Lamentation: Mary cradles the dead Christ as angels weep in the sky above",
    imageCredit: "Giotto, Lamentation (c. 1305), Scrovegni Chapel, Padua",
  },
  {
    number: 7,
    slug: "jesus-is-placed-in-the-tomb",
    ordinal: "Seventh",
    title: "The Body of Jesus Is Placed in the Tomb",
    shortTitle: "Placed in the Tomb",
    scriptureRef: "John 19:41–42",
    scriptureText:
      "Now in the place where he had been crucified there was a garden, and in the garden a new tomb, in which no one had yet been buried. So they laid Jesus there because of the Jewish preparation day; for the tomb was close by.",
    reflection:
      "Mary’s life was inseparable from Jesus, and after His burial she felt an unbearable emptiness. Though comforted that His suffering had ended, her sorrow and loneliness were profound. With faith, she placed Him in the tomb, certain that despite her pain, her Son and Savior would soon rise again.",
    prayer: [
      "Most Beloved Mother, whose beauty surpasses that of all mothers, Mother of Mercy, Mother of Jesus, and Mother to us all, we are your children and we place all our trust in you. Teach us to see God in all things and all situations, even our sufferings. Help us to understand the importance of suffering, and also to know the purpose of our suffering as God had intended it.",
      "You yourself were conceived and born without sin, were preserved from sin, yet you suffered more than anybody else. You accepted suffering and pain with love and with unsurpassed courage. You stood by your Son from the time He was arrested until He died. You suffered along with Him, felt His every pain and torment. You accomplished the Will of God the Father; and according to His will, you have become our Mother.",
      "We beg you, dear Mother, to teach us to do as Jesus did. Teach us to accept our cross courageously. We trust you, most Merciful Mother, so teach us to sacrifice for all the sinners in the world. Help us to follow in your Son’s footsteps, and even to be willing to lay down our lives for others.",
    ],
    image: "/sorrows/sorrow-7.jpg",
    imageWidth: 673,
    imageHeight: 1000,
    imageAlt:
      "Caravaggio’s Entombment: the body of Christ is lowered toward the tomb as Mary and the holy women grieve",
    imageCredit: "Caravaggio, The Entombment of Christ (c. 1603), Vatican Pinacoteca",
  },
];

export function sorrowBySlug(slug: string): Sorrow | undefined {
  return SORROWS.find((s) => s.slug === slug);
}

// ── The prayers of the chaplet ────────────────────────────────────────

export const REFRAIN =
  "Most Merciful Mother, remind us always about the Sorrows of your Son, Jesus.";

export const SIGN_OF_THE_CROSS =
  "In the name of the Father, and of the Son, and of the Holy Spirit. Amen.";

export const INTRODUCTORY_PRAYER =
  "My God, I offer You this Rosary for Your glory, so I can honor Your Holy Mother, the Blessed Virgin, so I can share and meditate upon her suffering. I humbly beg You to give me true repentance for all my sins. Give me wisdom and humility, so that I may receive all the indulgences contained in this prayer.";

export const ACT_OF_CONTRITION =
  "O my God, I am heartily sorry for having offended You, and I detest all my sins because I dread the loss of Heaven and the pains of hell; but most of all because they offend You, my God, You Who are all good and deserving of all my love. I firmly resolve, with the help of Your grace, to confess my sins, to do penance, and to amend my life. Amen.";

export const CONCLUDING_PRAYER =
  "Queen of Martyrs, your heart suffered so much. I beg you, by the merits of the tears you shed in these terrible and sorrowful times, to obtain for me and all the sinners of the world the grace of complete sincerity and repentance. Amen.";

export const FINAL_INVOCATION =
  "Mary, who was conceived without sin and who suffered for us, pray for us.";

export const OUR_FATHER =
  "Our Father, who art in heaven, hallowed be thy name; thy kingdom come, thy will be done on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.";

export const HAIL_MARY =
  "Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.";

// A short, scannable order of prayer.
export const HOW_TO_PRAY: { step: string; detail: string }[] = [
  { step: "Begin", detail: "The Sign of the Cross, the Introductory Prayer, and the Act of Contrition." },
  { step: "Three Hail Marys", detail: "In honor of the tears of Our Lady, followed by the refrain." },
  { step: "Seven sorrows", detail: "For each: announce the sorrow, read the reflection, pray its prayer, then 1 Our Father and 7 Hail Marys, and the refrain." },
  { step: "Close", detail: "The Concluding Prayer, then three times: “Mary, who was conceived without sin and who suffered for us, pray for us.”" },
];

// ── The promises ──────────────────────────────────────────────────────

// The seven graces, traditionally attributed to Our Lady through the
// revelations of St. Bridget of Sweden (14th century), for those who honor
// her daily with seven Hail Marys while meditating on her tears and sorrows.
export const SEVEN_GRACES: string[] = [
  "I will grant peace to their families.",
  "They will be enlightened about the divine mysteries.",
  "I will console them in their pains, and I will accompany them in their work.",
  "I will give them as much as they ask for, as long as it does not oppose the adorable will of my divine Son or the sanctification of their souls.",
  "I will defend them in their spiritual battles with the infernal enemy, and I will protect them at every instant of their lives.",
  "I will visibly help them at the moment of their death, and they will see the face of their Mother.",
  "I have obtained this grace from my divine Son: that those who propagate this devotion to my tears and sorrows will be taken directly from this earthly life to eternal happiness, since all their sins will be forgiven, and my Son and I will be their eternal consolation and joy.",
];

// ── Our Lady of Kibeho ────────────────────────────────────────────────

export type Visionary = {
  name: string;
  first: string;
  summary: string;
};

export const VISIONARIES: Visionary[] = [
  {
    name: "Alphonsine Mumureke",
    first: "From 28 November 1981",
    summary:
      "A young student at Kibeho College, a girls’ secondary school run by religious sisters. She was serving in the dining hall when she heard a voice call her, and saw a woman of indescribable beauty, dressed in a seamless white gown with a white veil, her hands joined in prayer. Asked who she was, the woman answered, “Ndi Nyina wa Jambo,” which means “I am the Mother of the Word.” Our Lady asked that her companions have more faith, and that people pray with sincerity.",
  },
  {
    name: "Nathalie Mukamazimpaka",
    first: "From 12 January 1982",
    summary:
      "A fellow student whose messages carried a special call to suffering offered in love: prayer, penance, and mortification for the conversion of sinners. Nathalie remained in Kibeho after the apparitions, living quietly at the shrine and giving her life to prayer.",
  },
  {
    name: "Marie Claire Mukangango",
    first: "From 2 March 1982",
    summary:
      "At first she mocked the other visionaries and doubted them openly, until Our Lady appeared to her too. To Marie Claire was entrusted one particular mission: to make known again throughout the world the Rosary of the Seven Sorrows, an ancient devotion that had been largely forgotten. Her apparitions ended on 15 September 1982, the feast of Our Lady of Sorrows.",
  },
];

export const KIBEHO_TIMELINE: { date: string; event: string }[] = [
  { date: "28 Nov 1981", event: "Our Lady first appears to Alphonsine Mumureke in the dining hall of Kibeho College, naming herself Nyina wa Jambo, Mother of the Word." },
  { date: "12 Jan 1982", event: "Nathalie Mukamazimpaka begins to receive apparitions." },
  { date: "2 Mar 1982", event: "Marie Claire Mukangango, once a skeptic, is chosen to spread the Rosary of the Seven Sorrows." },
  { date: "15 Aug 1982", event: "On the Assumption, before a large crowd, the visionaries weep at terrifying visions: a river of blood, bodies abandoned without burial, a land in flames." },
  { date: "15 Sep 1982", event: "Marie Claire’s final apparition, on the feast of Our Lady of Sorrows." },
  { date: "28 Nov 1989", event: "Alphonsine’s last public apparition, eight years to the day after the first." },
  { date: "1994", event: "The Rwandan genocide. Many came to see the visions of 15 August 1982 as a warning of what was to come; Kibeho itself became a place of great suffering." },
  { date: "29 Jun 2001", event: "Bishop Augustin Misago of Gikongoro, in agreement with the Holy See, declares the apparitions to the three visionaries authentic." },
];

export const KIBEHO_MESSAGES: { title: string; text: string }[] = [
  {
    title: "Pray with the heart",
    text: "Our Lady asked again and again for prayer that is sincere: not words recited by habit, but hearts turned truly toward God. She asked especially for the Rosary, and for the Rosary of the Seven Sorrows.",
  },
  {
    title: "Repent and be converted",
    text: "She warned that the world was in a bad way, and called everyone to turn away from sin, to repent, and to change their lives while there is still time.",
  },
  {
    title: "Fasting and penance",
    text: "She asked for fasting and for small sacrifices offered in love, with suffering accepted and united to the sufferings of her Son for the salvation of souls.",
  },
  {
    title: "Humility and love",
    text: "She asked for humility, and that we love one another as her Son loved us, so that we may be, as the Kibeho prayer says, “beautiful flowers diffusing their pleasant fragrance everywhere and upon everyone.”",
  },
];

// A prayer to Our Lady of Kibeho — the general part of the Kibeho novena
// prayer, without any group- or pilgrimage-specific petitions.
export const KIBEHO_PRAYER: string[] = [
  "Blessed Virgin Mary, Mother of the Word, Mother of all those who believe in Him and who welcome Him into their lives: we believe that you are ever amongst us, like a mother in the midst of her children, even though we do not see you with our bodily eyes.",
  "We bless you, the Sure Way that leads us to Jesus the Savior, for all the favors which you endlessly pour out upon us, especially that, in your meekness, you were gracious enough to appear miraculously in Kibeho, just when our world needed it most.",
  "Grant us always the light and the strength necessary to accept, with all seriousness, your call to us to be converted, to repent, and to live according to your Son’s Gospel. Teach us how to pray with sincerity, and to love one another as He loved us, so that, just as you have requested, we may always be beautiful flowers diffusing their pleasant fragrance everywhere and upon everyone.",
  "Holy Mary, Our Lady of Sorrows, teach us to contemplate your Son and His messages of love to us. Teach us to contemplate you and your example. Help us to understand the value of the cross in our lives, so that whatever is still lacking to the sufferings of Christ we may fill up in our own bodies for His mystical Body, which is the Church.",
  "And when our pilgrimage on this earth comes to an end, may we live eternally with you in the kingdom of Heaven. Amen.",
];

export const KIBEHO_PRAYER_CLOSING =
  "Pray for us, O Holy Mother of Kibeho, that we may be made worthy of the promises of Christ. Amen.";

// ── Videos ────────────────────────────────────────────────────────────
// User-provided sources. Titles/authors fetched from YouTube metadata.

export type Video = {
  videoId: string;
  title: string;
  author: string;
  blurb: string;
  orientation?: "landscape" | "portrait";
};

export const PRAY_ALONG_VIDEOS: Video[] = [
  {
    videoId: "ZpDK8biNseE",
    title: "The Rosary of the Seven Sorrows of Our Blessed Mother Mary",
    author: "Carmen Soriano",
    blurb: "A gentle, prayerful recitation of the whole chaplet, easy to follow from the first prayer to the last.",
  },
  {
    videoId: "DUr5UzrV63I",
    title: "The Rosary of the Seven Sorrows of Mary (Including Meditations)",
    author: "Doug Barry",
    blurb: "Each sorrow is introduced with a short meditation before the Hail Marys. Good for praying slowly and with attention.",
  },
  {
    videoId: "LwnqifDJCXM",
    title: "The Chaplet of the Seven Sorrows of Mary",
    author: "Catholic Minute · Ken Yasinski",
    blurb: "Ken Yasinski leads a calm, steady chaplet in the same voice many know from the daily Rosary.",
  },
];

export const OTHER_VIDEOS: Video[] = [
  {
    videoId: "RkCfJw2eUg8",
    title: "Our Lady of Sorrows — Official Explanation",
    author: "Gabi After Hours",
    blurb: "Part 1. Who Our Lady of Sorrows is, and why the Church honors the seven swords that pierced her heart.",
  },
  {
    videoId: "WmRw8SOdldg",
    title: "Our Lady of Sorrows’ Heart of Evangelization",
    author: "Gabi After Hours",
    blurb: "Part 2. How the sorrowful heart of Mary becomes a heart that brings souls to her Son.",
  },
  {
    videoId: "0Ztk2Ij7Dd4",
    title: "Our Lady of Sorrows: Fr. Ripperger",
    author: "Gabi After Hours",
    blurb: "A short word from Fr. Chad Ripperger on the power of devotion to Our Lady’s sorrows.",
    orientation: "portrait",
  },
  {
    videoId: "1YVWw4wYMq0",
    title: "7 Sorrows — “The Irresistible Novena”",
    author: "Gabi After Hours",
    blurb: "Why so many call the Seven Sorrows the irresistible novena, in under a minute.",
    orientation: "portrait",
  },
];

export const PDF_PATH = "/seven-sorrows-rosary.pdf";
export const PDF_FILENAME = "Seven-Sorrows-Rosary.pdf";
