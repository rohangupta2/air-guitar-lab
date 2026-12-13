const words = (hi, en) => ({ hi, en });

export const PIANO_LEVELS = [
  { id: "foundation", title: words("Bilkul shuru se", "Foundations") },
  { id: "beginner", title: words("Beginner", "Beginner") },
  { id: "intermediate", title: words("Intermediate", "Intermediate") },
  { id: "advanced", title: words("Advanced", "Advanced") }
];

const units = {
  hands: words("Poora keyboard aur dono haath", "The whole keyboard and both hands"),
  reading: words("Ginti, rhythm aur notation", "Rhythm and reading"),
  major: words("Major scales aur fingering", "Major scales and fingering"),
  minor: words("Minor scales aur unki awaaz", "Minor scales and their sound"),
  technique: words("Ungliyon ki technique", "Keyboard technique"),
  chords: words("Chords aur inversions", "Chords and inversions"),
  accompaniment: words("Dhun ke neeche accompaniment", "Accompany a melody"),
  expression: words("Touch, expression aur pedal", "Touch, expression and pedal"),
  style: words("Blues, jazz aur doosre styles", "Blues, jazz and other styles"),
  repertoire: words("Poore pieces aur final practice", "Repertoire and performance"),
};

function lesson(id, level, unit, title, explain, tip, bpm, steps) {
  return { id, level, unit: units[unit], title, explain, tip, bpm, steps };
}

const tone = (midi, finger, beats = 1, hand = "right") => ({ notes: [midi], fingers: [finger], hand, beats });
const harmony = (notes, fingers, beats = 2, hand = "right") => ({ notes, fingers, hand, beats });
const rest = beats => ({ notes: [], fingers: [], beats });

function both(left, right, beats = 1) {
  return {
    notes: [...left, ...right].map(([midi]) => midi),
    fingers: [...left, ...right].map(([, finger]) => finger),
    hands: [...left.map(() => "left"), ...right.map(() => "right")],
    beats
  };
}

const pair = (low, leftFinger, high, rightFinger, beats = 1) => both([[low, leftFinger]], [[high, rightFinger]], beats);

function phrase(events, hand = "right") {
  return events.map(([midi, finger, beats]) => tone(midi, finger, beats, hand));
}

const foundations = [
  lesson("full-keyboard-landmarks", "foundation", "hands",
    words("Sabse neeche A se sabse upar C", "From low A to high C"),
    words("Poore piano ka pehla note A zero hai, aur aakhri C aath hai. Pehle dono kinaare suno. Phir C ko kaali keys ke jode se dhoondhkar dekho, chahe woh kahin bhi ho.",
      "The full piano starts on A zero and ends on C eight. Hear both ends first. Then use the groups of two black keys to find C in different registers."),
    words("Haath ko ek jagah failane ki zaroorat nahi. Agli jagah par le jao, phir key dabao.", "Move your whole hand to each new position. There is no need to stretch between the notes."),
    60, [...phrase([[21, 5, 2], [24, 3, 2], [36, 3, 2], [48, 3, 2]], "left"), ...phrase([[60, 1, 2], [72, 1, 2], [84, 1, 2], [96, 1, 2], [108, 5, 4]])]),
  lesson("octave-registers", "foundation", "hands",
    words("Ek naam, alag octave", "One note name, different octaves"),
    words("C teen, C chaar aur C paanch teen alag keys hain. Awaaz ki unchai alag hai. Ek C se agli C tak baarah half steps hote hain. Ise octave bolte hain.",
      "C three, C four and C five are different keys at different pitches. There are twelve half steps from one C to the next. That distance is an octave."),
    words("Aankhen band karke ek note gungunao. Doosra C suno aur dekho kya naam ek hi lagta hai.", "Hum one C, then hear a higher C. The notes have the same letter name even though one is higher."),
    62, [tone(48, 1, 2, "left"), tone(60, 1, 2), tone(72, 1, 2), tone(60, 1, 2), pair(48, 1, 60, 1, 2), pair(60, 1, 72, 1, 4)]),
  lesson("hands-in-unison", "foundation", "hands",
    words("Dono haath, ek hi kadam", "Move both hands together"),
    words("Baaya haath C teen par aur daaya haath C chaar par rakho. Dono haath ek hi letter bajayenge, bas alag octave mein. Yaad rahe, finger numbers aaine jaisi ulat direction mein hain.",
      "Start with your left hand at C three and your right at C four. Play the same note letter an octave apart. The finger numbers run in opposite directions."),
    words("Pehla joda saath baja kar rukna. Jab dono awaazein ek saath aayen, tab agli keys par jao.", "Pause after the first pair. When both notes start together, move to the next pair."),
    56, [pair(48, 5, 60, 1), pair(50, 4, 62, 2), pair(52, 3, 64, 3), pair(53, 2, 65, 4), pair(55, 1, 67, 5, 2), pair(53, 2, 65, 4), pair(52, 3, 64, 3), pair(50, 4, 62, 2), pair(48, 5, 60, 1, 3)]),
  lesson("rests-and-counting", "foundation", "reading",
    words("Khaali ginti bhi ginti hai", "Count through the silence"),
    words("Rest ka matlab kuch der piano ki key nahi bajani. Ek, do, teen, chaar ginte raho. Demo mein jo khaali jagah hai, us par bhi ek barabar count hai.",
      "A rest is time when no new key is played. Keep counting one, two, three, four. The silent spaces in the demo take a full count too."),
    words("Rest par haath aaram se rakhna. Agli key tab dabao jab ginti wahan pahunche.", "Keep your fingers near the next key during a rest and play it when its count arrives."),
    60, [tone(60, 1), rest(1), tone(64, 3), rest(1), tone(67, 5, 2), rest(1), tone(64, 3), tone(62, 2), rest(1), tone(60, 1, 2)]),
  lesson("half-quarter-eighth", "foundation", "reading",
    words("Ek beat ke do hisse", "Split one beat in two"),
    words("Ek beat ko ek aur and mein baanto. Quarter note poori beat leta hai, eighth note aadhi. Demo ki tez jodiyon ko ek and, do and bolkar suno.",
      "Split each beat into a number and an 'and'. A quarter note takes one beat and an eighth note half a beat. Count one-and, two-and over the quick pairs in the demo."),
    words("Ginti tez nahi karni. Usi ek beat ke andar do awaazein fit karni hain.", "Keep the pulse the same. Fit two evenly spaced notes inside it instead of speeding up the count."),
    64, phrase([[60, 1, 1], [62, 2, .5], [64, 3, .5], [65, 4, 1], [67, 5, 1], [67, 5, .5], [65, 4, .5], [64, 3, .5], [62, 2, .5], [60, 1, 2]])),
  lesson("first-bass-and-melody", "foundation", "hands",
    words("Melody ke saath ek bass note", "Add a bass note under a melody"),
    words("Baaya haath pehli aur aakhri beat par low C bajayega. Beech mein daayein haath ki dhun chalegi. Neeche ka note dhun ke liye zameen jaisa hai.",
      "Play a low C with your left hand at the beginning and end. Let your right hand carry the tune between them. Listen for how the bass gives the melody a place to land."),
    words("Bass note ko melody se halka bajane ka try karo. Dono ek saath dabte hain, par unka zor ek jaisa hona zaroori nahi.", "Try playing the bass more softly than the tune. They can start together without sounding equally loud."),
    58, [pair(48, 5, 60, 1), ...phrase([[64, 3], [65, 4], [67, 5], [65, 4], [64, 3], [62, 2]]), pair(48, 5, 60, 1, 3)]),
  lesson("legato-and-staccato", "foundation", "expression",
    words("Jodkar aur chhota bajana", "Connect notes and play them short"),
    words("Legato mein ek awaaz doosri se judi lagti hai. Staccato mein har note chhota aur alag sunai deta hai. Pehli line jodkar bajao, doosri line mein ungli jaldi uthao.",
      "Legato makes a phrase sound connected. Staccato separates it into short notes. Connect the first phrase, then lift promptly on each note in the second phrase."),
    words("Staccato ke liye key zor se mat dabao. Chhoti awaaz jaldi release karne se aati hai.", "Get a short note by releasing the key promptly. Hitting it harder is a separate change."),
    64, [...phrase([[60, 1], [62, 2], [64, 3], [65, 4]]), tone(67, 5, .5), rest(.5), tone(65, 4, .5), rest(.5), tone(64, 3, .5), rest(.5), tone(62, 2, .5), rest(.5), tone(60, 1, 2)]),
  lesson("first-reading-middle-c", "foundation", "reading",
    words("Middle C ke aas paas notation", "Read around middle C"),
    words("Music likhne ke liye do staves milkar grand staff banate hain. Middle C unke beech chhoti extra line par aata hai. Treble staff ki sabse neeche wali line E chaar, aur bass staff ki sabse upar wali line A teen hai.",
      "Piano music uses two staves called the grand staff. Middle C sits on a short extra line between them. The bottom line of treble clef is E four and the top line of bass clef is A three."),
    words("Pehle A teen, C chaar aur E chaar ko landmarks samjho. Agle ya pichhle letter tak ek safed key ka kadam hai.", "Memorize A three, C four and E four as landmarks. Move one white key at a time to reach the next or previous letter."),
    56, [tone(57, 3, 2, "left"), tone(59, 2, 1, "left"), tone(60, 1, 2), tone(62, 2), tone(64, 3, 2), tone(62, 2), tone(60, 1, 2), tone(59, 2, 1, "left"), tone(57, 3, 2, "left")]),
];

const majorIntervals = [0, 2, 4, 5, 7, 9, 11, 12];
const rightStandard = [1, 2, 3, 1, 2, 3, 4, 5];
const leftStandard = [5, 4, 3, 2, 1, 3, 2, 1];
const scaleKeys = {
  c: { name: "C", tonic: 60, signature: words("saari safed keys", "all white keys"), right: rightStandard, left: leftStandard },
  g: { name: "G", tonic: 55, signature: words("F sharp", "F sharp"), right: rightStandard, left: leftStandard },
  f: { name: "F", tonic: 53, signature: words("B flat", "B flat"), right: [1, 2, 3, 4, 1, 2, 3, 4], left: leftStandard },
  d: { name: "D", tonic: 62, signature: words("F sharp aur C sharp", "F sharp and C sharp"), right: rightStandard, left: leftStandard },
  bb: { name: "B♭", tonic: 58, signature: words("B flat aur E flat", "B flat and E flat"), right: [2, 1, 2, 3, 1, 2, 3, 4], left: [3, 2, 1, 4, 3, 2, 1, 3] },
  a: { name: "A", tonic: 57, signature: words("F sharp, C sharp aur G sharp", "F sharp, C sharp and G sharp"), right: rightStandard, left: leftStandard },
  e: { name: "E", tonic: 52, signature: words("F sharp, C sharp, G sharp aur D sharp", "F sharp, C sharp, G sharp and D sharp"), right: rightStandard, left: leftStandard },
  eb: { name: "E♭", tonic: 63, signature: words("B flat, E flat aur A flat", "B flat, E flat and A flat"), right: [3, 1, 2, 3, 4, 1, 2, 3], left: [3, 2, 1, 4, 3, 2, 1, 3] },
  b: { name: "B", tonic: 59, signature: words("F sharp, C sharp, G sharp, D sharp aur A sharp", "F sharp, C sharp, G sharp, D sharp and A sharp"), right: rightStandard, left: [4, 3, 2, 1, 4, 3, 2, 1] },
  ab: { name: "A♭", tonic: 56, signature: words("B flat, E flat, A flat aur D flat", "B flat, E flat, A flat and D flat"), right: [3, 4, 1, 2, 3, 1, 2, 3], left: [3, 2, 1, 4, 3, 2, 1, 3] },
  db: { name: "D♭", tonic: 61, signature: words("B flat, E flat, A flat, D flat aur G flat", "B flat, E flat, A flat, D flat and G flat"), right: [2, 3, 1, 2, 3, 4, 1, 2], left: [3, 2, 1, 4, 3, 2, 1, 3] },
  gb: { name: "G♭", tonic: 54, signature: words("chhe flats. C flat wahi key hai jo B", "six flats. C flat and B share a key"), right: [2, 3, 4, 1, 2, 3, 1, 2], left: [4, 3, 2, 1, 3, 2, 1, 4] },
};

