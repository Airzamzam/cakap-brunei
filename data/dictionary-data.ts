/**
 * Brunei Bahasa Dictionary Data
 * Collection of common Brunei Malay words and phrases
 */

interface DictionaryEntry {
  word: string;
  definition_en: string[];
  definition_ms: string[];
  examples: { en: string; ms: string; brunei: string }[];
  tags: string[];
  variants: string[];
}

export const dictionaryEntries: DictionaryEntry[] = [
  {
    word: "inda",
    definition_en: ["no", "not"],
    definition_ms: ["tidak", "bukan"],
    examples: [
      {
        en: "I don't want to go to the mall today.",
        ms: "Saya tidak mahu pergi ke pusat membeli-belah hari ini.",
        brunei: "Aku inda mau ke mall hari ani."
      },
      {
        en: "He's not coming to the wedding.",
        ms: "Dia tidak datang ke majlis perkahwinan.",
        brunei: "Ia inda datang ke kawin."
      },
      {
        en: "This is not my phone.",
        ms: "Ini bukan telefon saya.",
        brunei: "Ani inda phone ku."
      }
    ],
    tags: ["negative", "common", "adverb"],
    variants: ["nda"]
  },
  {
    word: "nada",
    definition_en: ["nil", "not available", "nowhere to be found", "none", "nothing"],
    definition_ms: ["tiada", "tidak ada", "kosong"],
    examples: [
      {
        en: "There's no rice left in the kitchen.",
        ms: "Tiada nasi lagi di dapur.",
        brunei: "Nada nasi lagi di dapur."
      },
      {
        en: "I have no money right now.",
        ms: "Saya tiada wang sekarang.",
        brunei: "Nada duit ku ani."
      },
      {
        en: "There's nobody at home.",
        ms: "Tiada orang di rumah.",
        brunei: "Nada urang di rumah."
      }
    ],
    tags: ["negative", "common", "adjective"],
    variants: ["tiada"]
  },
  {
    word: "awu",
    definition_en: ["yes", "yeah", "affirmative"],
    definition_ms: ["ya", "iya"],
    examples: [
      {
        en: "Yes, I'm coming.",
        ms: "Ya, saya datang.",
        brunei: "Awu, aku datang."
      },
      {
        en: "Yes, that's correct.",
        ms: "Ya, itu betul.",
        brunei: "Awu, atu banar."
      },
      {
        en: "Yeah, let's eat there.",
        ms: "Ya, mari kita makan di sana.",
        brunei: "Awu, makan sana tah."
      }
    ],
    tags: ["affirmative", "common", "interjection"],
    variants: ["au"]
  },
  {
    word: "lakas tah",
    definition_en: ["let's go", "come on, let's go", "hurry up, let's go"],
    definition_ms: ["jom pergi", "mari pergi", "cepat pergi"],
    examples: [
      {
        en: "Let's go to the restaurant before it closes.",
        ms: "Jom pergi ke restoran sebelum tutup.",
        brunei: "Lakas tah ke kadai makan sebelum tutup."
      },
      {
        en: "Come on, let's go! We're already late.",
        ms: "Cepat, mari pergi! Kita sudah lambat.",
        brunei: "Lakas tah! Kitani lambat sudah."
      },
      {
        en: "Let's go home now, it's getting dark.",
        ms: "Mari pergi rumah sekarang, sudah gelap.",
        brunei: "Lakas tah balik, gelap sudah."
      }
    ],
    tags: ["imperative", "common", "phrase"],
    variants: ["lakas"]
  },
  {
    word: "mari tah",
    definition_en: ["come let's go", "let's go together", "come on"],
    definition_ms: ["marilah", "jom", "ayuh"],
    examples: [
      {
        en: "Come, let's go eat at the food court.",
        ms: "Mari, jom makan di medan selera.",
        brunei: "Mari tah makan di food court."
      },
      {
        en: "Come on, let's go visit grandma.",
        ms: "Ayuh, mari kita lawat nenek.",
        brunei: "Mari tah melawat nenek."
      },
      {
        en: "Let's go together to the night market.",
        ms: "Jom pergi sama-sama ke pasar malam.",
        brunei: "Mari tah sama-sama ke tamu."
      }
    ],
    tags: ["imperative", "invitation", "common", "phrase"],
    variants: ["mari"]
  },
  {
    word: "malas ku ingau",
    definition_en: ["no way", "can't be bothered", "I don't care", "I'm not interested"],
    definition_ms: ["malas saya peduli", "tidak mahu ambil tahu", "tak kisah"],
    examples: [
      {
        en: "Can't be bothered with his drama anymore.",
        ms: "Malas saya peduli dengan dramanya lagi.",
        brunei: "Malas ku ingau drama ia lagi."
      },
      {
        en: "I don't care what they say about me.",
        ms: "Saya tidak kisah apa yang mereka kata tentang saya.",
        brunei: "Malas ku ingau apa bisdia cakap pasal aku."
      },
      {
        en: "No way, I'm not getting involved in that.",
        ms: "Tidak mahu, saya tidak mahu terlibat dalam itu.",
        brunei: "Malas ku ingau, inda ku mau masuk campur atu."
      }
    ],
    tags: ["informal", "dismissive", "phrase", "common"],
    variants: ["malas ingau"]
  },
  {
    word: "malas ku eh",
    definition_en: ["I don't want to", "I'm too lazy for this", "can't be bothered"],
    definition_ms: ["malas saya", "saya tidak mahu", "saya malas"],
    examples: [
      {
        en: "I'm too lazy to cook today.",
        ms: "Saya malas masak hari ini.",
        brunei: "Malas ku eh masak hari ani."
      },
      {
        en: "I don't want to go out, it's raining.",
        ms: "Saya tidak mahu keluar, hujan.",
        brunei: "Malas ku eh keluar, hujan."
      },
      {
        en: "Can't be bothered to clean the room right now.",
        ms: "Malas saya kemas bilik sekarang.",
        brunei: "Malas ku eh kemas bilik ani."
      }
    ],
    tags: ["informal", "personal", "phrase", "common"],
    variants: ["malas ku"]
  },
  {
    word: "bah",
    definition_en: [
      "okay",
      "alright",
      "go for it",
      "yeah (emphatic)",
      "fine then",
      "versatile expression used at the end of words or standalone"
    ],
    definition_ms: ["baik", "okay", "baiklah", "haa"],
    examples: [
      {
        en: "Okay, I'll help you.",
        ms: "Baiklah, saya akan tolong awak.",
        brunei: "Bah, aku tolong kau."
      },
      {
        en: "Yes! That's great!",
        ms: "Ya! Itu bagus!",
        brunei: "Awu bah! Bisai tu!"
      },
      {
        en: "Fine, let's go then.",
        ms: "Baiklah, mari pergi.",
        brunei: "Bah lakas tah."
      },
      {
        en: "Alright, see you tomorrow.",
        ms: "Okay, jumpa esok.",
        brunei: "Bah, jumpa esok bah."
      }
    ],
    tags: ["interjection", "versatile", "common", "informal"],
    variants: []
  },
  {
    word: "ani",
    definition_en: ["this one", "this", "now", "today"],
    definition_ms: ["ini", "sekarang", "hari ini"],
    examples: [
      {
        en: "This phone is mine.",
        ms: "Telefon ini milik saya.",
        brunei: "Phone ani aku punya."
      },
      {
        en: "What is this?",
        ms: "Apa ini?",
        brunei: "Apa ani?"
      },
      {
        en: "I'll do it now.",
        ms: "Saya akan buat sekarang.",
        brunei: "Ku buat ani."
      },
      {
        en: "Today's weather is really hot.",
        ms: "Cuaca hari ini sangat panas.",
        brunei: "Cuaca hari ani panas berabis."
      }
    ],
    tags: ["demonstrative", "common", "pronoun"],
    variants: ["ini"]
  },
  {
    word: "atu",
    definition_en: ["that one", "that", "over there"],
    definition_ms: ["itu", "yang itu", "di sana"],
    examples: [
      {
        en: "That's my car over there.",
        ms: "Itu kereta saya di sana.",
        brunei: "Atu kerita ku sana."
      },
      {
        en: "Give me that book.",
        ms: "Beri saya buku itu.",
        brunei: "Bagi ku buku atu."
      },
      {
        en: "What is that?",
        ms: "Apa itu?",
        brunei: "Apa atu?"
      },
      {
        en: "That restaurant is expensive.",
        ms: "Restoran itu mahal.",
        brunei: "Kadai makan atu mahal."
      }
    ],
    tags: ["demonstrative", "common", "pronoun"],
    variants: ["itu"]
  },
  {
    word: "anu",
    definition_en: [
      "thing",
      "that thing",
      "whatchamacallit",
      "to do/fix/hit (action verb placeholder)",
      "simplified or informal expression"
    ],
    definition_ms: ["benda", "perkara", "buat", "pukul", "baiki"],
    examples: [
      {
        en: "Where's the thing I put here earlier?",
        ms: "Mana benda yang saya letak sini tadi?",
        brunei: "Mana anu yang ku taruh sini tadi?"
      },
      {
        en: "Just do it!",
        ms: "Buat sajalah!",
        brunei: "Anu tia!"
      },
      {
        en: "Go ahead and fix it.",
        ms: "Pergi baiki sahaja.",
        brunei: "Bah anu tia."
      },
      {
        en: "Pass me that thing over there.",
        ms: "Berikan saya benda itu.",
        brunei: "Bagi ku anu atu."
      }
    ],
    tags: ["versatile", "informal", "noun", "verb", "slang"],
    variants: []
  },
  {
    word: "barang",
    definition_en: ["things", "stuff", "items", "goods", "belongings"],
    definition_ms: ["barang", "benda-benda", "barangan"],
    examples: [
      {
        en: "Don't forget to bring your things.",
        ms: "Jangan lupa bawa barang awak.",
        brunei: "Jangan lupa bawa barang kau."
      },
      {
        en: "I have a lot of stuff to carry.",
        ms: "Saya ada banyak barang untuk dibawa.",
        brunei: "Banyak barang ku kan dibawa."
      },
      {
        en: "Where did you buy these items?",
        ms: "Di mana awak beli barang-barang ini?",
        brunei: "Dimana kau bali barang ani?"
      }
    ],
    tags: ["noun", "common"],
    variants: []
  },
  {
    word: "terajang",
    definition_en: ["to kick", "kick"],
    definition_ms: ["tendang", "menendang"],
    examples: [
      {
        en: "He kicked the ball into the goal.",
        ms: "Dia menendang bola masuk gol.",
        brunei: "Ia terajang bola masuk gol."
      },
      {
        en: "Don't kick the door!",
        ms: "Jangan tendang pintu!",
        brunei: "Jangan terajang pintu!"
      },
      {
        en: "The child kicked his toy in anger.",
        ms: "Budak itu menendang mainannya dengan marah.",
        brunei: "Budak atu terajang mainan nya marah."
      }
    ],
    tags: ["verb", "action"],
    variants: ["tajang"]
  },
  {
    word: "alum",
    definition_en: ["not yet", "haven't", "not done yet"],
    definition_ms: ["belum", "tidak lagi"],
    examples: [
      {
        en: "I haven't eaten yet.",
        ms: "Saya belum makan.",
        brunei: "Alum ku makan."
      },
      {
        en: "Have you finished? Not yet.",
        ms: "Sudah siap? Belum.",
        brunei: "Sudah siap? Alum."
      },
      {
        en: "She hasn't arrived home yet.",
        ms: "Dia belum sampai rumah lagi.",
        brunei: "Ia alum sampai rumah lagi."
      }
    ],
    tags: ["negative", "temporal", "common", "adverb"],
    variants: ["blum", "belum"]
  },
  {
    word: "tia",
    definition_en: [
      "just (go ahead)",
      "connecting word used for emphasis or encouragement",
      "already (done)"
    ],
    definition_ms: ["sahaja", "saja", "lah"],
    examples: [
      {
        en: "Go ahead and take it.",
        ms: "Ambil sahaja.",
        brunei: "Ambil tia."
      },
      {
        en: "Just do it.",
        ms: "Buat sahaja.",
        brunei: "Bah anu tia."
      },
      {
        en: "Just eat, don't be shy.",
        ms: "Makan sahaja, jangan malu.",
        brunei: "Makan tia, jangan malu."
      },
      {
        en: "Just go ahead and sleep.",
        ms: "Tidur sahaja.",
        brunei: "Tidur tia."
      }
    ],
    tags: ["particle", "common", "connector", "emphasis"],
    variants: []
  },
  {
    word: "bisai",
    definition_en: ["nice", "good", "pretty", "beautiful", "great"],
    definition_ms: ["bagus", "cantik", "baik", "elok"],
    examples: [
      {
        en: "That dress is really pretty.",
        ms: "Baju itu sangat cantik.",
        brunei: "Baju atu bisai berabis."
      },
      {
        en: "Your house is nice!",
        ms: "Rumah awak cantik!",
        brunei: "Rumah kau bisai!"
      },
      {
        en: "This food tastes good.",
        ms: "Makanan ini sedap.",
        brunei: "Makanan ani bisai."
      },
      {
        en: "Great job on your exam!",
        ms: "Bagus ujian awak!",
        brunei: "Bisai exam kau!"
      }
    ],
    tags: ["adjective", "common", "positive"],
    variants: ["bisoi"]
  },
  {
    word: "bisdia",
    definition_en: ["them", "they", "those people", "them people"],
    definition_ms: ["mereka", "mereka itu", "orang-orang itu"],
    examples: [
      {
        en: "They are going to the beach.",
        ms: "Mereka pergi ke pantai.",
        brunei: "Bisdia ke pantai."
      },
      {
        en: "Where are those people going?",
        ms: "Ke mana mereka pergi?",
        brunei: "Kemana bisdia pergi?"
      },
      {
        en: "Them people are always causing trouble.",
        ms: "Mereka itu sentiasa buat masalah.",
        brunei: "Bisdia selalu buat masalah."
      }
    ],
    tags: ["pronoun", "common", "third-person"],
    variants: ["bisia", "durang"]
  },
  {
    word: "kitani",
    definition_en: ["us", "we (inclusive)", "all of us"],
    definition_ms: ["kita", "kami", "kita semua"],
    examples: [
      {
        en: "We are going to eat together.",
        ms: "Kita akan makan bersama.",
        brunei: "Kitani kan makan sama-sama."
      },
      {
        en: "Let's go to the mall, all of us.",
        ms: "Mari kita pergi ke pusat membeli-belah.",
        brunei: "Lakas tah kitani ke mall."
      },
      {
        en: "We're already late.",
        ms: "Kita sudah lambat.",
        brunei: "Kitani lambat sudah."
      }
    ],
    tags: ["pronoun", "common", "first-person-plural", "inclusive"],
    variants: ["kitini"]
  },
  {
    word: "bekelakar",
    definition_en: ["to lie", "lying", "telling a lie", "fibbing"],
    definition_ms: ["berbohong", "menipu", "bercakap bohong"],
    examples: [
      {
        en: "Don't lie to me!",
        ms: "Jangan berbohong dengan saya!",
        brunei: "Jangan bekelakar sama aku!"
      },
      {
        en: "He's lying about where he went.",
        ms: "Dia berbohong tentang ke mana dia pergi.",
        brunei: "Ia bekelakar kemana ia pergi."
      },
      {
        en: "Stop lying, I know the truth.",
        ms: "Berhenti berbohong, saya tahu yang sebenar.",
        brunei: "Tapuk bekelakar, ku tahu yang banar."
      }
    ],
    tags: ["verb", "deceptive", "informal"],
    variants: ["kelakar"]
  },
  {
    word: "bedusta",
    definition_en: ["to lie", "lying", "to deceive", "to tell falsehoods"],
    definition_ms: ["berdusta", "berbohong", "menipu"],
    examples: [
      {
        en: "Why are you lying to your parents?",
        ms: "Mengapa awak berbohong kepada ibu bapa awak?",
        brunei: "Kenapa kau bedusta sama mama papa kau?"
      },
      {
        en: "He lied about his whereabouts.",
        ms: "Dia berdusta tentang kedudukannya.",
        brunei: "Ia bedusta pasal dimana ia berada."
      },
      {
        en: "I'm not lying, this is the truth.",
        ms: "Saya tidak berdusta, ini adalah kebenaran.",
        brunei: "Inda ku bedusta, ani yang banar."
      }
    ],
    tags: ["verb", "deceptive", "formal"],
    variants: ["dusta"]
  },
  {
    word: "baibun",
    definition_en: ["to joke", "joking", "kidding around", "making jokes"],
    definition_ms: ["bergurau", "berjenaka", "bersenda gurau"],
    examples: [
      {
        en: "I'm just joking, don't be upset.",
        ms: "Saya hanya bergurau, jangan marah.",
        brunei: "Aku baibun saja, jangan marah."
      },
      {
        en: "Are you joking or serious?",
        ms: "Awak bergurau atau serius?",
        brunei: "Kau baibun atau serius?"
      },
      {
        en: "He likes to joke around with his friends.",
        ms: "Dia suka bergurau dengan kawan-kawannya.",
        brunei: "Ia suka baibun sama kawan-kawannya."
      }
    ],
    tags: ["verb", "playful", "informal"],
    variants: ["ibun"]
  }
];

export default dictionaryEntries;
