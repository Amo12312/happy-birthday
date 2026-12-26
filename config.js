// ============================================================
//  SINGLE-FRAME TAP-ONLY BIRTHDAY WISHES (LIGHT PURPLE + 14 PHOTOS)
//  Drop your 14 photos into d:\ritik\assets\ (e.g. 1.jpg ... 14.jpg)
// ============================================================

const BIRTHDAY_CONFIG = {
  girlfriendName: "My Love",        // e.g. "Ananya"
  boyfriendName: "Your Boyfriend",  // e.g. "Ritik"

  music: {
    title: "Khat",
    artist: "Tap to play ♥",
    audioUrl: "assets/khat.mp3",
  },

  hero: {
    eyebrow: "Happy Birthday, Beautiful",
    title: "To The Girl Who Has My Whole Heart",
    message:
      "Every single day with you feels like a gift, but today is all about celebrating you. Thank you for being my favorite person, my safe place, and the best part of my life. I love you more than words can say.",
  },

  // 14 Photos + Wishes (tap Next/Prev or any dot to view)
  memories: [
    { tag: "Photo 01 / 14", title: "Your Smile", wish: "Seeing you happy is still my favorite thing in the entire world.", photo: "assets/1.jpeg", caption: "My favorite view" },
    { tag: "Photo 02 / 14", title: "Us Together", wish: "Every moment turns into my favorite memory when I'm with you.", photo: "assets/2.jpeg", caption: "Better together" },
    { tag: "Photo 03 / 14", title: "Your Laugh", wish: "I hope today gives you a million reasons to laugh like this.", photo: "assets/3.jpeg", caption: "My favorite sound" },
    { tag: "Photo 04 / 14", title: "Our Dates", wish: "From dressed-up dinners to late-night snacks, I love every second.", photo: "assets/4.jpeg", caption: "Date night" },
    { tag: "Photo 05 / 14", title: "My Safe Place", wish: "Thank you for making life feel warm, calm, and full of love.", photo: "assets/WhatsApp Image 2026-12-26 at 9.06.47 PM.jpeg", caption: "Home is you" },
    { tag: "Photo 06 / 14", title: "Little Adventures", wish: "Can't wait for a hundred more spontaneous trips with you.", photo: "assets/5.jpeg", caption: "Always an adventure" },
    { tag: "Photo 07 / 14", title: "Golden Moments", wish: "You glow differently when you're happy—never stop shining.", photo: "assets/WhatsApp Image 2026-12-26 at 9.06.47 PM (2).jpeg", caption: "Pure magic" },
    { tag: "Photo 08 / 14", title: "Late-Night Talks", wish: "I could talk to you for hours and still not want to hang up.", photo: "assets/8.jpeg", caption: "My best friend" },
    { tag: "Photo 09 / 14", title: "Silly Times", wish: "No one else gets my weird humor the way you do.", photo: "assets/late.mp4", caption: "Never enough time" },
    { tag: "Photo 10 / 14", title: "Your Kindness", wish: "You have the sweetest heart of anyone I've ever met.", photo: "assets/kind.jpeg", caption: "So proud of you" },
    { tag: "Photo 11 / 14", title: "Through Everything", wish: "Thank you for standing by me and loving me so patiently.", photo: "assets/WhatsApp Image 2026-12-26 at 9.06.47 PM (6).jpeg", caption: "Always us" },
    { tag: "Photo 12 / 14", title: "Your Beauty", wish: "Still get butterflies every time I look at you.", photo: "assets/beauty.jpeg", caption: "Gorgeous as ever" },
    { tag: "Photo 13 / 14", title: "Our Future", wish: "So excited for every dream and milestone waiting for us.", photo: "assets/future.jpeg", caption: "The best is ahead" },
    { tag: "Photo 14 / 14", title: "Happy Birthday, Beta", wish: "Today is all yours—let me spoil you endlessly.", photo: "assets/baby.jpeg", caption: "I love you ♥" },
  ],

  envelopes: [
    {
      title: "Why I'm Lucky",
      seal: "♥",
      letter:
        "Happy Birthday, baby. Out of everyone in the world, I still can't believe I get to call you mine. You make my life brighter, softer, and happier just by being in it.",
    },
    {
      title: "My Birthday Wish For You",
      seal: "★",
      letter:
        "I wish you a year where you never doubt how loved, gorgeous, and capable you are. Whatever you dream of this year, I'll be right behind you making sure you shine.",
    },
    {
      title: "A Little Promise",
      seal: "✿",
      letter:
        "I promise to keep making you laugh, to keep holding your hand, to listen to every story you tell me, and to spoil you way more than just on your birthday.",
    },
    {
      title: "Tonight & Always",
      seal: "☾",
      letter:
        "Eat the cake, make the biggest wish, and let me take care of everything else today. Happy Birthday, my love—I'm so crazy about you.",
    },
  ],

  wishes: [
    { label: "01", text: "May you always wake up feeling loved, safe, and cherished." },
    { label: "02", text: "May your laugh echo through every room we walk into." },
    { label: "03", text: "May every stress melt away whenever I hug you." },
    { label: "04", text: "May all your biggest dreams come true this year." },
    { label: "05", text: "May we go on a hundred more late-night drives together." },
    { label: "06", text: "May you always see yourself the way I see you—perfect." },
    { label: "07", text: "May our inside jokes never get old." },
    { label: "08", text: "May this be your happiest birthday yet—with me by your side." },
  ],

  vouchers: [
    {
      id: "dinner",
      icon: "🍽️",
      title: "Romantic Dinner Date",
      subtitle: "Dress up, my treat, your favorite spot",
    },
    {
      id: "drive",
      icon: "🚗",
      title: "Late-Night Drive & Ice Cream",
      subtitle: "Your playlist, windows down, my hand in yours",
    },
    {
      id: "cuddles",
      icon: "🎬",
      title: "Movie Night + Back Rubs",
      subtitle: "Your movie pick, unlimited cuddles & snacks",
    },
    {
      id: "yes-day",
      icon: "🎁",
      title: "One 'Yes' Day",
      subtitle: "Whatever you want to do today, the answer is yes",
    },
  ],
};