function upAndDown(values, descending = values) {
  return [...values, ...descending.slice(0, -1).reverse()];
}

const majorTips = {
  c: words("Daayein mein E ke baad angootha F par. Baayein mein G ke baad beech wali ungli A par aayegi.", "On the right, tuck your thumb onto F after E. On the left, cross your middle finger to A after G."),
  g: words("F sharp ko upar aur neeche dono taraf yaad rakho. C major jaisi fingering hai.", "Play F sharp in both directions. The fingering is the same pattern as C major."),
  f: words("Daayein haath mein finger chaar B flat tak jaayegi. Phir angootha C par laao.", "Use finger four on B flat in the right hand, then bring your thumb to C."),
  d: words("D se shuru karo. F aur C ke paas aate hi unke right wali kaali keys yaad rakho.", "Begin on D. As you approach F and C, remember to use the black key just to the right of each."),
  bb: words("Kaali B flat par daaya finger do, aur safed C par angootha. Is shape ko pehle dheere dekho.", "Start on black B flat with right finger two, then place your thumb on white C. Learn this change slowly."),
  a: words("G sharp ke baad aas-paas hum karke A par lautne ka ehsaas suno.", "Hum the end of the scale and listen to how G sharp leads into A."),
  e: words("Kaali F sharp aur G sharp ke baad daayein ka angootha safed A par utarta hai.", "After the black F sharp and G sharp keys, bring your right thumb onto white A."),
  eb: words("Pehle E flat se F tak ka switch seekho. Daayein mein teen se ek, baayein mein teen se do.", "Learn the E-flat-to-F move first. Use three to one on the right and three to two on the left."),
  b: words("Baayein ki shuruaat finger chaar se hogi. Safed E par angootha laakar F sharp ke liye chaar cross karo.", "Start with left finger four. Put your thumb on white E, then cross finger four to F sharp."),
  ab: words("Daayein mein A flat aur B flat ke baad angootha C par, phir doosre group ki kaali keys.", "In the right hand, put your thumb on C after A flat and B flat, then move into the next black-key group."),
  db: words("Paanch kaali keys ko do groups mein feel karo. Angootha F aur C ki safed keys par aayega.", "Feel the five black keys as two groups. Your thumb lands on white F and C."),
  gb: words("G flat ke baad kaali A flat aur B flat hain. Uske baad C flat ko safed B key par bajao.", "After G flat, play black A flat and B flat. Then play C flat using the white B key."),
};

function majorScale(keyId, level, hands = ["right", "left"]) {
  const key = scaleKeys[keyId];
  const notes = upAndDown(majorIntervals);
  const steps = hands.flatMap(hand => {
    const octave = hand === "left" ? -12 : 0;
    const fingers = upAndDown(key[hand]);
    return notes.map((interval, index) => tone(key.tonic + octave + interval, fingers[index], index === 14 ? 2 : .5, hand));
  });
  return lesson(`major-scale-${keyId}-${hands.length === 1 ? hands[0] : "separate"}`, level, "major",
    words(`${key.name} major${hands.length === 1 ? (hands[0] === "right" ? " daayein haath se" : " baayein haath se") : " dono haath alag"}`,
      `${key.name} major${hands.length === 1 ? (hands[0] === "right" ? " with the right hand" : " with the left hand") : " hands separately"}`),
    words(`Scale ka ghar ${key.name} hai. Upar aur neeche jaate waqt yaad rakho: ${key.signature.hi}. Ginti ke saath fingering dekho.`,
      `Start and end on ${key.name}. Use ${key.signature.en} on the way up and back down. Follow the fingering as you count.`),
    majorTips[keyId], level === "beginner" ? 58 : 68, steps);
}

const minorForms = {
  natural: { intervals: [0, 2, 3, 5, 7, 8, 10, 12], label: "natural minor" },
  harmonic: { intervals: [0, 2, 3, 5, 7, 8, 11, 12], label: "harmonic minor" },
  melodic: { intervals: [0, 2, 3, 5, 7, 9, 11, 12], label: "melodic minor" },
};
const minorKeys = {
  a: { name: "A", tonic: 57, raised: "G sharp", sixth: "F sharp" },
  d: { name: "D", tonic: 62, raised: "C sharp", sixth: "B natural" },
  e: { name: "E", tonic: 64, raised: "D sharp", sixth: "C sharp" },
  c: { name: "C", tonic: 60, raised: "B natural", sixth: "A natural" },
};

function minorScale(keyId, formId, level = "intermediate") {
  const key = minorKeys[keyId];
  const form = minorForms[formId];
  const natural = minorForms.natural.intervals;
  const notes = upAndDown(form.intervals, formId === "melodic" ? natural : form.intervals);
  const description = {
    natural: words("Natural minor ki apni notes hain. Doosre se teesre aur paanchve se chhathe note par half step aata hai.",
      "The natural minor pattern has half steps between degrees two and three and between degrees five and six."),
    harmonic: words(`Natural minor ka saatva note ek half step upar karo, yani ${key.raised}. Upar aur neeche dono baar wahi badla note bajega.`,
      `Raise the seventh of natural minor by a half step to ${key.raised}. Keep that raised note in both directions.`),
    melodic: words(`Upar jaate hue chhatha ${key.sixth} aur saatva ${key.raised} karo. Classical melodic minor mein neeche aate hue natural minor par laut jao.`,
      `Raise the sixth to ${key.sixth} and the seventh to ${key.raised} on the way up. In classical melodic minor, return to the natural form on the way down.`),
  };
  const tips = {
    natural: words("Chadhte waqt teesre note par rukkar suno. Wahi minor rang ki pehchaan hai.", "Pause on the third degree and hear how it gives the scale its minor quality."),
    harmonic: words("Chhathe se saatve note ka gap dhyaan se suno. Do notes ke liye haath shift karo, ungliyan mat kheecho.", "Listen for the unusually wide gap between six and seven. Move your hand rather than stretching to reach the notes."),
    melodic: words("Sabse upar wali key ko mod samjho. Mod par rukkar yaad karo ki waapsi ka pattern badlega.", "Think of the top note as a turning point. Pause there while you learn the different descending pattern."),
  };
  return lesson(`${keyId}-${formId}-minor`, level, "minor", words(`${key.name} ${form.label}`, `${key.name} ${form.label}`),
    description[formId], tips[formId], level === "beginner" ? 58 : 64,
    ["right", "left"].flatMap(hand => {
      const octave = hand === "left" ? -12 : 0;
      const fingers = upAndDown(hand === "left" ? leftStandard : rightStandard);
      return notes.map((interval, index) => tone(key.tonic + octave + interval, fingers[index], index === 14 ? 2 : .5, hand));
    }));
}

