/**
 * animals.js – Central data file for FlashCards
 *
 * To add a new animal:
 *  1. Add an object to this array following the same shape.
 *  2. Place its cartoon image in /public/images/<name>.png
 *  3. Place its sound file in /public/sounds/<name>.mp3
 *  4. Set a YouTube embed URL for the video module.
 *  5. Add phonetic (IPA), phoneticEs (Spanish phonetic), syllables, and cambridgeUrl.
 *  No other file needs to be modified.
 */

export const animals = [
  {
    id: "lion",
    name: "Lion",
    nameEs: "León",
    emoji: "🦁",
    image: "/images/lion.png",
    soundFile: "/sounds/lion.mp3",
    // National Geographic Kids – lions in the wild
    videoUrl: "https://www.youtube.com/embed/h0CC8PwxsXw?autoplay=1&rel=0&start=102",
    color: "#FF6B35",        // warm orange – card accent color
    // Pronunciation module data
    phonetic: "/ˈlaɪ.ən/",      // syllable breakdown
    cambridgeUrl: "https://dictionary.cambridge.org/dictionary/english/lion",
  },
  {
    id: "giraffe",
    name: "Giraffe",
    nameEs: "Jirafa",
    emoji: "🦒",
    image: "/images/giraffe.png",
    soundFile: "/sounds/giraffe.mp3",
    // BBC Earth Kids – giraffe documentary clip
    videoUrl: "https://www.youtube.com/embed/ZKL87WUPAks?autoplay=1&rel=0&start=0",
    color: "#FFD166",        // sunny yellow
    // Pronunciation module data
    phonetic: "/dʒɪˈræf/",
    cambridgeUrl: "https://dictionary.cambridge.org/dictionary/english/giraffe",
  },
  {
    id: "crocodile",
    name: "Crocodile",
    nameEs: "Cocodrilo",
    emoji: "🐊",
    image: "/images/crocodile.png",
    soundFile: "/sounds/crocodile.mp3",
    // Nat Geo Kids – crocodile clip
    videoUrl: "https://www.youtube.com/embed/Px3J8FzIB7w?autoplay=1&rel=0",
    color: "#06D6A0",        // mint green
    // Pronunciation module data
    phonetic: "/ˈkrɒk.ə.daɪl/",
    cambridgeUrl: "https://dictionary.cambridge.org/dictionary/english/crocodile",
  },
  {
    id: "monkey",
    name: "Monkey",
    nameEs: "Mono",
    emoji: "🐒",
    image: "/images/monkey.png",
    soundFile: "/sounds/monkey.mp3",
    // BBC Earth – monkey rainforest short clip
    videoUrl: "https://www.youtube.com/embed/YfUMeMw1kY4?autoplay=1&rel=0&start=40",
    color: "#A855F7",        // playful purple
    // Pronunciation module data
    phonetic: "/ˈmʌŋ.ki/",
    cambridgeUrl: "https://dictionary.cambridge.org/dictionary/english/monkey",
  },
  {
    id: "zebra",
    name: "Zebra",
    nameEs: "Cebra",
    emoji: "🦓",
    image: "/images/zebra.png",
    soundFile: "/sounds/zebra.mp3",
    // Nat Geo Wild – zebra herd clip
    videoUrl: "https://www.youtube.com/embed/FEvLVDlqKZc?autoplay=1&rel=0",
    color: "#FF8FAB",        // soft pink/coral
    // Pronunciation module data
    phonetic: "/ˈziː.brə/",
    cambridgeUrl: "https://dictionary.cambridge.org/dictionary/english/zebra",
  },
];
