export const passages = [
  {
    id: 1,
    reference: "Psalm 46:10",
    text: "Be still, and know that I am God. I will be exalted among the nations, I will be exalted in the earth!",
    theme: "Stillness",
    season: "Ordinary",
  },
  {
    id: 2,
    reference: "Matthew 11:28–30",
    text: "Come to me, all who labor and are heavy laden, and I will give you rest. Take my yoke upon you, and learn from me, for I am gentle and lowly in heart, and you will find rest for your souls. For my yoke is easy, and my burden is light.",
    theme: "Rest",
    season: "Ordinary",
  },
  {
    id: 3,
    reference: "John 15:4–5",
    text: "Abide in me, and I in you. As the branch cannot bear fruit by itself, unless it abides in the vine, neither can you, unless you abide in me. I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing.",
    theme: "Abiding",
    season: "Ordinary",
  },
  {
    id: 4,
    reference: "Isaiah 40:31",
    text: "But they who wait for the Lord shall renew their strength; they shall mount up with wings like eagles; they shall run and not be weary; they shall walk and not faint.",
    theme: "Renewal",
    season: "Ordinary",
  },
  {
    id: 5,
    reference: "Romans 8:38–39",
    text: "For I am sure that neither death nor life, nor angels nor rulers, nor things present nor things to come, nor powers, nor height nor depth, nor anything else in all creation, will be able to separate us from the love of God in Christ Jesus our Lord.",
    theme: "God's Love",
    season: "Ordinary",
  },
  {
    id: 6,
    reference: "Philippians 4:6–7",
    text: "Do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus.",
    theme: "Peace",
    season: "Ordinary",
  },
  {
    id: 7,
    reference: "Psalm 23:1–3",
    text: "The Lord is my shepherd; I shall not want. He makes me lie down in green pastures. He leads me beside still waters. He restores my soul. He leads me in paths of righteousness for his name's sake.",
    theme: "Guidance",
    season: "Ordinary",
  },
  {
    id: 8,
    reference: "Jeremiah 29:11–13",
    text: "For I know the plans I have for you, declares the Lord, plans for welfare and not for evil, to give you a future and a hope. Then you will call upon me and come and pray to me, and I will hear you. You will seek me and find me, when you seek me with all your heart.",
    theme: "Hope",
    season: "Ordinary",
  },
  {
    id: 9,
    reference: "1 John 4:16",
    text: "So we have come to know and to believe the love that God has for us. God is love, and whoever abides in love abides in God, and God abides in him.",
    theme: "Love",
    season: "Ordinary",
  },
  {
    id: 10,
    reference: "Luke 10:41–42",
    text: "But the Lord answered her, 'Martha, Martha, you are anxious and troubled about many things, but one thing is necessary. Mary has chosen the good portion, which will not be taken away from her.'",
    theme: "Contemplation",
    season: "Ordinary",
  },
  {
    id: 11,
    reference: "Psalm 139:1–4",
    text: "O Lord, you have searched me and known me! You know when I sit down and when I rise up; you discern my thoughts from afar. You search out my path and my lying down and are acquainted with all my ways. Even before a word is on my tongue, behold, O Lord, you know it altogether.",
    theme: "Known by God",
    season: "Ordinary",
  },
  {
    id: 12,
    reference: "Matthew 5:3–6",
    text: "Blessed are the poor in spirit, for theirs is the kingdom of heaven. Blessed are those who mourn, for they shall be comforted. Blessed are the meek, for they shall inherit the earth. Blessed are those who hunger and thirst for righteousness, for they shall be satisfied.",
    theme: "Beatitudes",
    season: "Ordinary",
  },
  {
    id: 13,
    reference: "Isaiah 55:1–3",
    text: "Come, everyone who thirsts, come to the waters; and he who has no money, come, buy and eat! Come, buy wine and milk without money and without price. Why do you spend your money for that which is not bread, and your labor for that which does not satisfy? Listen diligently to me, and eat what is good, and delight yourselves in rich food. Incline your ear, and come to me; hear, that your soul may live.",
    theme: "Invitation",
    season: "Ordinary",
  },
  {
    id: 14,
    reference: "Revelation 3:20",
    text: "Behold, I stand at the door and knock. If anyone hears my voice and opens the door, I will come in to him and eat with him, and he with me.",
    theme: "Invitation",
    season: "Ordinary",
  },
  {
    id: 15,
    reference: "Lamentations 3:22–24",
    text: "The steadfast love of the Lord never ceases; his mercies never come to an end; they are new every morning; great is your faithfulness. 'The Lord is my portion,' says my soul, 'therefore I will hope in him.'",
    theme: "Faithfulness",
    season: "Ordinary",
  },
];

export function getDailyPassage() {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000
  );
  return passages[dayOfYear % passages.length];
}