const beginnerStudies = [
  lesson("thumb-crossing", "beginner", "technique", words("Angoothe ko neeche ghumaana", "Learn a smooth thumb crossing"),
    words("C, D, E bajao. Ab baaki ungliyon ke neeche se angoothe ko F tak le jao. Pura haath bhi thoda daayein shift hoga. Isse G tak pahunchkar koi jhatka nahi aata.", "Play C, D and E. Bring your thumb under to F while letting the whole hand travel slightly to the right. Aim to reach G without a bump in the sound."),
    words("Kalai ko twist mat karo. Pehle E aur F ke beech ki do keys ka switch hi dheere practice karo.", "Avoid twisting your wrist. Practise the E-to-F crossing on its own before doing the whole phrase."), 58,
    phrase([[64, 3], [65, 1], [64, 3], [65, 1], [67, 2, 2], [60, 1], [62, 2], [64, 3], [65, 1], [67, 2], [65, 1], [64, 3], [62, 2], [60, 1, 2]])),
  lesson("left-hand-crossing", "beginner", "technique", words("Baayein ki ungli cross karna", "Cross over the left thumb"),
    words("Baaya haath C se G tak paanch se ek bajata hai. Ab beech wali ungli ko angoothe ke upar se A par lao. Wapas aate waqt A ke baad angootha G par jaye.", "Play C to G with left fingers five to one. Cross your middle finger over your thumb to A. On the way back, bring your thumb to G after A."),
    words("Sirf G aur A par dheere practice karo. Dono notes ko ek jaisi awaaz mein milao.", "Practise just G and A slowly. Aim for the same volume and spacing on both notes."), 56,
    phrase([[55, 1], [57, 3], [55, 1], [57, 3], [59, 2, 2], [48, 5], [50, 4], [52, 3], [53, 2], [55, 1], [57, 3], [59, 2], [60, 1, 2]], "left")),
  lesson("black-key-two-hands", "beginner", "hands", words("Kaali keys dono haathon se", "Black keys in both hands"),
    words("Do kaali keys ke group par baayein haath se D flat aur E flat bajao. Ussi jode ko ek octave upar daayein haath se jawaab do. Phir dono haath ek saath.", "Play D flat and E flat with the left hand. Answer an octave higher with the same black-key pair in the right hand. Then bring them together."),
    words("Haath ko kaali keys ke paas rakho. Ungliyon ko safed keys ki edge se khinchkar mat le jao.", "Keep your hand a little farther into the keyboard when playing from the black keys."), 60,
    [tone(49, 3, 1, "left"), tone(51, 2, 1, "left"), tone(61, 2), tone(63, 3), pair(49, 3, 61, 2), pair(51, 2, 63, 3), pair(49, 3, 61, 2, 2)]),
  lesson("sixths-by-ear", "beginner", "hands", words("Do haathon ki sixth", "Listen to a major sixth"),
    words("C ke saath A bajao. Naam gino: C, D, E, F, G, A. Ise sixth bolte hain. Neeche wala haath jahan hai wahan rahe, upar G aur A ko suno.", "Play A above C. Count the letters C, D, E, F, G, A and call that span a sixth. Keep the bass in place while comparing a fifth and a sixth."),
    words("G aur A ka farq gungunao. Dono haath se saath bajane par bhi upar ki awaaz dhyaan mein rakho.", "Hum the difference between G and A and listen for the top note when both hands play."), 61,
    [pair(60, 1, 67, 1, 2), pair(60, 1, 69, 2, 2), pair(60, 1, 67, 1, 2), pair(60, 1, 69, 2, 2), pair(60, 1, 72, 5, 4)]),
  lesson("tied-note-feel", "beginner", "reading", words("Do ginti jodkar ek note", "Tie two counts into one note"),
    words("Do ek jaise notes par tie dikhne ka matlab doosri baar key nahi dabani. Dono ki duration jod do. Demo mein E ko teen counts tak ek baar suno.", "A tie between two notes of the same pitch means you hold through their combined duration without a second attack. In the demo, E sounds once over three counts."),
    words("Ungli ko thame rakho aur ginti chalne do. Bar line paar hone par bhi dobara dabane ki zaroorat nahi.", "Keep counting while you hold. A bar line does not require a new attack."), 62,
    phrase([[60, 1], [62, 2], [64, 3, 3], [65, 4], [67, 5, 2], [64, 3], [62, 2], [60, 1, 4]])),
  lesson("three-four-waltz-pulse", "beginner", "reading", words("Ek do teen ka waltz", "Feel three-four waltz time"),
    words("Waltz mein ek, do, teen gino. Har teen ginti mein pehli beat par bass bajegi. Daaya haath uske baad do halke notes dega.", "Count one, two, three in a waltz. Start each group of three with a bass note, then add two light right-hand notes."),
    words("Ek ko zyada lamba nahi karo. Uska halka accent volume se de sakte ho, waqt se nahi.", "Keep all three beats equally long. Mark the first beat with a little weight instead of extra time."), 67,
    [tone(48, 5, 1, "left"), tone(64, 3), tone(67, 5), tone(53, 2, 1, "left"), tone(65, 4), tone(69, 5), tone(55, 1, 1, "left"), tone(62, 2), tone(67, 5), pair(48, 5, 60, 1, 3)]),
  lesson("first-dotted-rhythm", "beginner", "reading", words("Dotted rhythm ka lamba-chhota", "Play a dotted long–short rhythm"),
    words("Dot kisi note ki duration mein uska aadha aur jodta hai. Dotted quarter dedh beat hota hai. Uske baad aadhi beat ka note bajega, to dono milkar do beats.", "A dot adds half the note's original length. A dotted quarter lasts one and a half beats. A following eighth note completes two beats."),
    words("Dheere bolkar gino: ek aur, do aur. Chhota note do ki aur par aata hai.", "Say one-and, two-and slowly. Put the short note on the 'and' of two."), 63,
    phrase([[60, 1, 1.5], [62, 2, .5], [64, 3, 1.5], [65, 4, .5], [67, 5, 1.5], [65, 4, .5], [64, 3, 1.5], [62, 2, .5], [60, 1, 4]])),
  lesson("soft-and-loud", "beginner", "expression", words("Halki aur tez awaaz", "Shape soft and loud notes"),
    words("P likha ho to piano ya halki awaaz. F likha ho to forte ya tez awaaz. Ek hi dhun ko pehle halka, phir thoda tez sochkar bajao.", "The marking p means piano, or soft. The marking f means forte, or loud. Play the same phrase first softly and then with more weight."),
    words("Digital key ke touch se har device par volume detect nahi hota. Apne fingers ki movement sunne aur mehsoos karne par focus karo.", "On-screen keys may produce a fixed volume on some devices. Focus on the movement you would use at a real keyboard."), 63,
    phrase([[60, 1], [64, 3], [67, 5], [64, 3], [60, 1], [64, 3], [67, 5], [64, 3], [60, 1, 4]])),
  lesson("both-hands-opposite-directions", "beginner", "hands", words("Dono haath alag direction mein", "Move the hands apart and back"),
    words("Baaya haath G teen se neeche jaayega, daaya C chaar se upar. Dono angoothe se shuru karo. Dono chhoti ungliyon tak pahunchkar wapas aao.", "Move your left hand down from G three as your right moves up from C four. Start on both thumbs. Reach both little fingers before returning."),
    words("Direction alag hone par bhi steps ek hi waqt par aate hain. Har joda rukkar set kar sakte ho.", "The hands travel in opposite directions but start together. Set one pair at a time while learning the pattern."), 58,
    [pair(55, 1, 60, 1), pair(53, 2, 62, 2), pair(52, 3, 64, 3), pair(50, 4, 65, 4), pair(48, 5, 67, 5, 2), pair(50, 4, 65, 4), pair(52, 3, 64, 3), pair(53, 2, 62, 2), pair(55, 1, 60, 1, 3)]),
  lesson("independent-rhythms", "beginner", "hands", words("Baayein haath ki ek, daayein ki do", "Keep the bass steady under two melody notes"),
    words("Baaya haath har do beats ke shuru mein bass bajayega. Daaya haath har beat par chalta hai. Jahan dono bajte hain wahan unka start ek saath rakho.", "Start the bass on every other beat while the tune moves on every beat. Where the two hands meet, place their attacks together."),
    words("Pehle baayein haath ki jagah bolkar gino. Fir sirf daaya bajao. Dono ko aakhir mein jodo.", "Count aloud while finding the left-hand entrances. Practise the right hand alone, then combine them."), 59,
    [pair(48, 5, 60, 1), tone(62, 2), pair(55, 1, 64, 3), tone(65, 4), pair(48, 5, 67, 5), tone(65, 4), pair(55, 1, 64, 3), tone(62, 2), pair(48, 5, 60, 1, 2)]),
  lesson("repeat-then-answer", "beginner", "expression", words("Sawaal phir naya jawaab", "Repeat a phrase, then answer it"),
    words("Pehle do baar chhota sawaal sunoge. Aakhri do notes doosri baar badlenge. Pehli line upar rukti hai, doosri ghar waale C par aati hai.", "Hear a short question twice. Change the last two notes of its second appearance. The first ends higher and the answer settles on C."),
    words("Sawaal aur jawaab ke beech saans jaisi chhoti jagah rakho. Puri dhun ek hi lambi line nahi hai.", "Leave a little breath between phrases. Shape the question and answer as two parts of the same tune."), 65,
    [...phrase([[60, 1], [62, 2], [64, 3], [67, 5, 2]]), rest(1), ...phrase([[60, 1], [62, 2], [65, 4], [64, 3], [62, 2], [60, 1, 2]])]),
  lesson("c-bass-g-bass", "beginner", "accompaniment", words("C aur G ki badalti bass", "Alternate tonic and dominant bass"),
    words("C chord ke neeche C bass rakho. G chord ke neeche G bass. Upar ke chord ki shape badlegi, par neeche sirf ek note aayega.", "Put a C bass under the C chord and a G bass under the G chord. Change the shape on top while the left hand plays only one note."),
    words("Baayein key ko pehle dhoondh lo. Daayein haath ke saath milne ke baad bass ko halka rakhna.", "Find the left-hand key before playing the chord. Keep the bass light when the hands come together."), 57,
    [both([[48, 5]], [[60, 1], [64, 3], [67, 5]], 2), both([[55, 1]], [[59, 1], [62, 2], [67, 5]], 2), both([[48, 5]], [[60, 1], [64, 3], [67, 5]], 2), both([[55, 1]], [[59, 1], [62, 2], [67, 5]], 2), both([[48, 5]], [[60, 1], [64, 3], [67, 5]], 4)]),
  lesson("minor-bass-melody", "beginner", "accompaniment", words("Minor bass ke upar dhun", "Play a melody over a minor bass"),
    words("Baaya A ke paas rahega aur kabhi E par jaayega. Daaya C se shuru karke A par lautega. G sharp se A jaane ka khinchav suno.", "Keep the left hand around A, with a move to E. Start the tune on C and let it settle on A. Listen to the pull from G sharp into A."),
    words("Baayein ka A sirf jab dikhe tab dabao. Doosri ungliyon se daayein dhun ko chalte rehne do.", "Play the bass A only at its marked entrances. Let the right-hand tune carry the intervening notes."), 61,
    [pair(45, 5, 60, 3), tone(62, 4), tone(64, 5), tone(62, 4), pair(52, 1, 59, 2), tone(57, 1), tone(56, 2), pair(45, 5, 57, 1, 3)]),
  lesson("three-chord-pop-loop", "beginner", "chords", words("C, F aur G ka poora loop", "Play a C–F–G accompaniment loop"),
    words("C, F aur G bahut saari dhunon ke neeche kaam aate hain. Daayein mein C–E–G, C–F–A, B–D–G bajao. Baayein mein har chord ka naam wala note bajega.", "C, F and G support many melodies. Play C–E–G, C–F–A and B–D–G in the right hand, with the named root in the bass."),
    words("Pura haath uthane ki jagah common key ko guide banao. C chord aur F chord dono mein C hai.", "Use the common tone as a landmark while changing fingering. C appears in both the C and F chords."), 60,
    [both([[48, 5]], [[60, 1], [64, 3], [67, 5]], 2), both([[53, 2]], [[60, 1], [65, 2], [69, 5]], 2), both([[55, 1]], [[59, 1], [62, 2], [67, 5]], 2), both([[48, 5]], [[60, 1], [64, 3], [67, 5]], 4)]),
  lesson("short-piece-window-light", "beginner", "repertoire", words("Chhota piece: Khidki ki roshni", "Short piece: Window Light"),
    words("Is original piece mein pehle C par ek sawaal, phir F ka jawaab aur G se C ki waapsi hai. Bass aur dhun ke shuru ginti par milenge. Darmiyan mein melody ko khula rakho.", "This original piece opens with a question on C, answers over F and returns from G to C. The bass and tune meet on their first beats. Keep the melody flowing between those points."),
    words("Pehle har phrase bina bass. Phir sirf pehli beat ka bass jodo. Aakhri C ko poore do counts suno.", "Learn each phrase without bass first. Add the bass on the first beat, then listen to the last C through its full two counts."), 64,
    [pair(48, 5, 60, 1), ...phrase([[64, 3, .5], [65, 4, .5], [67, 5], [64, 3]]), pair(53, 2, 65, 3), ...phrase([[69, 5, .5], [67, 4, .5], [65, 3], [64, 2]]), pair(55, 1, 62, 2), ...phrase([[65, 4], [67, 5], [62, 2]]), pair(48, 5, 60, 1, 2)]),
];

