import { PIANO_COURSE, PIANO_LEVELS } from "./piano-course.js?v=2.1.0";

const words = (hi, en) => ({ hi, en });

function note(midi, finger, beats = 1, hand = "right") {
  return { notes: [midi], fingers: [finger], hand, beats };
}

function chord(notes, fingers, beats = 2, hand = "right") {
  return { notes, fingers, hand, beats };
}

const FIRST_LESSONS = [
  {
    id: "first-key",
    title: words("Pehli key bajao", "Play your first key"),
    explain: words(
      "Do kaali keys ka joda dekho. Unke bilkul baayen safed key C hai. Daayein haath ka angootha us par rakho. Angoothe ko finger number ek bolte hain.",
      "Find the pair of black keys. The white key just to their left is C. Rest your right thumb there. On the piano, the thumb is finger one."
    ),
    tip: words(
      "Jaise doorbell daba kar chhodte ho, waise hi key ko dabao aur ungli utha lo. Phir wahi awaaz ek baar aur nikalo.",
      "Press and release the key like a doorbell. Lift your thumb before you press the same key again."
    ),
    steps: [note(60, 1), note(60, 1), note(60, 1, 2)],
    bpm: 60
  },
  {
    id: "first-three-notes",
    title: words("C, D aur E", "Meet C, D and E"),
    explain: words(
      "C ke daayein agli do safed keys D aur E hain. Angootha C par, uske bagal wali ungli D par, aur beech wali ungli E par rakho.",
      "D and E are the next two white keys to the right of C. Put your thumb on C, index finger on D and middle finger on E."
    ),
    tip: words(
      "Ungliyon ko teen seedhiyon par khada samjho. Ek key bajao, usse chhodo, phir agli ungli se agli key bajao.",
      "Picture three fingers on three steps. Play one key, release it, then play the next key with the finger above it."
    ),
    steps: [note(60, 1), note(62, 2), note(64, 3), note(62, 2), note(60, 1, 4)],
    bpm: 62
  },
  {
    id: "black-key-landmarks",
    title: words("Do kaali, teen kaali", "Find your way by the black keys"),
    explain: words(
      "Do kaali keys ka joda C dhoondhne mein madad karta hai. Teen kaali keys ka jhund dekho. Unke bilkul baayen safed key F hai. F se daayein G, A aur B milte hain.",
      "The group of two black keys helps you find C. Now find the group of three. Its nearest white key to the left is F. Moving right from F gives you G, A and B."
    ),
    tip: words(
      "Pehle jhund dekho, phir safed key. Keyboard par ghar ka number dhoondhne se pehle gali pehchaanne jaisa hai.",
      "Look for the group first, then the white key. It's like finding the right street before you look for a house number."
    ),
    steps: [note(65, 1), note(67, 2), note(69, 3), note(71, 4), note(69, 3), note(67, 2), note(65, 1, 2)],
    bpm: 64
  },
  {
    id: "five-finger-walk",
    title: words("Paanch ungliyon ki walk", "Take a five-finger walk"),
    explain: words(
      "Daayein haath ki paanch ungliyan C, D, E, F aur G par rakho. C se G tak chalo aur phir G se C tak laut aao. Har baar ek hi key bajegi.",
      "Set your five right-hand fingers over C, D, E, F and G. Walk up from C to G, then walk back down. Play one key at a time."
    ),
    tip: words(
      "Haath mein halki si gend pakadne jaisa curve rakho. Chhoti ungli bajaye toh baaki ungliyon ko zor se mat uthao.",
      "Let your hand curve as if it were loosely holding a small ball. When your little finger plays, keep the rest of the hand relaxed."
    ),
    steps: [
      note(60, 1), note(62, 2), note(64, 3), note(65, 4), note(67, 5),
      note(65, 4), note(64, 3), note(62, 2), note(60, 1, 4)
    ],
    bpm: 66
  },
  {
    id: "first-melody",
    title: words("Apni pehli dhun", "Play your first melody"),
    explain: words(
      "Is baar kuch keys chhodkar aage badho. Pehli line C, E, D, G hai. Doosri F, D, E, C hai. Dono milkar ek chhoti dhun banati hain.",
      "Skip a few keys and listen to the bigger jumps. The first phrase is C, E, D, G. The answer is F, D, E, C. Together they make a little tune."
    ),
    tip: words(
      "G ko sawaal ka aakhir samjho aur aakhri C ko jawaab. Pehle dono lines alag bajao, phir saath mein.",
      "Let G end the question and the last C end the answer. Practise the two phrases separately before joining them."
    ),
    steps: [
      note(60, 1), note(64, 3), note(62, 2), note(67, 5),
      note(65, 4), note(62, 2), note(64, 3), note(60, 1)
    ],
    bpm: 68
  },
  {
    id: "steady-beat",
    title: words("Beat par chalna", "Feel the steady beat"),
    explain: words(
      "Beat ghadi ki tik-tik jaisi barabar chalti hai. Demo mein kuch notes ek ginti tak sunoge aur kuch do ginti tak. Ginti ek hi raftaar se rakhna.",
      "A beat is like the regular ticking of a clock. In the demo, some notes last one count and some last two. Keep counting at the same speed."
    ),
    tip: words(
      "Pehle pair se halki tap karte hue ek, do, teen, chaar bolo. Phir keys par wahi ginti laao.",
      "Count one, two, three, four while gently tapping a foot. Then take that same count to the keys."
    ),
    steps: [
      note(60, 1, 2), note(62, 2), note(62, 2),
      note(64, 3, 2), note(67, 5), note(64, 3),
      note(62, 2, 2), note(60, 1, 2)
    ],
    bpm: 60
  },
  {
    id: "black-key-steps",
    title: words("Kaali key ki pehli awaaz", "Play your first black key"),
    explain: words(
      "C aur D ke beech jo kaali key hai, uska naam C sharp bhi hai aur D flat bhi. Awaaz wahi hai. C, C sharp, D bajakar har chhota kadam suno.",
      "The black key between C and D is called C sharp or D flat. Both names point to the same sound. Play C, C sharp, D and listen to each small step."
    ),
    tip: words(
      "Kaali key thodi andar hai. Haath ko halka sa andar le jao. Ungli ko kheenchne ki zarurat nahi hai.",
      "The black key sits a little farther back. Move your hand in slightly so you don't have to stretch your finger."
    ),
    steps: [
      note(60, 1), note(61, 2), note(62, 3, 2), note(61, 2), note(60, 1, 3),
      note(65, 1), note(66, 2), note(67, 3, 2)
    ],
    bpm: 62
  },
  {
    id: "half-and-whole-steps",
    title: words("Chhota kadam, bada kadam", "Hear half steps and whole steps"),
    explain: words(
      "Kisi key ki sabse paas wali key tak jaana half step hai, chahe woh kaali ho ya safed. E aur F ke beech koi kaali key nahi hai. C se D tak do half steps hain, isliye woh whole step hai.",
      "A half step goes to the nearest key, black or white. E and F have no black key between them. C to D is two half steps, so it makes a whole step."
    ),
    tip: words(
      "Pehle E aur F suno. Phir C aur D suno. Farq ek seedhi aur do seedhi chadhne jaisa hai.",
      "Listen to E and F first, then C and D. Compare the distance, as if you were climbing one stair and then two."
    ),
    steps: [
      note(64, 3), note(65, 4), note(64, 3), note(65, 4),
      note(60, 1), note(62, 2), note(60, 1), note(62, 2)
    ],
    bpm: 64
  },
  {
    id: "left-hand-walk",
    title: words("Baayein haath ki baari", "Give your left hand a turn"),
    explain: words(
      "Baayein haath se wahi C, D, E, F aur G bajao. Chhoti ungli C par hogi aur angootha G par. Ungliyon ke number ab C se G tak paanch, chaar, teen, do, ek hain.",
      "Play the same C, D, E, F and G with your left hand. Put your little finger on C and thumb on G. The finger numbers from C to G are now five, four, three, two, one."
    ),
    tip: words(
      "Baaya haath agar dheere chale toh pehle sirf C, D, E bajao. Jab woh aasaan lage, tab F aur G jodo.",
      "If your left hand needs more time, practise C, D and E first. Add F and G when those feel comfortable."
    ),
    steps: [
      note(60, 5, 1, "left"), note(62, 4, 1, "left"), note(64, 3, 1, "left"),
      note(65, 2, 1, "left"), note(67, 1, 1, "left"), note(65, 2, 1, "left"),
      note(64, 3, 1, "left"), note(62, 4, 1, "left"), note(60, 5, 4, "left")
    ],
    bpm: 58
  },
  {
    id: "left-hand-pulse",
    title: words("Baayein haath ki bass", "Play a left-hand bass pattern"),
    explain: words(
      "C aur G ko baayein haath se bari-bari bajao. Chhoti ungli C par, angootha G par. Ye chhota pattern baar-baar aayega, jaise gaane ke neeche chalti hui bass line.",
      "Alternate C and G with your left hand. Keep your little finger on C and thumb on G. This repeating pattern makes a simple bass line underneath a melody."
    ),
    tip: words(
      "C se G jaate waqt kalai ko halka sa hilne do. Agar haath chhota hai, dono keys ke beech haath ko aaram se le jao.",
      "Let your wrist move gently from C to G. If the span feels wide, move your hand between the keys rather than stretching."
    ),
    steps: [
      note(60, 5, 2, "left"), note(67, 1, 2, "left"),
      note(60, 5, 2, "left"), note(67, 1, 2, "left"), note(60, 5, 4, "left")
    ],
    bpm: 62
  },
  {
    id: "two-hand-conversation",
    title: words("Ek haath bole, doosra sune", "Trade phrases between hands"),
    explain: words(
      "Baaya haath C, D, E bajayega. Daaya haath G, A, B bajakar jawaab dega. Pehle sawaal, phir jawaab.",
      "Let your left hand ask with C, D, E. Your right hand answers with G, A, B. The hands take turns, one phrase at a time."
    ),
    tip: words(
      "Jab baaya haath bajaye, daaya haath apni agli key G par tayyar rakho. Jaise relay mein ek runner doosre ko baton deta hai.",
      "While the left hand is playing, have your right thumb ready over G. Think of passing a baton in a relay."
    ),
    steps: [
      note(60, 5, 1, "left"), note(62, 4, 1, "left"), note(64, 3, 2, "left"),
      note(67, 1), note(69, 2), note(71, 3, 2),
      note(69, 2), note(67, 1), note(64, 3, 2, "left"), note(60, 5, 4, "left")
    ],
    bpm: 66
  },
  {
    id: "first-double-notes",
    title: words("Do keys ek saath", "Play two notes together"),
    explain: words(
      "Daayein haath ka angootha C par aur beech wali ungli E par rakho. Ab dono keys ek saath dabao. Phir D aur F, aur uske baad E aur G ka joda bajao.",
      "Place your right thumb on C and middle finger on E. Press both keys at the same time. Then try D with F, followed by E with G."
    ),
    tip: words(
      "Touchscreen par do ungliyan saath rakho. Agar pehli key pehle sunai de, haath ko aaram do aur dono ungliyon ko ek saath neeche lao.",
      "On a touchscreen, use two fingers. If one note sounds first, relax your hand and practise bringing both fingertips down together."
    ),
    steps: [
      chord([60, 64], [1, 3]), chord([62, 65], [2, 4]), chord([64, 67], [3, 5]),
      chord([62, 65], [2, 4]), chord([60, 64], [1, 3], 4)
    ],
    bpm: 60
  },
  {
    id: "build-a-chord",
    title: words("Pehla chord banao", "Build your first chord"),
    explain: words(
      "C, E aur G ek saath bajenge toh C major chord banega. Pehle ye teen notes alag-alag suno. Phir angoothe, beech wali aur chhoti ungli se unhe saath bajao.",
      "C, E and G make a C major chord when played together. Hear the three notes separately first. Then press them together with your thumb, middle finger and little finger."
    ),
    tip: words(
      "Alag notes bajate waqt bhi ungliyan inhi teen keys ke paas rakho. Chord bajane par haath ko nayi jagah dhoondhni nahi padegi.",
      "Keep your fingers near those same keys as you play the notes separately. Then your hand is already in place for the chord."
    ),
    steps: [
      note(60, 1), note(64, 3), note(67, 5), chord([60, 64, 67], [1, 3, 5], 1),
      note(67, 5), note(64, 3), note(60, 1), chord([60, 64, 67], [1, 3, 5], 1),
      chord([60, 64, 67], [1, 3, 5], 4)
    ],
    bpm: 64
  },
  {
    id: "major-minor-contrast",
    title: words("Major aur minor suno", "Hear major and minor"),
    explain: words(
      "C major mein C, E, G hain. Sirf E ki jagah uske baayen wali kaali key E flat bajao. Ab wahi C aur G ke beech C minor banega.",
      "C major uses C, E and G. Replace E with the black key just to its left, E flat. Keep C and G where they are and hear the C minor chord."
    ),
    tip: words(
      "Dono chords mein kaunsi awaaz badli, use gungunane ki koshish karo. Same do baahari notes ke beech bas ek key badli hai.",
      "Try humming the note that changes between the two chords. The outer notes stay put while the note in the middle moves."
    ),
    steps: [
      chord([60, 64, 67], [1, 3, 5]), note(64, 3), note(63, 3),
      chord([60, 63, 67], [1, 3, 5]), chord([60, 64, 67], [1, 3, 5]),
      chord([60, 63, 67], [1, 3, 5], 4)
    ],
    bpm: 62
  },
  {
    id: "broken-chord",
    title: words("Chord ko todkar bajao", "Play a broken chord"),
    explain: words(
      "C, E, G ko ek-ek karke bajao. Ise broken chord ya arpeggio bolte hain. Pehle upar jao, phir waapas aao.",
      "Play the notes of C major one at a time. This is a broken chord, also called an arpeggio. Start by going up, then come back down."
    ),
    tip: words(
      "Kisi ek note ko jaldi mat karo. Jaise paani ki boondein barabar faasle par girti hain, waise hi notes ki jagah rakho.",
      "Give each note the same space. Imagine drops of water falling at an even pace."
    ),
    steps: [
      note(60, 1), note(64, 3), note(67, 5), note(64, 3),
      note(60, 1), note(64, 3), note(67, 5), note(64, 3), note(60, 1, 4)
    ],
    bpm: 72
  },
  {
    id: "chord-homecoming",
    title: words("Chord se ghar lautna", "Make a chord progression"),
    explain: words(
      "C major ke baad C, F, A bajao. Ye F major hai, bas C sabse neeche hai. Phir D, G, B se G major bajao. Aakhir mein C major par lautkar suno ki dhun kaise thehar jaati hai.",
      "After C major, play C, F and A. That's F major with C at the bottom. Then play D, G and B for G major. Return to C major and listen for the feeling of arriving home."
    ),
    tip: words(
      "Nayi chord se pehle uski sabse baayen wali key dhoondh lo. Teeno keys par ungliyan rakhkar saath dabao.",
      "Find the lowest key of the next chord first. Set the fingers over all three keys before you press them together."
    ),
    steps: [
      chord([60, 64, 67], [1, 3, 5], 4), chord([60, 65, 69], [1, 2, 5], 4),
      chord([62, 67, 71], [1, 2, 5], 4), chord([60, 64, 67], [1, 3, 5], 4)
    ],
    bpm: 64
  },
  {
    id: "first-piece",
    title: words("Apna pehla poora piece", "Put it together in a short piece"),
    explain: words(
      "Pehle baaya haath C aur G ki bass bajayega. Phir daaya haath dhun lega. Ek baar E aur G ko saath bajao, aur aakhir mein C major chord par ruko.",
      "Start with a C and G bass figure in your left hand. Pass the tune to your right hand. Play E and G together once, then finish on a C major chord."
    ),
    tip: words(
      "Ise teen tukdon mein seekho. Bass, dhun, aur aakhri chord. Jab ek tukda aasaan lage, uske baad wala tukda jodo.",
      "Learn it in three pieces: the bass, the melody and the closing chord. Bring in each section once the previous one feels comfortable."
    ),
    steps: [
      note(60, 5, 2, "left"), note(67, 1, 2, "left"),
      note(60, 5, 2, "left"), note(67, 1, 2, "left"),
      note(60, 1), note(64, 3), note(62, 2), note(67, 5),
      note(65, 4), note(62, 2), chord([64, 67], [3, 5], 2),
      chord([60, 64, 67], [1, 3, 5], 4)
    ],
    bpm: 70
  }
];

export { PIANO_LEVELS };
export const PIANO_LESSONS = [
  ...FIRST_LESSONS.map(lesson => ({
    ...lesson,
    level: "foundation",
    unit: words("Keys aur pehli dhun", "Keys and your first tune")
  })),
  ...PIANO_COURSE
];