const foundationNarration = {
  "full-keyboard-landmarks": "पूरे पियानो का पहला नोट ए ज़ीरो है। सबसे ऊपर का नोट सी आठ है। पहले दोनों किनारों की आवाज़ सुनो। फिर दो काली कीज़ की जोड़ी के बाईं ओर सी ढूँढो।",
  "octave-registers": "सी तीन, सी चार और सी पाँच, तीन अलग-अलग कीज़ हैं। तीनों का नाम सी है, पर आवाज़ की ऊँचाई अलग है। एक सी से अगले सी तक बारह हाफ़ स्टेप होते हैं। इस दूरी को ऑक्टेव कहते हैं।",
  "hands-in-unison": "बायाँ हाथ सी तीन पर रखो। दायाँ हाथ सी चार पर। एक ही नाम वाले नोट दोनों हाथों से एक साथ बजाओ। बाएँ हाथ में छोटी उँगली से शुरू करो, और दाएँ हाथ में अँगूठे से।",
  "rests-and-counting": "रेस्ट पर पियानो की कोई नई की नहीं बजानी है। फिर भी गिनती चलती रहेगी। एक, दो, तीन, चार। डेमो में ख़ाली जगह भी एक पूरी बीट की है।",
  "half-quarter-eighth": "एक बीट को दो हिस्सों में बाँटो। जब तुम एक ऐंड, दो ऐंड गिनते हो, एक नंबर और उसका ऐंड मिलकर एक बीट बनाते हैं। क्वार्टर नोट एक बीट लेता है। एट्थ नोट आधी बीट।",
  "first-bass-and-melody": "बायाँ हाथ पहली और आख़िरी बीट पर नीचे वाला सी बजाएगा। बीच में दाएँ हाथ की धुन चलेगी। बाएँ हाथ की आवाज़ ज़रा हल्की रखो, ताकि ऊपर की धुन साफ़ सुनाई दे।",
  "legato-and-staccato": "लेगाटो में एक आवाज़ दूसरी आवाज़ से जुड़ी लगती है। स्टकाटो में हर नोट छोटा और अलग सुनाई देता है। पहली लाइन जोड़कर बजाओ, फिर दूसरी लाइन में हर की जल्दी छोड़ो।",
  "first-reading-middle-c": "पियानो की धुन अक्सर दो स्टाफ़ पर लिखी जाती है। बीच का सी, दोनों के बीच एक छोटी लाइन पर होता है। ट्रेबल स्टाफ़ की नीचे की लाइन ई चार है। बेस स्टाफ़ की सबसे ऊपर वाली लाइन ए तीन है।",
  "thumb-crossing": "सी, डी और ई बजाओ। फिर अँगूठे को उँगलियों के नीचे से एफ़ पर लाओ। हाथ को भी थोड़ा दाईं ओर जाने दो। पहले सिर्फ़ ई से एफ़ की चाल धीरे सीखो।",
  "left-hand-crossing": "बाएँ हाथ से सी से जी तक पाँच से एक उँगली लगाओ। अब बीच वाली उँगली को अँगूठे के ऊपर से ए पर ले जाओ। वापस आते हुए ए के बाद अँगूठा जी पर रखो।",
  "black-key-two-hands": "दो काली कीज़ में डी फ़्लैट और ई फ़्लैट बजाओ। पहले बायाँ हाथ, फिर एक ऑक्टेव ऊपर दायाँ हाथ। आख़िर में दोनों हाथ साथ बजेंगे।",
  "first-dotted-rhythm": "डॉट किसी नोट में उसकी आधी अवधि और जोड़ता है। डॉट वाला क्वार्टर नोट डेढ़ बीट का होता है। अगला एट्थ नोट आधी बीट का है। दोनों मिलकर दो बीट लेते हैं।",
  "soft-and-loud": "छोटा पी लिखा है, तो हल्की आवाज़। छोटा एफ़ लिखा है, तो ज़रा तेज़ आवाज़। वही धुन दोनों तरीकों से बजाकर देखो।",
  "independent-rhythms": "बायाँ हाथ हर दो बीट की शुरुआत में एक बेस बजाएगा। दायाँ हाथ हर बीट पर चलता रहेगा। जहाँ दोनों की बारी साथ है, दोनों आवाज़ें एक साथ शुरू करो।",
  "three-four-waltz-pulse": "वॉल्ट्ज़ में एक, दो, तीन गिनो। हर नई गिनती के एक पर बायाँ हाथ बेस बजाएगा। दो और तीन पर दायाँ हाथ हल्की आवाज़ देगा।",
};

const beginnerScales = [
  majorScale("c", "beginner", ["right"]),
  majorScale("c", "beginner", ["left"]),
  ...["g", "f", "d", "bb"].map(key => majorScale(key, "beginner")),
  ...["a", "d", "e"].map(key => minorScale(key, "natural", "beginner")),
];

const beginner = [
  ...foundations,
  ...beginnerStudies.slice(0, 3),
  ...beginnerScales,
  ...beginnerStudies.slice(3),
];

function harmonyInversions(id, keyName, notes) {
  const [root, third, fifth] = notes;
  const first = [third, fifth, root + 12];
  const second = [fifth, root + 12, third + 12];
  const major = third - root === 4;
  const kind = major ? "major" : "minor";
  return lesson(id, "intermediate", "chords", words(`${keyName} ${kind} ke inversions`, `${keyName} ${kind} inversions`),
    words(`Ek hi ${keyName} ${kind} chord ko teen positions mein bajao. Root position mein root neeche hai. First inversion mein third, aur second mein fifth neeche hai.`,
      `Play the same ${keyName} ${kind} triad in three positions. The root is lowest in root position, the third in first inversion and the fifth in second inversion.`),
    words("Har shape ke upar ke note ko suno. Notes ke naam wahi rehte hain, par upar ka note badalne se rang badalta hai.",
      "Hear the top note of each shape. The pitch names stay the same, but the order changes the sound."), 63,
    [harmony(notes, [1, 3, 5]), harmony(first, [1, 2, 5]), harmony(second, [1, 3, 5]), harmony(first, [1, 2, 5]), harmony(notes, [1, 3, 5], 4)]);
}

function handsTogetherScale(keyId) {
  const key = scaleKeys[keyId];
  const right = upAndDown(key.right);
  const left = upAndDown(key.left);
  return lesson(`scale-together-${keyId}`, "intermediate", "major", words(`${key.name} major dono haath saath`, `${key.name} major hands together`),
    words(`Dono haath ${key.name} major bajayenge par alag octave mein hain. Fingering kuch jagah alag hogi. Crossings ke paas dheere aur barabar awaaz rakho.`,
      `Play ${key.name} major in both hands an octave apart. The fingers cross at different points. Slow down around each crossing without changing the note spacing.`),
    majorTips[keyId], 58,
    upAndDown(majorIntervals).map((interval, index) => pair(key.tonic - 12 + interval, left[index], key.tonic + interval, right[index], index === 14 ? 3 : 1)));
}

const intermediateStudies = [
  lesson("c-major-arpeggio-long", "intermediate", "technique", words("C major arpeggio ek octave", "Extend a C major arpeggio"),
    words("Chord ko ek-ek note bajakar C, E, G, C tak jao. Daayein angutha se shuru aur chhoti ungli par khatam. Baayein mein chhoti ungli se shuru aur angoothe par khatam.", "Expand the broken chord to C, E, G, C. Start on the right thumb and left little finger. Reverse those roles at the top."),
    words("Har do notes ke beech haath ke saath halka sa move karo. Sirf stretch se poori octave cover karna zaroori nahi.", "Travel between notes with the hand. You do not need to keep it stretched across the whole octave."), 70,
    [...phrase([[60, 1], [64, 2], [67, 3], [72, 5, 2], [67, 3], [64, 2], [60, 1, 2]]), ...phrase([[48, 5], [52, 4], [55, 2], [60, 1, 2], [55, 2], [52, 4], [48, 5, 2]], "left")]),
  lesson("a-minor-arpeggio-long", "intermediate", "technique", words("A minor arpeggio ka rang", "Shape an A minor arpeggio"),
    words("A, C, E, A ek A minor arpeggio banate hain. C natural ko dhyaan se suno. Pehle ek haath yeh shape bajaye, phir dono saath.", "A, C, E, A outline an A minor arpeggio. Listen for C natural. Practise the shape with one hand before combining both hands."),
    words("Baayein C ke liye finger chaar aur daayein C ke liye finger do dikh rahi hai. Ye do alag haathon ki sahi direction hai.", "Notice the suggested fourth finger on the left C and second finger on the right C."), 60,
    [...phrase([[57, 1], [60, 2], [64, 3], [69, 5, 2], [64, 3], [60, 2], [57, 1, 2]]), pair(45, 5, 57, 1), pair(48, 4, 60, 2), pair(52, 2, 64, 3), pair(57, 1, 69, 5, 3)]),
  lesson("seventh-chord-dominant", "intermediate", "chords", words("G saat se C par lautna", "Resolve G seven into C"),
    words("G, B, D aur F se G seven banta hai. B ko C aur F ko E ki taraf jaane do. Dono chhote kadam milkar C pahunchne ki awaaz banate hain.", "G, B, D and F form G seven. Let B move up to C and F move down to E. Those small motions make the resolution clear."),
    words("Pehle sirf B aur F, phir C aur E bajao. Bass jodne se pehle un do voices ki movement suno.", "First play B and F, then C and E. Hear those two voices move before adding the bass."), 61,
    [harmony([59, 65], [1, 5]), harmony([60, 64], [1, 4]), both([[43, 5]], [[59, 1], [62, 2], [65, 5]], 2), both([[48, 1]], [[60, 1], [64, 3], [67, 5]], 3), both([[43, 5]], [[59, 1], [62, 2], [65, 5]], 2), both([[48, 1]], [[60, 1], [64, 3], [67, 5]], 3)]),
  lesson("major-minor-sevenths", "intermediate", "chords", words("Major seven aur minor seven", "Hear major and minor seventh chords"),
    words("C major seven mein C, E, G aur B hote hain. C minor seven mein E aur B dono aadha step neeche ho jaate hain. Bass C same hai.", "C major seven contains C, E, G and B. For C minor seven, lower both E and B by a half step. Keep the same C bass."),
    words("Chords ka farq dhoondhne ke liye pehle upar ka B aur B flat baar-baar suno.", "Compare the top B and B flat before playing the full chord shapes again."), 60,
    [both([[48, 5]], [[64, 1], [67, 2], [71, 5]], 3), both([[48, 5]], [[63, 1], [67, 2], [70, 5]], 3), tone(71, 5, 2), tone(70, 5, 2), both([[48, 5]], [[64, 1], [67, 2], [71, 5]], 2), both([[48, 5]], [[63, 1], [67, 2], [70, 5]], 4)]),
  lesson("common-tone-voice-leading", "intermediate", "chords", words("Common note par tikna", "Follow common-tone voice leading"),
    words("C major se A minor jaate hue C aur E dono saath rehte hain. Sirf G se A par jao. Phir F major mein C common hai. Chhote changes se poori progression baja sakte ho.", "C and E stay in place when C major moves to A minor. Move only G up to A. When you continue to F, C remains a common tone."),
    words("Common note ko aankhon aur ungli ki jagah ka anchor samjho. Naye chord ke liye poora haath uthana zaroori nahi.", "Use each common note as a landmark. Check which fingers can remain close to the same keys when the chord changes."), 66,
    [harmony([60, 64, 67], [1, 3, 5]), harmony([60, 64, 69], [1, 3, 5]), harmony([60, 65, 69], [1, 3, 5]), harmony([59, 62, 67], [1, 2, 5]), harmony([60, 64, 67], [1, 3, 5], 4)]),
  lesson("alberti-accompaniment", "intermediate", "accompaniment", words("Alberti bass ki chaar chaal", "Play an Alberti bass pattern"),
    words("C chord ke neeche chaar note aayenge: low, high, middle, high. C, G, E, G. Daaya haath kuch beats par dhun jodega. Ye classical accompaniment ka ek common pattern hai.", "Play low, high, middle, high in the left hand. For C major that is C, G, E, G. Add the right-hand notes over the repeating pattern."),
    words("Baayein haath ko pehle ek chhota loop sikhao. Dhun jodne par bass ki speed barabar rakho.", "Loop the left-hand figure until it feels steady, then add the melody without changing the bass tempo."), 64,
    [pair(48, 5, 64, 1, .5), tone(55, 1, .5, "left"), pair(52, 3, 67, 3, .5), tone(55, 1, .5, "left"), pair(48, 5, 69, 4, .5), tone(55, 1, .5, "left"), pair(52, 3, 67, 3, .5), tone(55, 1, .5, "left"), pair(48, 5, 64, 1, 3)]),
  lesson("waltz-bass-chord", "intermediate", "accompaniment", words("Waltz: bass, chord, chord", "Play waltz bass, chord, chord"),
    words("Pehli beat par ek bass note. Doosri aur teesri par us chord ka upar wala shape bajaao. G se C ki waapsi ko ek bar aur suno.", "Use one bass note on beat one and a chord shape on beats two and three. Hear the move from G back to C at the end."),
    words("Chord waali do beats ko bass se halka rakho. Isse teen beats ka dance feel clear rahega.", "Keep beats two and three lighter than the bass entrance so the waltz keeps its lilt."), 75,
    [tone(48, 5, 1, "left"), harmony([60, 64, 67], [1, 3, 5], 1), harmony([60, 64, 67], [1, 3, 5], 1), tone(55, 1, 1, "left"), harmony([59, 62, 67], [1, 2, 5], 1), harmony([59, 62, 67], [1, 2, 5], 1), tone(48, 5, 1, "left"), harmony([60, 64, 67], [1, 3, 5], 1), harmony([60, 64, 67], [1, 3, 5], 1)]),
  lesson("six-eight-rolling", "intermediate", "reading", words("Chhe-aath mein do bade beats", "Feel two large pulses in six-eight"),
    words("Ek bar mein chhe eighth notes hain. Inhe teen-teen ke do group socho. Pehli aur chauthi chhoti ginti par bass aayegi.", "Group the six eighth notes in the bar as two sets of three. Play the bass at the start of each group, on counts one and four."),
    words("Har chhote note ko samaan jagah do. Do bade beats ko haath se tap karke ginti ka feel pakdo.", "Keep the small subdivisions even. Tap the two larger pulses to learn the grouping."), 70,
    [pair(48, 5, 60, 1, .5), tone(64, 3, .5), tone(67, 5, .5), pair(55, 1, 67, 5, .5), tone(65, 4, .5), tone(62, 2, .5), pair(48, 5, 60, 1, .5), tone(64, 3, .5), tone(67, 5, .5), pair(48, 5, 60, 1, 1.5)]),
  lesson("syncopated-melody", "intermediate", "reading", words("Beat ke beech dhun shuru karo", "Play a syncopated melody"),
    words("Syncopation mein melody beat ke number par shuru hone ki jagah uske and par aa sakti hai. Baaya beat ko pakdega. Daaya kabhi uske aadhe count baad aayega.", "Syncopation can put the melody on the 'and' between numbered beats. Let the left hand keep the pulse while the tune comes in half a beat later."),
    words("Pehle bass ke saath clap karo. Phir number par clap ki jagah and par clap karke difference suno.", "Clap on the pulse first. Then move the clap to the 'and' and listen to how the emphasis changes."), 64,
    [tone(48, 5, .5, "left"), tone(64, 1, .5), tone(55, 1, .5, "left"), tone(67, 3, .5), tone(48, 5, .5, "left"), tone(69, 4, .5), tone(55, 1, .5, "left"), tone(67, 3, .5), pair(48, 5, 64, 1, 2)]),
  lesson("triplet-groups", "intermediate", "reading", words("Ek beat mein teen notes", "Fit three notes in a beat"),
    words("Triplet mein ek beat ko teen barabar tukdon mein baantte hain. Pehle teen notes ek ginti mein fit karo. Agli beat se pehle unmein koi jaldi wala note nahi hai.", "A triplet divides one beat into three equal parts. Place three notes inside each beat. Give all three the same space before the next beat arrives."),
    words("Da-da-da bolkar tap karo. Taaki doosra ya teesra hissa chhota na ho, pehle bina keys ke ginti karo.", "Say three even syllables over each tap. Count them before playing so the last part does not get squeezed."), 60,
    [pair(48, 5, 60, 1, 1 / 3), tone(62, 2, 1 / 3), tone(64, 3, 1 / 3), pair(53, 2, 65, 4, 1 / 3), tone(64, 3, 1 / 3), tone(62, 2, 1 / 3), pair(48, 5, 60, 1, 2)]),
  lesson("pedal-on-harmony-change", "intermediate", "expression", words("Chord badle to sustain saaf karo", "Change the sustain pedal with the harmony"),
    words("Real piano par chord dabao, phir pedal neeche. Agla chord aate hi purana pedal chhodo aur nayi harmony ke liye dobara dabao. Isse purani awaaz nayi chord par nahi chadhti.", "On a real piano, play the chord and then depress the pedal. Release the old harmony as the new chord arrives, then depress again to catch it."),
    words("Studio mein Sustain ko on aur off karke farq sun sakte ho. Real pedal ka exact waqt apne kaan se check karo.", "Compare sustain on and off in the studio. On an actual pedal, listen for whether the old harmony clears before the new one rings."), 58,
    [both([[48, 5]], [[60, 1], [64, 3], [67, 5]], 2), both([[53, 2]], [[60, 1], [65, 2], [69, 5]], 2), both([[55, 1]], [[59, 1], [62, 2], [67, 5]], 2), both([[48, 5]], [[60, 1], [64, 3], [67, 5]], 4)]),
  lesson("shape-a-crescendo", "intermediate", "expression", words("Dhun ko dheere se badhao", "Build and release a crescendo"),
    words("Crescendo ka matlab dheere-dheere tez hona. Phrase ke sabse upar note ko chhota peak banao. Wapas neeche aate hue awaaz naram karo.", "A crescendo grows gradually in volume. Shape this phrase toward its top note, then relax the sound as it descends."),
    words("Har note ko achanak zyada zor mat do. Volume ka curve dheere baat se saaf bolne jaisa socho.", "Avoid sudden accents on every note. Imagine going gently from quiet speech to a clear voice and back again."), 64,
    phrase([[60, 1], [62, 2], [64, 3], [65, 1], [67, 2], [69, 3], [71, 4], [72, 5, 2], [71, 4], [69, 3], [67, 2], [65, 1], [64, 3], [62, 2], [60, 1, 3]])),
  lesson("balance-the-top-voice", "intermediate", "expression", words("Chord mein upar ki dhun sunao", "Bring out the top voice"),
    words("Neeche baaya bass hai. Daayein mein do notes saath bajenge, jisme upar wale notes G, A, B, C dhun banate hain. Sirf upar wali line pehle suno.", "The left hand supplies bass. In the right-hand pairs, the upper notes G, A, B, C make a melody. Play that line alone before adding the lower notes."),
    words("Dono right notes ek saath shuru karo. Upar wale ko thoda sa zyada weight do, neeche wale ko halka rakho.", "Start both right-hand notes together while giving the top one more weight. Keep the inner note gentle."), 60,
    [tone(67, 2), tone(69, 3), tone(71, 4), tone(72, 5, 2), both([[48, 5]], [[64, 1], [67, 2]], 2), both([[53, 2]], [[65, 1], [69, 3]], 2), both([[55, 1]], [[65, 1], [71, 4]], 2), both([[48, 5]], [[64, 1], [72, 5]], 4)]),
  lesson("intermediate-piece-evening-waltz", "intermediate", "repertoire", words("Original piece: Shaam ka waltz", "Original piece: Evening Waltz"),
    words("Teen beats ke bar mein C se F, phir G seven se C par lautenge. Melody ko upar rakho, bass halka. Aakhri C ko teen ginti tak khilne do.", "Move from C to F and return through G seven in groups of three beats. Keep the melody above a gentle bass, and let the last C ring for three counts."),
    words("Har bar ki pehli beat alag rehearse karo. Bass aur phir melody ko jodne se notes ki jagah clear hogi.", "Rehearse the first beat of each bar on its own. Then fill in the notes in between."), 71,
    [pair(48, 5, 64, 1), tone(67, 3), tone(69, 4), pair(48, 5, 67, 3), tone(64, 1), tone(67, 3), pair(53, 2, 69, 4), tone(72, 5), tone(69, 4), pair(53, 2, 65, 2), tone(69, 4), tone(65, 2), pair(55, 1, 67, 3), tone(71, 5), tone(67, 3), both([[55, 1]], [[65, 2], [71, 5]], 2), tone(62, 1), both([[48, 5]], [[64, 1], [72, 5]], 3)]),
];

const intermediate = [
  ...["a", "e", "eb", "b", "ab", "db", "gb"].map(key => majorScale(key, "intermediate")),
  ...["a", "d", "e"].flatMap(key => [minorScale(key, "harmonic"), minorScale(key, "melodic")]),
  minorScale("c", "natural"),
  ...["c", "g", "f", "d"].map(handsTogetherScale),
  ...intermediateStudies.slice(0, 2),
  harmonyInversions("c-major-triad-inversions", "C", [60, 64, 67]),
  harmonyInversions("a-minor-triad-inversions", "A", [57, 60, 64]),
  ...intermediateStudies.slice(2),
];

function doubleOctaveScale(keyId) {
  const key = scaleKeys[keyId];
  const up = [...majorIntervals.slice(0, -1), ...majorIntervals.map(interval => interval + 12)];
  const right = upAndDown([...key.right.slice(0, -1), ...key.right]);
  const left = upAndDown([...key.left.slice(0, -1), 1, ...key.left.slice(1)]);
  return lesson(`two-octaves-${keyId}`, "advanced", "major", words(`${key.name} major do octaves`, `${key.name} major in two octaves`),
    words(`${key.name} major ko do octaves mein dono haathon se bajao. Beech ki ${key.name} pahunchkar haath ki fingering aage chalti hai. Sirf sabse upar waali ${key.name} par mudna hai.`,
      `Play ${key.name} major over two octaves with both hands. Continue your fingering plan through the middle ${key.name}. Turn around at the highest ${key.name}.`),
    words("Beech ke chaar notes ko alag rehearse karo. Jab crossing barabar sunai de tab poori scale se jodo.", "Isolate the four notes near the middle. Connect them to the complete scale once the crossing sounds even."),
    66, upAndDown(up).map((interval, index) => pair(key.tonic - 12 + interval, left[index], key.tonic + interval, right[index], index === 28 ? 3 : .5)));
}

const advancedStudies = [
  lesson("chromatic-hands-together", "advanced", "technique", words("Chromatic scale dono haathon se", "Play a chromatic scale in both hands"),
    words("Chromatic scale mein poore octave ki har key aati hai. Kaali key par aam taur par finger teen. E–F aur B–C jaise do lagataar safed notes ke liye angoothe ke saath finger do use karo.", "A chromatic scale plays every key in the octave. Use finger three on the black keys. Use the thumb and finger two on adjacent whites such as E–F and B–C."),
    words("Kaali aur safed keys par dhun ek jaisi pace mein rakho. Haath ko chhoti sideways movement se saath le jao.", "Keep spacing even across the black and white keys. Let the hand travel sideways in small, easy movements."), 60,
    upAndDown(Array.from({ length: 13 }, (_, index) => index)).map((semitone, index) =>
      pair(48 + semitone, [1, 3, 1, 3, 2, 1, 3, 1, 3, 1, 3, 2, 1][semitone], 60 + semitone,
        [1, 3, 1, 3, 1, 2, 3, 1, 3, 1, 3, 1, 2][semitone], index === 24 ? 3 : .5))),
  lesson("arpeggio-across-registers", "advanced", "technique", words("Arpeggio mein register badlo", "Carry arpeggios across registers"),
    words("C major ka broken chord dono haathon se do octaves tak le jao. G ke baad dono angoothe apne beech wale C par aayenge. Phir baayein mein finger chaar E par cross karegi.", "Carry a C major arpeggio through two octaves in both hands. Bring both thumbs to the middle C in their respective registers. Then cross left finger four to E."),
    words("C par stop karke haath ko relax karo. Phir run ko saaf connect karo, taaki octave badalna accent na ban jaaye.", "Practise stopping at the middle C with a relaxed hand. Then join the sections without adding an accent at the crossing."), 64,
    [pair(36, 5, 60, 1, .5), pair(40, 4, 64, 2, .5), pair(43, 2, 67, 3, .5), pair(48, 1, 72, 1, .5), pair(52, 4, 76, 2, .5), pair(55, 2, 79, 3, .5), pair(60, 1, 84, 5, 1), pair(55, 2, 79, 3, .5), pair(52, 4, 76, 2, .5), pair(48, 1, 72, 1, .5), pair(43, 2, 67, 3, .5), pair(40, 4, 64, 2, .5), pair(36, 5, 60, 1, 3)]),
  lesson("leap-practice-low-register", "advanced", "technique", words("Bass leap ko nishaan se pakdo", "Aim a low-register bass leap"),
    words("Baaya C do se C teen aur G do se G teen jaayega. Note chhodkar haath ko nayi jagah shift karo. Daaya haath do-note chord se beat pakdega.", "Move the bass from C two to C three and from G two to G three. Release each note and travel to the new register. Mark the pulse with a right-hand pair."),
    words("Uthne se pehle agli key aankhon se dekh lo. Haath ko octave par failakar pakde rehne ki zaroorat nahi.", "Look at where you are about to land. Release the old note instead of keeping your hand stretched over the octave."), 63,
    [pair(36, 5, 64, 1), pair(48, 1, 67, 3), pair(43, 5, 65, 2), pair(55, 1, 71, 5), pair(36, 5, 64, 1), pair(48, 1, 67, 3), pair(43, 5, 65, 2), both([[36, 5]], [[64, 1], [72, 5]], 3)]),
  lesson("repeated-notes-finger-change", "advanced", "technique", words("Ek key, badalti ungliyaan", "Alternate fingers on a repeated key"),
    words("Ek hi key par do, teen, do aur teen se repeat karo. Har baar key ko poora wapas aane ki jagah do. Phir chhoti phrase mein repeated note lagao.", "Repeat one key with fingers two, three, two and three. Let the key return enough between strikes. Then put the repeated note inside a short phrase."),
    words("Is pattern ko tez karne se pehle ungli ka weight halka rakho. Doosri ungli ko paas se aane do.", "Keep the hand light before increasing speed. Bring the next finger in from close to the key."), 63,
    phrase([[67, 2, .5], [67, 3, .5], [67, 2, .5], [67, 3, .5], [69, 4], [67, 3, .5], [67, 2, .5], [65, 1], [64, 3, 2], [67, 2, .5], [67, 3, .5], [69, 4], [72, 5, 2]])),
  lesson("ornament-mordent", "advanced", "technique", words("Mordent: chhota padosi note", "Add a lower mordent"),
    words("Is lower mordent mein main note E, uska padosi D, aur wapas E jaldi bajenge. Phir baaki dhun ki beat apni jagah rahegi.", "This lower mordent moves quickly from the main note E to its lower neighbour D and back. Keep the following melody on its original beat."),
    words("Teen awaazein pehle dheere aur barabar. Ornament ko tez karne par bhi agla main note late na aaye.", "Learn the three moves evenly at first. When you speed up the ornament, keep the following main note in time."), 62,
    phrase([[60, 1], [64, 3, .25], [62, 2, .25], [64, 3, .5], [65, 4], [67, 5], [64, 3, .25], [62, 2, .25], [64, 3, .5], [62, 2], [60, 1, 2]])),
  lesson("ornament-turn", "advanced", "technique", words("Turn: upar, beech, neeche, beech", "Play a four-note turn"),
    words("E ke aas-paas turn banao: F, E, D, E. Chaar chhote notes ek beat mein. Phir asli dhun ko aage badhao.", "Build a turn around E with F, E, D, E. Fit the four small notes into one beat, then let the melody continue."),
    words("Upar aur neeche wale neighbours ko abhi ek jaise chhota rakho. E ko waapas aate hue pehchaan mein rakho.", "Keep both neighbours light. Hear the return to E as part of the tune, not as a heavy accent."), 62,
    phrase([[60, 1], [62, 2], [65, 4, .25], [64, 3, .25], [62, 2, .25], [64, 3, .25], [67, 5], [65, 4, .25], [64, 3, .25], [62, 2, .25], [64, 3, .25], [60, 1, 2]])),
  lesson("ornament-trill", "advanced", "technique", words("Trill ko halka aur barabar rakho", "Keep a trill light and even"),
    words("Trill mein do paas wale notes baar-baar badalte hain. Is drill mein D aur E se shuru karke chaar subdivisions per beat bajao. Aakhir mein dhun C par thehregi.", "A trill alternates between two neighbouring notes. In this drill, alternate D and E in four subdivisions per beat before the tune settles on C."),
    words("Ungli do aur teen ko key ke paas rakho. Jab haath thakne lage, pause karo aur speed kam karo.", "Keep fingers two and three near the keys. Pause and slow down when your hand starts to tense."), 61,
    phrase([[62, 2, .25], [64, 3, .25], [62, 2, .25], [64, 3, .25], [62, 2, .25], [64, 3, .25], [62, 2, .25], [64, 3, .25], [65, 4], [64, 3], [62, 2], [60, 1, 3]])),
  lesson("two-against-three", "advanced", "reading", words("Dono haath: do ke saamne teen", "Play two against three"),
    words("Ek hi waqt mein baaya do barabar hits aur daaya teen barabar hits. Pehli awaaz saath. Agla order daaya, baaya, daaya hai. Phir next round dono ek saath.", "Fit two even left-hand attacks and three even right-hand attacks into the same span. Start together, then play right, left, right before the next shared start."),
    words("Do beats ki jagah ko chhe barabar parts samjho. Left parts ek aur chaar par, right parts ek, teen aur paanch par.", "Divide the span into six parts. The left hand strikes on one and four. The right strikes on one, three and five."), 57,
    [pair(48, 5, 60, 1, 2 / 3), tone(64, 3, 1 / 3), tone(55, 1, 1 / 3, "left"), tone(67, 5, 2 / 3), pair(48, 5, 60, 1, 2 / 3), tone(65, 4, 1 / 3), tone(55, 1, 1 / 3, "left"), tone(67, 5, 2 / 3), pair(48, 5, 60, 1, 3)]),
  lesson("three-against-four", "advanced", "reading", words("Dono haath: teen ke saamne chaar", "Play three against four"),
    words("Chaar-beat ke span mein daaya chaar evenly spaced notes bajaye aur baaya teen. Pehla hit saath hai. Baad ke hits ek doosre ke beech aate hain.", "Fit four evenly spaced right-hand notes and three evenly spaced left-hand notes into a four-beat span. Land together at the start, then interleave the attacks."),
    words("Baaya teen hits ko jagah do. Right ki positions zero, ek, do, teen hain. Left zero, ek aur ek tihai, do aur do tihai par hai.", "Think of right-hand attacks at zero, one, two and three. Place the left at zero, one and a third, and two and two thirds."), 54,
    [pair(48, 5, 60, 1), tone(62, 2, 1 / 3), tone(52, 3, 2 / 3, "left"), tone(64, 3, 2 / 3), tone(55, 1, 1 / 3, "left"), tone(67, 5), pair(48, 5, 60, 1), tone(62, 2, 1 / 3), tone(52, 3, 2 / 3, "left"), tone(65, 4, 2 / 3), tone(55, 1, 1 / 3, "left"), tone(64, 3), pair(48, 5, 60, 1, 3)]),
  lesson("phrasing-over-bar-line", "advanced", "expression", words("Bar line ke paar phrase", "Carry a phrase across the bar line"),
    words("Har bar ki pehli beat par rukna zaroori nahi. Is dhun ka goal agle bar ke doosre note par hai. Neeche bass bar dikhata hai par upar ki line bolti rehti hai.", "A bar line is not always the end of a phrase. Aim this melody toward a later note in the next bar, while the bass quietly marks where the new bar starts."),
    words("Melody gungunao aur uski natural saans dhoondho. Phir bass ko us line ke neeche baar-baar halki awaaz mein jodo.", "Hum the phrase to find where it needs a breath. Then fit the bass underneath without interrupting the line."), 67,
    [pair(48, 5, 60, 1), tone(62, 2), tone(64, 3, .5), tone(65, 1, .5), tone(67, 2), pair(55, 1, 69, 3), tone(72, 5, 2), tone(71, 4), pair(48, 5, 72, 5, 3)]),
  lesson("d-dorian-colour", "advanced", "style", words("D Dorian ka chhatha note", "Hear the sixth in D Dorian"),
    words("D se D tak sirf safed keys bajao. D natural minor mein B flat hota hai, lekin Dorian mein B natural. Bass D par rakhkar dono rang compare karo.", "Play from D to D on white keys. D natural minor has B flat, but Dorian uses B natural. Keep D in the bass while comparing the two colours."),
    words("B natural par thodi der rukkar suno. Usse D ka centre nahi badalta, bas mode ka rang alag hota hai.", "Pause on B natural while keeping D in mind as the tonal centre."), 65,
    [pair(50, 5, 62, 1), ...phrase([[64, 2, .5], [65, 3, .5], [67, 1, .5], [69, 2, .5], [70, 3], [69, 2]]), pair(50, 5, 62, 1), ...phrase([[64, 2, .5], [65, 3, .5], [67, 1, .5], [69, 2, .5], [71, 3], [72, 4], [74, 5, 2]])]),
  lesson("g-mixolydian-colour", "advanced", "style", words("G Mixolydian ka flat saat", "Hear the flat seventh in G Mixolydian"),
    words("G major mein F sharp rehta hai. G Mixolydian mein uski jagah F natural. Pehle G ko ghar banao, phir F natural ko usi bass par suno.", "G major uses F sharp. G Mixolydian uses F natural. Establish G as home and hear the F natural against that tonal centre."),
    words("Is phrase mein F se seedha G bajao. Chhote aur bade step ka farq sunne ke liye pehle F sharp se G try karo.", "Compare F-to-G with F-sharp-to-G. Hear the wider step in the modal phrase."), 67,
    [pair(43, 5, 67, 1), tone(78, 4), tone(79, 5), pair(43, 5, 67, 1), ...phrase([[69, 2, .5], [71, 3, .5], [72, 1, .5], [74, 2, .5], [76, 3], [77, 4], [79, 5, 3]])]),
  lesson("c-blues-scale-phrase", "advanced", "style", words("C blues ka sawaal aur jawaab", "Make a call and answer in C blues"),
    words("C blues scale mein C, E flat, F, G flat, G aur B flat hain. G flat ko chhota passing note rakho. Pehle sawaal upar jaayega, phir jawaab C par lautega.", "The C blues scale contains C, E flat, F, G flat, G and B flat. Use G flat as a passing colour. Answer the ascending call with a phrase that returns to C."),
    words("G flat ko thoda paas se G par le jao. Dono phrases ke beech ki khaali beat suno.", "Move smoothly through G flat into G. Hear the rest between the call and the answer."), 69,
    [pair(48, 5, 60, 1), ...phrase([[63, 2, .5], [65, 1, .5], [66, 3, .5], [67, 1, .5], [70, 3]]), rest(1), ...phrase([[67, 1, .5], [66, 3, .5], [65, 1], [63, 2]]), pair(48, 5, 60, 1, 3)]),
  lesson("swing-eighths", "advanced", "style", words("Swing ka lamba-chhota feel", "Swing a pair of eighth notes"),
    words("Slow swing mein har beat ke do notes ko approximate do hissa aur ek hissa socho. Pehla lamba, doosra chhota. Bass ki beat steady rehti hai.", "For slow swing, give the first eighth note roughly two thirds of the beat and the second one third. Let the bass keep a steady pulse."),
    words("Yeh practice ratio hai. Real swing ka exact feel speed aur style ke saath badal sakta hai.", "Use this ratio as a starting point. The exact feel changes with tempo and style."), 71,
    [pair(48, 5, 60, 1, 2 / 3), tone(63, 2, 1 / 3), pair(55, 1, 65, 1, 2 / 3), tone(66, 3, 1 / 3), pair(48, 5, 67, 1, 2 / 3), tone(70, 3, 1 / 3), pair(55, 1, 67, 1, 2 / 3), tone(63, 2, 1 / 3), pair(48, 5, 60, 1, 3)]),
  lesson("walking-bass-c", "advanced", "style", words("Walking bass mein agla chord", "Walk the bass to the next chord"),
    words("Baaya har beat par ek note bajayega. C se F pahunchne ke ek beat pehle E bajao, taaki F tak ek chhota kadam rahe. Daaya chord sirf kuch beats par dega.", "Move the bass once per beat. Place E just before F so the line walks into the next chord by a half step. Add occasional right-hand chord attacks above it."),
    words("Baayein ki line ko apni chhoti melody samjho. Upar ki harmony bass ko rukne par majboor na kare.", "Think of the bass as its own tune. Keep it moving through the right-hand chord changes."), 68,
    [both([[48, 5]], [[64, 1], [67, 3]], 1), tone(52, 3, 1, "left"), tone(55, 1, 1, "left"), tone(52, 3, 1, "left"), both([[53, 2]], [[65, 2], [69, 5]], 1), tone(57, 1, 1, "left"), tone(60, 1, 1, "left"), tone(54, 2, 1, "left"), both([[55, 1]], [[65, 1], [71, 5]], 1), tone(53, 2, 1, "left"), tone(52, 3, 1, "left"), tone(47, 5, 1, "left"), both([[48, 5]], [[64, 1], [67, 3]], 3)]),
  lesson("left-hand-stride", "advanced", "style", words("Stride: bass se chord tak leap", "Learn a stride left-hand pattern"),
    words("Stride mein baaya low bass aur upar ke chord ko baari-baari bajata hai. Neeche C do, phir upar E teen aur G teen. Daaya halka offbeat jawaab dega.", "In stride, alternate a low bass note with a higher left-hand chord. Play C two, then E three and G three. Add a short right-hand answer above it."),
    words("Har leap ke baad kalai ko relax karo. Pehle sirf bass aur chord ki do jagahon par nazar jamao.", "Relax the wrist after each leap. Master the two left-hand landing spots before adding the right-hand rhythm."), 58,
    [tone(36, 5, 1, "left"), both([[52, 3], [55, 1]], [[64, 1], [67, 3]]), tone(43, 5, 1, "left"), both([[53, 3], [59, 1]], [[65, 1], [71, 5]]), tone(36, 5, 1, "left"), both([[52, 3], [55, 1]], [[64, 1], [67, 3]]), tone(43, 5, 1, "left"), both([[53, 3], [59, 1]], [[65, 1], [71, 5]]), both([[36, 5]], [[64, 1], [72, 5]], 3)]),
  lesson("jazz-two-five-one", "advanced", "chords", words("Jazz ka do, paanch, ek", "Play a jazz two-five-one"),
    words("C major mein two-five-one ka matlab D minor seven, G seven, C major seven. Baaya unke roots bajayega. Daayein mein F se E aur C se B ki chhoti movement dhyaan se suno.", "In C major, a two-five-one moves through D minor seven, G seven and C major seven. Play the roots on the left and listen for the right-hand steps from F to E and C to B."),
    words("Pehle daayein ki chord shapes mein sabse neeche wali awaaz hi suno. Phir baayein bass jodkar progression ko feel karo.", "Listen to the lowest note of each right-hand shape before adding the bass roots."), 65,
    [both([[50, 3]], [[60, 1], [65, 3], [69, 5]], 2), both([[43, 5]], [[59, 1], [65, 3], [67, 5]], 2), both([[48, 2]], [[59, 1], [64, 3], [67, 5]], 4), both([[50, 3]], [[60, 1], [65, 3], [69, 5]], 2), both([[43, 5]], [[59, 1], [65, 3], [67, 5]], 2), both([[48, 2]], [[59, 1], [64, 3], [67, 5]], 4)]),
  lesson("secondary-dominant", "advanced", "chords", words("G tak D seven ka raasta", "Use a secondary dominant"),
    words("C mein G seven se C par lautna aata hai. Usse pehle D seven bajao, jo G ko temporarily ghar jaisa bana deta hai. D seven mein F sharp se G ki taraf khinchav suno.", "In C, G seven leads to C. Play D seven first to aim temporarily at G. Listen to how the F sharp in D seven pulls up toward G."),
    words("Baayein bass ke steps ko pehle bolo: D, G, C. Upar F sharp ko dhyaan se dhoondho.", "Name the bass motion D, G, C, and locate F sharp in the first upper shape before playing all three chords."), 60,
    [both([[50, 3]], [[60, 1], [66, 4], [69, 5]], 2), both([[43, 5]], [[59, 1], [65, 3], [67, 5]], 2), both([[48, 2]], [[60, 1], [64, 3], [67, 5]], 3), both([[50, 3]], [[60, 1], [66, 4], [69, 5]], 2), both([[43, 5]], [[59, 1], [65, 3], [67, 5]], 2), both([[48, 2]], [[60, 1], [64, 3], [67, 5]], 3)]),
  lesson("tritone-substitution", "advanced", "chords", words("G seven ki jagah D flat seven", "Try a tritone substitution"),
    words("G seven ki F aur B awaaz D flat seven mein bhi milti hai, jahan B ko C flat kaha jaata hai. Baaya G se C jump karta hai, ya D flat se C aadha kadam neeche aata hai.", "G seven and D-flat seven share the tones F and B, with B spelled C flat in the second chord. Compare a G-to-C bass leap with the D-flat-to-C half step."),
    words("Dono dominant shapes ke baad wohi C chord bajao. Sirf bass aur ek upar ki awaaz ka farq pehchano.", "Resolve each dominant shape to the same C chord. Listen for the changed bass and upper colour."), 60,
    [both([[43, 5]], [[59, 1], [65, 3], [67, 5]], 2), both([[48, 2]], [[60, 1], [64, 3], [67, 5]], 2), both([[49, 3]], [[59, 1], [65, 3], [68, 5]], 2), both([[48, 4]], [[60, 1], [64, 3], [67, 5]], 4)]),
  lesson("cycle-fifths-voice-leading", "advanced", "chords", words("Fifths: A, D, G, C", "Connect chords around the circle of fifths"),
    words("Bass A, D, G, C ke roots par chalega. Upar ki chord notes mein sirf jitna zaroori hai utna move karo. Isi tarah jazz aur classical progressions mein strong direction banti hai.", "Move the bass through A, D, G and C. Keep the upper harmony close between chords. Small upper motions over this root cycle create a strong sense of direction."),
    words("Pehle bass roots, phir chord shapes, phir dono saath. Teesri bar sirf daayein ki upar waali awaaz suno.", "Practise the roots first, then the chord shapes, then both. On a final pass, listen only for the top voice."), 64,
    [both([[45, 5]], [[60, 1], [64, 3], [67, 5]], 2), both([[50, 2]], [[60, 1], [65, 3], [69, 5]], 2), both([[43, 5]], [[59, 1], [65, 3], [67, 5]], 2), both([[48, 2]], [[59, 1], [64, 3], [67, 5]], 4)]),
  lesson("minor-two-five-one", "advanced", "chords", words("A minor ka do, paanch, ek", "Play a minor two-five-one"),
    words("A minor mein B half-diminished, E seven aur A minor bajao. B chord ka F natural yaad rakho. E seven ke G sharp ko A par resolve karte suno.", "In A minor, play B half-diminished, E seven and A minor. Keep F natural in the B chord, then hear G sharp in the E seven resolve into A."),
    words("Daayein pehle G sharp aur A ko alag suno. Bass ka B, E, A pattern uske neeche jodo.", "Hear G sharp into A on its own, then support the resolution with the B, E, A bass motion."), 61,
    [both([[47, 5]], [[57, 1], [62, 3], [65, 5]], 2), both([[52, 2]], [[56, 1], [62, 3], [64, 5]], 2), both([[45, 5]], [[57, 1], [60, 3], [64, 5]], 4), both([[47, 5]], [[57, 1], [62, 3], [65, 5]], 2), both([[52, 2]], [[56, 1], [62, 3], [64, 5]], 2), both([[45, 5]], [[57, 1], [60, 3], [64, 5]], 4)]),
  lesson("pentatonic-variations", "advanced", "style", words("Paanch notes, teen alag phrases", "Make variations with a pentatonic scale"),
    words("C major pentatonic mein C, D, E, G aur A hain. Pehla phrase seedha hai. Doosre mein wohi shape ulatkar, aur teesre mein alag rhythm se bajao.", "C major pentatonic uses C, D, E, G and A. Play the first phrase plainly, reverse the idea in the second and change the rhythm in the third."),
    words("Exercise ke baad Free Play mein isi paanch notes se apni line banao. Pehle teen notes ka motif sochna kaafi hai.", "After the exercise, use the same five notes to make your own line in Free Play. Begin with a three-note idea."), 70,
    [pair(48, 5, 60, 1), ...phrase([[62, 2], [64, 3], [67, 1]]), pair(48, 5, 69, 2), ...phrase([[67, 1], [64, 3], [62, 2]]), pair(48, 5, 60, 1, .5), ...phrase([[64, 3, .5], [69, 2, 1.5], [67, 1, .5], [64, 3, .5], [62, 2, .5]]), pair(48, 5, 60, 1, 3)]),
];

const capstones = [
  lesson("capstone-morning-study", "advanced", "repertoire", words("Final study: Subah ki khidki", "Final study: Morning Window"),
    words("Is original study ka left-hand pattern Alberti bass hai. Daaya haath short phrases banata hai. C se F, phir G se C ki waapsi ko dikhana hai. Pehle har bar alag bajao.", "This original study puts a breathing right-hand line over Alberti bass. Shape its move from C to F and its return through G. Practise one bar at a time before connecting the piece."),
    words("Bass ke chaar notes even aur halki awaaz mein rakho. Daayein ka high C phrase ka peak hai. Aakhri chord ko shanti se sunne do.", "Keep the four-note bass figure even and light. Let the high C be the melodic peak, then listen through the final chord."), 65,
    [pair(48, 5, 60, 1, .5), tone(55, 1, .5, "left"), pair(52, 3, 64, 3, .5), tone(55, 1, .5, "left"), pair(48, 5, 67, 5, .5), tone(55, 1, .5, "left"), pair(52, 3, 64, 3, .5), tone(55, 1, .5, "left"),
      pair(41, 5, 65, 1, .5), tone(48, 1, .5, "left"), pair(45, 3, 69, 3, .5), tone(48, 1, .5, "left"), pair(41, 5, 72, 5, .5), tone(48, 1, .5, "left"), pair(45, 3, 69, 3, .5), tone(48, 1, .5, "left"),
      pair(43, 5, 67, 2, .5), tone(50, 1, .5, "left"), pair(47, 3, 71, 4, .5), tone(50, 1, .5, "left"), pair(43, 5, 69, 3, .5), tone(50, 1, .5, "left"), pair(47, 3, 65, 1, .5), tone(50, 1, .5, "left"),
      both([[48, 5]], [[64, 1], [67, 2], [72, 5]], 4)]),
  lesson("capstone-blue-train", "advanced", "repertoire", words("Final study: Raat ki rail", "Final study: Night Train Blues"),
    words("Is original twelve-bar blues mein C, F aur G seven ki twelve-bar form suno. Baaya root batata hai, daaya blue phrases aur chord answers deta hai. Har bar ke chaar counts chalte rehne chahiye.", "This original twelve-bar blues uses C, F and G seven in its twelve-bar form. The bass locates the harmony, while the right hand trades blues phrases and chord answers. Keep four counts in every bar."),
    words("Bars ek se chaar, paanch se aath, aur nau se baarah alag rehearse karo. Phir turnaround se pehle saans lo aur C par land karo.", "Practise bars one to four, five to eight and nine to twelve as groups. Breathe through the turnaround and land on C."), 69,
    [pair(48, 5, 60, 1, 1), tone(63, 2, .5), tone(65, 1, .5), tone(66, 3, .5), tone(67, 1, .5), tone(70, 3, 1),
      both([[48, 5]], [[64, 1], [70, 5]], 2), rest(1), tone(67, 3),
      pair(48, 5, 60, 1, 1), tone(63, 2, .5), tone(65, 1, .5), tone(67, 2), tone(63, 1),
      both([[48, 5]], [[64, 1], [70, 5]], 3), rest(1),
      pair(53, 2, 65, 1, 1), tone(68, 2, .5), tone(70, 3, .5), tone(71, 1, .5), tone(72, 2, .5), tone(75, 3),
      both([[53, 2]], [[63, 1], [69, 5]], 2), rest(1), tone(72, 3),
      pair(48, 5, 67, 1), tone(70, 3, .5), tone(67, 1, .5), tone(65, 3), tone(63, 2),
      both([[48, 5]], [[64, 1], [70, 5]], 3), rest(1),
      both([[55, 1]], [[65, 1], [71, 5]], 2), tone(67, 2), tone(65, 1),
      both([[53, 2]], [[63, 1], [69, 5]], 2), tone(65, 2), tone(63, 1),
      pair(48, 5, 60, 1), tone(63, 2, .5), tone(65, 1, .5), tone(67, 2), tone(70, 4),
      both([[55, 1]], [[65, 1], [71, 5]], 2), both([[48, 5]], [[64, 1], [72, 5]], 2)]),
  lesson("capstone-three-textures", "advanced", "repertoire", words("Final piece: Ek dhun, teen rang", "Final piece: One Tune, Three Textures"),
    words("Is original piece mein pehle dhun alag, phir bass ke saath, phir chords ke upar hai. Har baar tune ki pehchaan wahi rahe. Aakhri bars mein D minor seven se G seven hote hue C par aao.", "This original piece presents its tune alone, then with bass, then with chords. Keep the tune recognizable as the texture changes. Close with D minor seven, G seven and C."),
    words("Har version record karke suno. Top melody saaf hai ya andar ki chord notes usse daba rahi hain? Bass ko halka bana kar phir try karo.", "Record a practice take and listen back. Is the melody clear over the inner notes? Try again with less weight in the bass and chord voices."), 63,
    [...phrase([[60, 1], [64, 2], [67, 4], [69, 5], [67, 4], [64, 2], [62, 1], [60, 1, 2]]),
      pair(48, 5, 60, 1), tone(64, 2), pair(48, 5, 67, 4), tone(69, 5), pair(53, 2, 67, 4), tone(64, 2), pair(55, 1, 62, 1), pair(48, 5, 60, 1, 2),
      both([[48, 5]], [[55, 1], [60, 3]], 1), both([[48, 5]], [[60, 1], [64, 3]], 1), both([[48, 5]], [[60, 1], [64, 3], [67, 5]], 1), both([[53, 2]], [[60, 1], [65, 3], [69, 5]], 1),
      both([[50, 3]], [[60, 1], [65, 3], [69, 5]], 2), both([[43, 5]], [[59, 1], [65, 3], [67, 5]], 2), both([[48, 5]], [[60, 1], [64, 3], [67, 5]], 4)]),
];

const advancedNarration = {
  "chromatic-hands-together": "क्रोमैटिक स्केल में ऑक्टेव की हर की बजती है। काली की पर आम तौर पर उँगली तीन रखो। ई से एफ़, और बी से सी, दो सफ़ेद कीज़ साथ आती हैं। उनके लिए अँगूठा और उँगली दो इस्तेमाल करो।",
  "arpeggio-across-registers": "सी मेजर का टूटा हुआ कॉर्ड दोनों हाथों से दो ऑक्टेव तक ले जाओ। दायाँ अँगूठा बीच वाले सी पर आएगा। बायाँ अँगूठा अपने बीच वाले सी पर आएगा, फिर उँगली चार ई पर जाएगी।",
  "two-against-three": "एक ही समय में बायाँ हाथ दो बराबर हिट और दायाँ हाथ तीन बराबर हिट बजाता है। पहला हिट साथ। उसके बाद दायाँ, बायाँ, दायाँ। फिर दोनों साथ।",
  "three-against-four": "चार बीट की जगह में दायाँ हाथ चार बार बजाता है। उतनी ही जगह में बायाँ हाथ तीन बार। दोनों पहली आवाज़ साथ निकालते हैं। उसके बाद की आवाज़ें एक दूसरे के बीच आती हैं।",
  "jazz-two-five-one": "सी मेजर में टू फ़ाइव वन का मतलब है, डी माइनर सेवन, जी सेवन, और सी मेजर सेवन। बायाँ हाथ नीचे के रूट बजाएगा। दाएँ हाथ में एफ़ से ई और सी से बी की छोटी चाल सुनो।",
  "tritone-substitution": "जी सेवन की दो आवाज़ें, एफ़ और बी, डी फ़्लैट सेवन में भी सुनाई देती हैं। दूसरे कॉर्ड में बी का नाम सी फ़्लैट है। दोनों को सी पर ले जाकर नीचे की आवाज़ का फ़र्क सुनो।",
  "swing-eighths": "धीमे स्विंग में पहली आवाज़ ज़रा लंबी, और दूसरी छोटी। पहली को बीट का लगभग दो तिहाई वक़्त दो। दूसरे को एक तिहाई। नीचे का बेस बराबर चलता रहे।",
  "capstone-morning-study": "इस पीस में बायाँ हाथ अल्बर्टी बेस बजाता है और दायाँ हाथ धुन। सी से एफ़ जाओ, फिर जी के रास्ते सी पर लौटो। हर भाग को अलग सीखो और बेस की आवाज़ धुन से हल्की रखो।",
  "capstone-blue-train": "यह बारह बार का ब्लूज़ है। नीचे का बेस सी, एफ़ और जी की जगह बताता है। ऊपर धुन और कॉर्ड एक दूसरे को जवाब देते हैं। हर बार में चार की गिनती बराबर रखो।",
  "capstone-three-textures": "पहले धुन अकेली है। फिर उसके साथ बेस जुड़ता है। फिर पूरे कॉर्ड आते हैं। तीनों बार धुन साफ़ सुनाई देनी चाहिए। आख़िर में डी माइनर सेवन, जी सेवन और सी बजाओ।",
};

export const PIANO_COURSE = [
  ...beginner,
  ...intermediate,
  ...["c", "g", "d", "a", "e", "b"].map(doubleOctaveScale),
  ...advancedStudies,
  ...capstones
].map(item => {
  const hi = foundationNarration[item.id] ?? advancedNarration[item.id];
  return hi ? { ...item, spoken: { hi } } : item;
});
