export const TUNING = Object.freeze([40, 45, 50, 55, 59, 64]);

export const CHORDS = Object.freeze(Object.fromEntries(Object.entries({
  Em: [0, 2, 2, 0, 0, 0], Am: [-1, 0, 2, 2, 1, 0], C: [-1, 3, 2, 0, 1, 0],
  G: [3, 2, 0, 0, 0, 3], D: [-1, -1, 0, 2, 3, 2], E: [0, 2, 2, 1, 0, 0],
  A: [-1, 0, 2, 2, 2, 0], Dm: [-1, -1, 0, 2, 3, 1], E7: [0, 2, 0, 1, 0, 0],
  A7: [-1, 0, 2, 0, 2, 0], D7: [-1, -1, 0, 2, 1, 2], G7: [3, 2, 0, 0, 0, 1],
  Cmaj7: [-1, 3, 2, 0, 0, 0], Am7: [-1, 0, 2, 0, 1, 0], Em7: [0, 2, 0, 0, 0, 0],
  Dsus2: [-1, -1, 0, 2, 3, 0], Dsus4: [-1, -1, 0, 2, 3, 3], Asus2: [-1, 0, 2, 2, 0, 0],
  F: [1, 3, 3, 2, 1, 1], GBarre: [3, 5, 5, 4, 3, 3], ABarre: [5, 7, 7, 6, 5, 5],
  Fm: [1, 3, 3, 1, 1, 1], Gm: [3, 5, 5, 3, 3, 3], Bm: [-1, 2, 4, 4, 3, 2],
  B: [-1, 2, 4, 4, 4, 2], Cm: [-1, 3, 5, 5, 4, 3],
  E5: [0, 2, 2, -1, -1, -1], G5: [3, 5, 5, -1, -1, -1], A5: [5, 7, 7, -1, -1, -1],
  C5: [-1, 3, 5, 5, -1, -1], D5: [-1, 5, 7, 7, -1, -1], B5: [-1, 2, 4, 4, -1, -1],
  CTriad: [-1, -1, -1, 5, 5, 3], CFirst: [-1, -1, -1, 9, 8, 8],
  CSecond: [-1, -1, -1, 0, 1, 0], GTriad: [-1, -1, -1, 0, 0, 3],
  GTriadFirst: [-1, -1, -1, 4, 3, 3], FTriad: [-1, -1, -1, 2, 1, 1],
  AmTriad: [-1, -1, -1, 2, 1, 0], DmTriad: [-1, -1, -1, 7, 6, 5],
  Cmaj7Shell: [-1, 3, -1, 4, 5, -1], Dm7Shell: [-1, 5, -1, 5, 6, -1],
  G7Shell: [3, -1, 3, 4, -1, -1], A7Shell: [5, -1, 5, 6, -1, -1],
  D7Shell: [-1, 5, -1, 5, 7, -1], E7Shell: [-1, 7, -1, 7, 9, -1]
}).map(([name, frets]) => [name, Object.freeze(frets)])));

const chordLabels = { GBarre: "G (barre)", ABarre: "A (barre)", CTriad: "C triad", CFirst: "C/E", CSecond: "C/G",
  GTriad: "G triad", GTriadFirst: "G/B", FTriad: "F triad", AmTriad: "Am triad", DmTriad: "Dm triad",
  Cmaj7Shell: "Cmaj7 shell", Dm7Shell: "Dm7 shell", G7Shell: "G7 shell", A7Shell: "A7 shell",
  D7Shell: "D7 shell", E7Shell: "E7 shell" };

const p = (string, ...frets) => frets.map(fret => ({ string, fret }));
const line = (...groups) => groups.flat();
const n = (title, explain, tip, notes, bpm = 62, pattern, meter) =>
  ({ title, explain, tip, values: notes, bpm, pattern, meter, kind: "line" });
const c = (title, explain, tip, shapes, bpm = 60, pattern, meter) =>
  ({ title, explain, tip, values: shapes, bpm, pattern, meter, kind: "strum" });
const a = (title, explain, tip, shapes, order, bpm = 60, pattern, meter) =>
  ({ title, explain, tip, values: shapes, order, bpm, pattern, meter, kind: "arpeggio" });
const module = (title, level, description, topics) => ({ title, level, description, topics });
const R = {
  quarters: [1, 1, 1, 1],
  halves: [2, 2, 2, 2],
  pairs: [0.5, 0.5, 1, 1],
  silence: [1, 2, 1, 2],
  eighths: [0.5, 0.5, 0.5, 0.5],
  offbeat: [0.5, 1, 1, 1.5],
  dotted: [0.75, 0.25, 0.75, 0.25],
  swing: [2 / 3, 1 / 3, 2 / 3, 1 / 3],
  triplets: [1 / 3, 1 / 3, 1 / 3],
  gallop: [0.5, 0.25, 0.25],
  push: [1, 1, 0.5, 1.5],
  waltz: [1, 1, 1],
  sixEight: [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
  five: [1, 1, 1, 1, 1]
};
const low = p(0, 0);
const e = p(5, 0);
const openAll = line(...Array.from({ length: 6 }, (_, index) => p(index, 0)));
const eMinor = line(p(0, 0, 2, 3), p(1, 0, 2, 3), p(2, 0, 2));
const eMinorPenta = line(p(0, 0, 3), p(1, 0, 2), p(2, 0, 2));
const aMinorPenta = line(p(0, 5, 8), p(1, 5, 7), p(2, 5, 7), p(3, 5, 7), p(4, 5, 8), p(5, 5, 8));
const majorC = line(p(1, 3), p(2, 0, 2, 3), p(3, 0, 2), p(4, 0, 1));
const majorG = line(p(0, 3), p(1, 0, 2, 3), p(2, 0, 2, 4), p(3, 0));
const majorD = line(p(2, 0, 2, 4), p(3, 0, 2), p(4, 0, 2, 3));
const dDorian = line(p(2, 0, 2, 3), p(3, 0, 2), p(4, 0, 1, 3));
const bluesA = line(p(0, 5, 8), p(1, 5, 6, 7), p(2, 5, 7));

const modules = [
  module("Pehli taar aur pehla sur", "Beginner", "Open strings, moti-patli taar aur pehli fretted notes.", [
    n("Pehli baar low E", "Guitar ki sabse moti taar low E hai. Jab koi fret hold nahi hota, use open string bolte hain.", "Abhi sirf low E bajao. Ungli ko string par tikana zaroori nahi, ek sweep kaafi hai.", p(0, 0, 0, 0, 0), 50),
    n("Patli high e", "Low E aur high e ka naam E hai, par high e ki awaaz zyada patli aur oonchi hai.", "Sabse patli line tak jao. Neeche wali high e ko moti E samajhkar mat bajao.", p(5, 0, 0, 0, 0), 50),
    n("Moti E aur patli e ka jawab", "Ek neeche sur aur ek upar sur suno. Dono E hain aur inke beech do octaves hain.", "Pluck se pehle apni ungli sahi string ki taraf le jao.", line(low, e, low, e), 52),
    n("A aur D dhoondho", "Low E ke baad A, phir D aata hai. Sirf in do open strings ko sunna seekho.", "D par jaate waqt A se ungli uthao taaki extra note na baje.", line(p(1, 0, 0), p(2, 0, 0), p(1, 0)), 52),
    n("G aur B ka farq", "D ke baad G aur B hain. In dono ko alag sunke strings ka order yaad karo.", "Galat taar baje toh turant next pluck se pehle sahi line dekho.", line(p(3, 0), p(4, 0), p(3, 0), p(4, 0, 0)), 54),
    n("E A D G B e yaad karo", "Moti se patli taar tak standard tuning E A D G B e hai. Guitar pe low E string 6 aur high e string 1 hai.", "Bajate waqt saath mein sur ka naam bolo.", openAll, 54),
    n("Ulti taraf se open strings", "Ab high e se low E tak wapas aao. Sur dheere dheere neeche jaayenge.", "Wapas aate hue B aur G ka order check karo.", [...openAll].reverse(), 54),
    n("Pehla fret", "Fret 0 open hai. Fret 1 wahi taar ek semitone oonchi karta hai. High e ke fret 1 ka sur F hai.", "Pehle fret select karo, phir usi taar ko pluck karo.", p(5, 0, 1, 0, 1), 52),
    n("Open se fret 2", "B string par open B hai. Fret 2 par C♯ milta hai. Ye do semitones ka jump hai.", "Taar wahi rehni chahiye. Bas fret 0 se 2 par badlega.", p(4, 0, 2, 2, 0, 2), 54),
    n("Open strings ka chhota riff", "Ab kuch open strings milakar apna pehla riff bajao. Har note ko poora suno.", "B se high e ki taraf jaate hue G ko extra pluck mat karo.", line(p(0, 0), p(2, 0), p(3, 0), p(4, 0), p(5, 0), p(3, 0)), 56)
  ]),
  module("Fretboard par pehle kadam", "Beginner", "Finger numbers, saaf fretting aur taar badalne ki aadat.", [
    n("Index se fret 1", "Asli guitar mein index finger ko finger 1 bolte hain. Fret 1 par note ko fret wire ke thoda pehle pakdo.", "Virtual lab fret number check karta hai. Asli taar par bas utna pressure do jitna clear note ke liye chahiye.", p(5, 1, 0, 1, 1, 0), 55),
    n("Finger 1 aur 2", "Index se fret 1 aur middle finger se fret 2. Har fret badalne se pitch ek step upar jaati hai.", "Fret badalne se pehle pluck mat karo.", p(5, 1, 2, 1, 2, 0), 56),
    n("Ring wali ungli", "Ring finger ko finger 3 bolte hain. Ek position mein fret 1, 2 aur 3 ko alag fingers se try karo.", "Kohni aur ungli ko relaxed rakho. Door ki taar pakadne ke liye zor mat do.", p(4, 1, 2, 3, 2, 1), 57),
    n("Pinky ka chhota step", "Pinky finger 4 hai. Awaaz dheemi ho toh pehle dheere practice karo.", "Fret 4 ke baad fret 3 par rukkar suno, phir pinky wapas lao.", p(3, 2, 3, 4, 3, 2, 4), 56),
    n("Chaar-fret ladder", "1–2–3–4 ka pattern chromatic hai. Har step ek semitone hai.", "Chaar notes ko ek jaisi speed aur awaaz mein bajao.", p(5, 1, 2, 3, 4, 4, 3, 2, 1), 58),
    n("Do taaron ki ladder", "Wahi 1–2–3–4 pattern B aur high e dono par try karo. Hand shape same reh sakti hai.", "String badalne par pehle fingertip ki line check karo.", line(p(4, 1, 2, 3, 4), p(5, 1, 2, 3, 4)), 58),
    n("Same fret, nayi taar", "Fret 2 ko rakhkar A, D aur G taar badlo. Taar badalne se note bhi badalta hai.", "Ekdum paas wali string ko target karo. A se G seedha jump mat karo jab tak tab na kahe.", line(p(1, 2), p(2, 2), p(3, 2), p(2, 2), p(1, 2)), 60),
    n("Ek taar skip karo", "A se G par jaate hue beech ki D taar ko skip karo. Pehle dheere direction plan karo.", "Galti se D baje toh pluck ka raasta chhota karo, phir try karo.", line(p(1, 0), p(3, 2), p(1, 2), p(3, 0), p(1, 0)), 58),
    n("Fret 5 par nayi position", "Hand ko fret 5 ke paas le jao. Wahan se fret 5–6–7 ko ek naye starting point ki tarah dekho.", "Asli guitar par poora hand shift karo. Ungli ko kheenchkar fret 7 tak mat le jao.", p(5, 5, 6, 7, 6, 5, 7), 60),
    n("Wahi E do jagah", "High e open aur B string fret 5 ek hi pitch E4 dete hain. Note same hai, taar ka feel alag.", "Pehle dono suno, phir tab ke hisaab se exact string bajao.", line(p(5, 0), p(4, 5), p(5, 0), p(4, 5), p(5, 2)), 60)
  ]),
  module("Beat, silence aur groove", "Beginner", "Metronome, note ki length, offbeats aur count karna.", [
    n("Har click par ek note", "Beat ek steady pulse hai. Quarter note ko yahan ek beat ginte hain. Metronome ke saath 1-2-3-4 bolo.", "Click se race mat lagao. Early mile toh click thoda aur suno.", p(0, 0, 0, 0, 0), 55, R.quarters),
    n("Do beat tak ring", "Half note do beats ka hota hai. Ek baar pluck karo aur agle click par naya note mat bajao.", "Awaaz ko khatam karne ki jaldi mat karo. Do counts mehsoos karo.", line(p(0, 0), p(1, 0), p(2, 0), p(1, 0)), 56, R.halves),
    n("Khali beat ko chhodo", "Rest ka matlab jaanbujhkar chup rehna. Metronome phir bhi chalta rahega.", "Rest par haath ready rakh sakte ho. Galti se string cross mat karo.", line(p(1, 0, 2), p(2, 0, 2), p(1, 0)), 56, R.silence),
    n("1 aur 2 aur", "Har beat ko do equal parts mein baanto. 1 ke baad ‘aur’ par bhi note aa sakta hai.", "Pehle bolkar count karo, phir pluck karo.", p(2, 0, 0, 2, 2, 4, 4), 55, R.eighths),
    n("Quarter aur eighth mix", "Do half-beat notes milkar ek beat lete hain. Is drill mein chhote aur bade gaps dono hain.", "Fast pair ke baad agle beat tak rukna hai.", p(3, 0, 2, 0, 2, 4, 2), 58, R.pairs),
    n("Beat ke beech par shuru", "Offbeat do main clicks ke beech aata hai. Pehli note ke baad pattern ‘aur’ par khiskega.", "Foot se main beat feel karo. Finger ko uske beech mein land karna hai.", line(p(0, 0, 3), p(1, 0, 2), p(0, 0)), 58, R.offbeat),
    n("Teen beats ka round", "3/4 feel mein 1-2-3 repeat hota hai. Beat 1 par thoda weight rakho.", "Chautha beat dhoondhne ki aadat chhodo. Count 3 ke baad seedha 1.", line(p(1, 3), p(2, 2), p(3, 0), p(1, 3), p(3, 0), p(2, 2)), 60, R.waltz, "3/4"),
    n("6/8 ka jhoola", "Chhe eighth notes ko 1-2-3 aur 4-5-6 mein feel karo. Zor 1 aur 4 par.", "Dono groups ko ek smooth jhoola banao. Har note ko alag jhatka mat do.", p(4, 1, 3, 1, 0, 1, 3), 58, R.sixEight, "6/8"),
    n("Beat 4 ke baad pickup", "Pickup agle phrase se pehle aane wali chhoti note hai. Iska kaam next beat 1 tak le jaana hai.", "Chhoti note ko jaldi kha mat jao. Next beat ka intezaar karo.", line(p(2, 0, 2), p(3, 0, 2), p(2, 0, 2)), 58, [1, 1, 1.5, 0.5]),
    n("Beat ki mini performance", "Open aur fretted notes ko steady rhythm mein mila do. Fill se pehle pulse ko pakdo.", "Pehle ek round bina rukke poora karo, phir speed badhao.", line(p(0, 0), p(2, 2, 2), p(3, 0), p(2, 2), p(1, 2, 3)), 61, R.pairs)
  ]),
  module("Open chords", "Beginner", "Em se dominant seventh tak. Shapes, bass string aur saaf strum.", [
    c("Em ki pehli grip", "Chord tab banta hai jab kai notes ek saath sunte hain. Em mein A aur D string fret 2 par, baaki open.", "Shape Em select karo aur low E se patli e ki taraf sweep karo.", ["Em"], 48, R.halves),
    c("Am mein ek taar chup", "Am mein low E mute hai. A open, D2, G2, B1 aur high e open.", "Sweep ki shuruaat A se karo. Low E baje toh woh extra note hoga.", ["Am"], 49, R.halves),
    c("C major ki seedhi", "C major ka bass A string fret 3 hai. D2, G0, B1, e0 milkar chord poora karte hain.", "Low E skip karo. Bass C pehle suno, phir poora chord.", ["C"], 49, R.halves),
    c("G major ki chhe taar", "Is G shape mein E3, A2, D0, G0, B0 aur e3 hote hain. Bass G se shuru karo.", "Sari chhe taar cover karo, par ek smooth movement mein.", ["G"], 50, R.halves),
    c("D major ki chaar taar", "D major open D se shuru hota hai. Uske baad G2, B3, e2. E aur A mute hain.", "Right-hand sweep ko chhota rakho. D se neeche tak hi jaana hai.", ["D"], 50, R.halves),
    c("E major se Em compare", "E major mein G string fret 1 hai. Em mein G open hai. Ek note se chord ka mood badalta hai.", "Shape change karne ke baad G string alag se suno.", ["E", "Em"], 48, R.halves),
    c("A major se Am compare", "A major mein G aur D dono fret 2 hain, B bhi fret 2. Am ke liye B ko fret 1 karo.", "Har change mein bass open A hi rehna chahiye.", ["A", "Am"], 48, R.halves),
    c("D minor ka chhota farq", "D minor mein high e fret 1 hai. D major mein wahi e fret 2. Baaki shape same ho sakti hai.", "High e ko saaf suno. Ye woh line hai jo major aur minor ko alag karti hai.", ["D", "Dm"], 48, R.halves),
    c("E7 ka naya rang", "E7 mein E major ki D string fret 2 se open D par aa jaati hai. Ye chord ki minor seventh hai.", "E aur E7 ek ke baad ek bajao. Open D ka farq dhyaan se suno.", ["E", "E7"], 50, R.halves),
    c("Dsus2, Dsus4, D", "Sus chord mein third ki jagah second ya fourth bajti hai. In teen shapes mein high e ka fret 0, 3 aur 2 hoga.", "Aakhir mein D par aao aur suno kaise chord settle hota hai.", ["Dsus2", "Dsus4", "D"], 50, R.halves)
  ]),
  module("Chord changes aur strumming", "Intermediate", "Progressions, strum order aur regular groove.", [
    c("Em se G ki taraf", "Em aur G dono chhe taar use karte hain. Chord badle, par right hand ka pulse same rahe.", "Agle chord ko beat se pehle ready karo.", ["Em", "G"], 55, R.halves),
    c("Am se C ka anchor", "Am aur C shapes mein B string fret 1 aur D string fret 2 common hain.", "Asli guitar par common fingers ko uthana kam karo. Virtual lab mein chord badalkar dono shapes ka tab compare karo.", ["Am", "C"], 56, R.halves),
    c("G se D chhota sweep", "G par chhe taar, D par sirf chaar. Chord badalte hi sweep ki starting line bhi badlo.", "D chord ke waqt low E aur A ko chhod do.", ["G", "D"], 57, R.halves),
    c("C–G–Am–F", "C major key mein ye I–V–vi–IV progression hai. Roman numbers key ke andar chord ka role batate hain.", "F shape assist se suno, phir slow practice mein change ko clean rakho.", ["C", "G", "Am", "F"], 53, R.halves),
    c("G–C–D–G", "G se shuru karo, C aur D ke baad G par laut aao. D se G ka turn suno.", "D ka bass D hai. G par lautkar starting string badalna yaad rakho.", ["G", "C", "D", "G"], 58, R.halves),
    c("Down-up practice", "Down strum moti se patli taraf. Up strum patli se moti taraf. Mood dono ka alag ho sakta hai.", "Arrows ko dekho. Asli guitar par wrist relaxed, lab mein sweep seedha aur smooth rakho.", ["Em"], 58, R.eighths),
    c("Bass aur poora chord", "Pehle chord ki bass taar akeli suno, phir chord ke notes ek-ek karke bajao. Folk accompaniment mein ye kaam aata hai.", "Neechi note ko thoda prominent rakho, upar ki taaron par soft touch.", ["Am", "E7"], 56, R.push),
    c("A–D–E waqt par", "A key ke I, IV aur V shapes A, D aur E hain. Har chord ka lowest target alag.", "Beat na chhodein. Zaroorat ho toh tempo slow karke pehle shape badalna seekho.", ["A", "D", "E", "A"], 60, R.halves),
    c("2 aur 4 par accent", "Backbeat mein beat 2 aur beat 4 thode zor se feel hote hain. Baaki strokes soft rakh sakte ho.", "Volume ke chakkar mein wrong strings mat chhedo. App target notes aur waqt check karta hai.", ["Am7", "Em7"], 60, R.quarters),
    c("Chord change offbeat par", "Kabhi next chord main click se pehle aati hai. Is syncopated shape change ko pehle count karke dekho.", "Right hand ko steady rakho. Chord se pehle count mat badlo.", ["Cmaj7", "Am7", "Em7", "G7"], 59, R.offbeat)
  ])
];

modules.push(
  module("Scales aur sur ka map", "Intermediate", "Intervals, major aur minor scale, pentatonic aur octaves.", [
    n("C major ka saaf map", "C major ke sur C D E F G A B hain. 8th note C phir aata hai, ek octave upar.", "Pehla C A string fret 3 hai. Har string badalna fret badalne jaisa hi dhyaan maangta hai.", majorC, 58),
    n("G major aur F♯", "G major mein F ki jagah F♯ aata hai. D string fret 4 par usse pehchaano.", "F♯ ke baad G open tak jump ko slow rakho.", majorG, 60),
    n("D major mein do sharps", "D major mein F♯ aur C♯ hain. D open se shuru karke B string fret 3 par octave D milta hai.", "D open aur aakhri D ko compare karo, pitch upar hai par note naam same.", majorD, 61),
    n("E natural minor", "E natural minor E F♯ G A B C D se banta hai. G iski minor third hai.", "E se G tak ki feeling suno. Isse major scale se farq samajh aata hai.", eMinor, 62),
    n("E minor pentatonic", "Pentatonic mein 5 sur hote hain. E minor pentatonic E G A B D hai.", "Har line par do notes waala open position pattern yaad rakho.", eMinorPenta, 62),
    n("A minor pentatonic box", "Fret 5 ke aas-paas A minor pentatonic ka common box milta hai. A C D E G bajte hain.", "Fret 5 ko home samjho. 7 aur 8 ke liye poore haath ko na hilaao.", aMinorPenta, 61),
    n("Major third aur minor third", "E se G minor third hai aur E se G♯ major third. Ek semitone ka farq mood badal deta hai.", "Dono pairs mein pehle open E bajaao taaki kaan ko reference mile.", p(0, 0, 3, 0, 4, 0, 3, 0, 4), 60, R.pairs),
    n("Root aur perfect fifth", "E se B perfect fifth hai. Low E open aur A string fret 2 se ye interval milta hai.", "Dono pitches ko ek group ki tarah suno. Open E ko har pair mein pehchaano.", line(p(0, 0), p(1, 2), p(0, 0), p(1, 2), p(0, 3), p(1, 5)), 62, R.pairs),
    n("Octave shape", "A string fret 3 ka C aur G string fret 5 ka C ek octave door hain. Beech ki taar skip hoti hai.", "Pehla note aur octave saaf sunne ke liye D taar ko chhodkar jao.", line(p(1, 3), p(3, 5), p(1, 5), p(3, 7), p(1, 7), p(3, 9)), 60),
    n("Scale se sawaal-jawaab", "Scale sirf upar-neeche chalna nahi hai. Chhote groups se ek sawaal aur ek jawaab banao.", "Jawaab ke end mein C tak lautne ka feel pakdo.", line(p(1, 3), p(2, 0, 2), p(3, 0), p(2, 3, 2, 0), p(1, 3)), 63, R.pairs)
  ]),
  module("Riff aur blues workshop", "Intermediate", "Original riffs, power chords, blues turnarounds aur repetition.", [
    n("Low E rock riff", "Riff ek chhoti repeat hone wali musical line hai. Is original riff mein E, G aur A prominent hain.", "Open E ko steady rakho aur G–A ke liye 3–5 shift saaf karo.", p(0, 0, 0, 3, 5, 0, 3, 0), 65, R.pairs),
    c("E5 aur G5", "Power chord mein root aur fifth hoti hai. Is voicing mein root ka octave bhi hai. Third absent hai.", "Moti teen taar bajao. G aur B strings ko skip karo.", ["E5", "G5"], 59, R.quarters),
    c("Movable power chord ladder", "Jab same shape ko fretboard par aage le jaate ho, chord ki root badalti hai. E5, G5 aur A5 ko compare karo.", "Shape ka interval same hai. Bas fret shift par dhyaan do.", ["E5", "G5", "A5", "G5"], 60, R.push),
    c("A-string power roots", "A string par B, C aur D ki roots milti hain. Power shape ab usi taar se shuru hogi.", "Low E sound suno toh start point ko A ki taraf le jao.", ["B5", "C5", "D5", "C5"], 60, R.halves),
    n("Blues ki blue note", "A minor pentatonic mein E♭ add karne se A blues scale milti hai. Yahan A string fret 6 blue note hai.", "Fret 6 ko zyada der hold karne ke bajay paas ki E note ki taraf resolve karo.", bluesA, 59, R.eighths),
    n("Blues ka long-short feel", "Swing mein do eighth notes aksar barabar nahi lagti. Pehli lambi feel hoti hai aur doosri chhoti.", "Dheere ‘daaa-ba’ bolo. Metronome ke main click par pair ko anchor karo.", line(p(1, 5, 7), p(2, 5, 7), p(1, 5, 6, 7, 5)), 61, R.swing),
    c("A7–D7–E7", "A blues ke teen main dominant chords A7, D7 aur E7 hain. Inmein major third aur minor seventh hoti hain.", "Chord ke andar sus ya minor shape chala gaya toh pehle tab check karo.", ["A7", "D7", "E7", "A7"], 58, R.halves),
    c("12-bar blues ka naksha", "Classic A blues ek 12-bar pattern ho sakta hai. Har bar ki pehli beat par ek chord play karo. Chaar A7 se shuru, do D7, do A7, phir E7–D7–A7–E7.", "Bar ke pehle click par chord bajao, agle teen beats count karo.", ["A7", "A7", "A7", "A7", "D7", "D7", "A7", "A7", "E7", "D7", "A7", "E7"], 64, [4]),
    n("Chhota blues turnaround", "Turnaround phrase ko wapas shuru tak le jaata hai. Is line mein neeche D–C–B–A aata hai.", "Har note ko clear rakhkar aakhri A ko home ki tarah suno.", line(p(2, 0), p(1, 3, 2, 0), p(0, 4), p(1, 0)), 64, R.swing),
    n("Apna blues jawaab", "Ek phrase note repeat karta hai aur doosra thoda upar jaata hai. Dono ke beech khaali jagah bhi groove ka hissa hai.", "Sawaal aur jawaab ke beech wali khaali beat ko mat bharo.", line(p(0, 5, 8, 5), p(1, 5, 6, 7), p(0, 8, 5)), 66, R.offbeat)
  ]),
  module("Arpeggios aur fingerstyle", "Intermediate", "Broken chords, bass control aur teen ungliyon ke patterns.", [
    a("Em ko todkar bajao", "Arpeggio mein chord ke sur ek ke baad ek bajte hain. Em ki open string sound pehle suno.", "Shape Em hold karo. Ek baar mein ek taar ko pluck karna hai.", ["Em"], [0, 2, 3, 4, 5, 4, 3, 2], 60, R.eighths),
    a("Am mein thumb ki bass", "Fingerstyle guitar mein thumb aksar bass taaron par hota hai. Asli guitar par thumb se A, phir fingers se upar ki notes try karo.", "Lab string aur timing check karta hai. Bass A ka count sabse pehle rakho.", ["Am"], [0, 2, 3, 4, 3, 2], 62, R.eighths),
    a("C mein alternate bass", "C chord mein bass C aur E ke beech alternate kar sakte ho. Beech mein upper notes clear bajti hain.", "Har dusri bass ke liye A string se D string ki taraf aao.", ["C"], [0, 3, 2, 1, 3, 4, 0, 2], 63, R.eighths),
    a("G ka rolling pattern", "Roll mein ek taar se doosri taar tak sur baadal ki tarah dheere khulte hain. G chord mein upar aur neeche jao.", "Pehle repeat se pehle saari taar pehchaano, phir bina rukke roll karo.", ["G"], [0, 2, 3, 4, 5, 4, 3, 2], 66, R.eighths),
    a("D ki chaar-note wave", "D chord ke chaar strings par chhota rolling pattern. Bass D aur high F♯ alag rang dete hain.", "G string ko skip karke B par jump sirf tab karo jab tab dikhaye.", ["D"], [0, 1, 2, 3, 2, 1], 65, R.sixEight, "6/8"),
    a("Em–C broken chords", "Chord change par bass aur kuch beech ke notes badalte hain. Ek hi picking routine ko dono chords par lagao.", "Har group ka pehla bass note pakdo, phir baaki taaron ko aane do.", ["Em", "C"], [0, 2, 3, 4], 65, R.eighths),
    a("Fingerstyle waltz", "Waltz mein 1-2-3. Pehla bass aur do upper notes ka pattern natural lagta hai.", "Har ‘1’ par bass aur ‘2, 3’ par halka touch.", ["Am", "Dm", "E7"], [0, 2, 3], 64, R.waltz, "3/4"),
    a("Travis-style bass movement", "Alternating bass ke beech upper melody add karo. Is drill mein pehle pair ko dheere loop karo.", "Thumb pulse stable rakho. Apni asli guitar technique ko alag se slow practice mein check karna.", ["E", "A"], [0, 3, 1, 4], 65, R.eighths),
    a("Open seventh ki sparkle", "Cmaj7 aur Em7 ke sur ek-ek karke suno. Seventh interval ko ear se pehchaanne ki koshish karo.", "Kuch strings open hain. Fret 0 dekhkar extra shape lagane ki zaroorat nahi.", ["Cmaj7", "Em7", "Am7"], [0, 2, 3, 4], 67, R.eighths),
    a("Fingerstyle mini piece", "Am–F–C–G pe original fingerstyle pattern. Har beat ke bass ko sunte hue upar ka flow chalne do.", "F par utar kar sirf tab ki wahi taar aur fret bajao. Saaf notes pehle, speed baad mein.", ["Am", "F", "C", "G"], [0, 3, 2, 4], 67, R.pairs)
  ]),
  module("Movable shapes aur harmony", "Advanced", "Barre shapes, triad inversions, chord voicings aur key badalna.", [
    c("F barre ka blueprint", "F major E-shape ko fret 1 par move karne jaisa hai. Asli guitar par index finger fret 1 ko barre karti hai.", "Camera virtual frets check karta hai. Asli barre ka pressure aur clear sound haath mein instrument par hi feel hoga.", ["F"], 53, R.halves),
    c("E-shape barre ko move karo", "F, G aur A mein E-family barre shape fret 1, 3 aur 5 par hai. Shape ke intervals same hain.", "Root low E par hai. Shape ke start fret ko har change se pehle dekho.", ["F", "GBarre", "ABarre", "GBarre"], 55, R.halves),
    c("Major barre se minor", "E-shape major aur minor barre mein G string ki chord third ka fret ek step badalta hai.", "Fm aur Gm mein minor third ko saaf suno. Strum chhe taar par evenly rakho.", ["F", "Fm", "GBarre", "Gm"], 56, R.halves),
    c("A-shape B minor barre", "Bm ki root A string fret 2 par hai. Yahan low E mute aur shape mein D4, G4, B3, e2 hai.", "Root A string se attack karo. Asli guitar par index pressure halka rakhna seekho.", ["Bm", "G", "D", "A"], 55, R.halves),
    c("A-shape major/minor badlo", "B major se Bm mein B string ki third fret 4 se 3 hoti hai. Cm shape ek fret upar wala minor shape hai.", "Bass note same ho toh chord ka mood badalne wali taar pehchaano.", ["B", "Bm", "Cm", "Bm"], 55, R.halves),
    c("Sirf teen taaron ka triad", "Triad root, third aur fifth se banta hai. Yahan lower strings mute hain aur top three taar kaafi hain.", "Sweep ko G se high e tak rakho. Neeche D nahi bajni chahiye.", ["CTriad", "FTriad", "GTriad", "CTriad"], 61, R.halves),
    c("C ki teen inversions", "Same C major ke C E G notes alag order mein ho sakte hain. Bass C, E ya G ho toh voicing badalti hai.", "Teeno voicings mein sabse neeche wali note ka farq suno.", ["CTriad", "CFirst", "CSecond", "CTriad"], 61, R.halves),
    c("Pass-paas chord voices", "Note positions ko aas-paas rakhne se chord change smoother lagta hai. Top three strings par ye movement suno.", "Poora chord shift karne ke bajay minimum moving notes pe dhyaan do.", ["CSecond", "FTriad", "GTriad", "CSecond"], 62, R.quarters),
    c("Three-note jazz shells", "Shell voicing kam taaron mein essential chord tones rakhti hai. Dm7, G7 aur Cmaj7 approach suno.", "Beech ki mute taar extra baj gayi toh one-by-one pick karo, phir short sweep try karo.", ["Dm7Shell", "G7Shell", "Cmaj7Shell"], 60, R.halves),
    c("Same progression nayi key mein", "I–IV–V–I ko C key mein C–F–G–C aur G key mein G–C–D–G khel sakte ho.", "Chord naam badlenge par musical roles aur pattern ka feel wahi rahega.", ["C", "F", "G", "C", "G", "C", "D", "G"], 64, R.halves)
  ]),
  module("Advanced timing aur performance", "Advanced", "Syncopation, triplets, modes, phrasing aur mixed practice.", [
    n("Triplet ko teen hisson mein baanto", "Har beat ke andar teen equal notes fit karo. ‘1-la-li, 2-la-li’ bolkar feel pakdo.", "Teesri note ko extra jaldi mat bajao. Teenon parts barabar hon.", line(p(5, 0, 1, 3, 1, 0, 1), p(4, 3, 1, 0)), 65, R.triplets),
    n("Dotted rhythm ka long-short", "Dotted eighth ke baad sixteenth aaye toh ek beat 3:1 ke ratio mein baant jaati hai.", "Chhoti note ko poora time do. Dono ka gap count se samajho.", line(p(2, 2, 4), p(3, 0, 2), p(4, 0, 1), p(3, 2)), 65, R.dotted),
    n("Gallop mein ek wide, do close", "Half-beat note ke baad do quarter-beat notes ek hi beat ke andar fit hoti hain. Yahi gallop hai.", "Pehle bolkar ‘daa-da-da’ count karo, phir pick add karo.", line(p(0, 0, 0, 0, 3, 3, 3, 5, 5, 5), p(0, 0, 0, 0)), 69, R.gallop),
    n("5/4 riff ka ghoomna", "5/4 mein bar mein paanch quarter beats hain. 3+2 ke groups mein feel karna aasaan ho sakta hai.", "1 aur 4 ko light accent do. Paanch ke baad seedha 1.", line(p(0, 0, 3), p(1, 2), p(2, 0), p(1, 2), p(0, 0, 3), p(1, 2), p(0, 3, 0)), 72, R.five, "5/4"),
    n("D Dorian ka bright sixth", "D Dorian ke notes D E F G A B C hain. D minor ke B♭ se alag, yahan B natural hai.", "B open mein thodi der rukkar uska D ke saath relation suno.", dDorian, 68, R.pairs),
    n("Position jump aur landing", "Same phrase ko fret 5 se fret 9–12 ki taraf le jaane mein clear landing chahiye. Pehle nazar destination par.", "Haath ko ek unit ki tarah slide karo. Pick timing ko haath ke badalne tak rokna mat.", line(p(5, 5, 7, 8), p(4, 10, 12), p(5, 8, 10, 12), p(5, 10, 8)), 67, R.pairs),
    n("Sliding sound ka idea", "Asli guitar par slide mein finger string touch karke ek fret se doosre tak jaati hai. Lab yahan note positions aur time ka drill deta hai.", "Fret pairs 5→7 aur 7→9 ko ek gesture ki tarah feel karo. App pitch glide ki physical quality score nahi karta.", line(p(3, 5, 7, 7, 9), p(4, 5, 7, 8, 10), p(3, 7, 5)), 66, R.pairs),
    a("Jazz cadence ke chord tones", "ii–V–I mein Dm7, G7 aur Cmaj7 shells ke chord tones pehle alag-alag suno. Phir smooth resolve feel karo.", "Har chord ka third aur seventh dhundho. Bass ke baad un dono ka rang alag hai.", ["Dm7Shell", "G7Shell", "Cmaj7Shell"], [0, 1, 2], 69, R.triplets),
    c("Pulse ke against syncopation", "Offbeat chord changes groove ko aage kheench sakte hain. Metronome regular rahega, chords ke onsets shift honge.", "Dheere ek baar silent count karo. Upstroke advice ko follow karo jab target offbeat par aaye.", ["Am7", "D7", "G7", "Cmaj7", "Am7", "E7"], 70, R.offbeat),
    n("Capstone original phrase", "Pehle low strings par motif, phir upar chord-tones ka jawaab aur aakhir mein A resolve. Rhythm aur tone dono ko intent ke saath bajao.", "Practice result mein kaunsi taar aur timing slip sabse zyada thi dekho. Us pass ko phir repeat karo.", line(p(0, 5, 8), p(1, 5, 7), p(2, 5, 7), p(3, 5, 7), p(4, 5, 8), p(5, 5, 8), p(4, 8, 5), p(5, 5)), 73, R.swing)
  ])
);

const variants = [
  { name: "Pehle suno", focus: "Demo suno aur sirf pehle chhote phrase ko copy karo.", tempo: -7 },
  { name: "Poora phrase slow", focus: "Ab poora phrase dheere bajao. Galti ho toh wahi spot pehchaano.", tempo: -5 },
  { name: "Bajao aur jawab do", focus: "Phrase ka pehla hissa do baar bajao. Doosri baar awaaz aur timing ko pehli baar jaisa rakho.", tempo: -3 },
  { name: "Gap ko mehsoos karo", focus: "Do groups ke beech ka extra gap count karo. Khali waqt mein taar mat chhedo.", tempo: -2 },
  { name: "Aakhri notes ki practice", focus: "Sirf phrase ka aakhri hissa repeat karo. Ending ya chord change ko saaf banana goal hai.", tempo: 0 },
  { name: "Do tukde jodo", focus: "Aakhri tukde se pehle tukde tak aao. Break ke baad agla note sahi beat par lagao.", tempo: 1 },
  { name: "Har group clear", focus: "Note groups ko andar hi andar count karo. Har group ka first note sunai dena chahiye.", tempo: 2 },
  { name: "Thodi speed badhao", focus: "Thoda faster tempo par phrase chalao. Saaf note ki jagah speed mat chuno.", tempo: 5 },
  { name: "Do rounds bina ruke", focus: "Phrase khatam hote hi doosra round shuru karo. Dono rounds mein pulse same rakho.", tempo: 7 },
  { name: "Practice check", focus: "Demo ke baad ek clean pass do. Result mein note, string aur timing alag-alag dekho.", tempo: 9 }
];

const noteLabel = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
const stringName = ["low E", "A", "D", "G", "B", "high e"];
const chordName = key => chordLabels[key] ?? key;
const chordNotes = key => CHORDS[key].flatMap((fret, string) => fret < 0 ? [] : [{ fret, string }]);
const noteEvent = note => ({ notes: [note] });

function tokensFor(topic) {
  if (topic.kind === "arpeggio") {
    return topic.values.flatMap(key => {
      const available = chordNotes(key);
      return topic.order.map((index, position) => ({
        notes: [available[index % available.length]],
        label: position === 0 ? chordName(key) + " ka bass" : undefined,
        shape: key
      }));
    });
  }
  if (topic.kind === "strum") {
    const shapes = topic.values.length === 1 ? Array(4).fill(topic.values[0]) : topic.values;
    return shapes.map(key => ({ notes: chordNotes(key), label: chordName(key), shape: key }));
  }
  return topic.values.map(noteEvent);
}

function eventSelection(base, variant, keepBars) {
  if (keepBars) {
    // Keep the harmonic structure of a full 12-bar blues in the long practices.
    if (variant === 0) return base.slice(0, 4);
    if (variant === 2) return base.slice(4, 8);
    if (variant === 4) return base.slice(8);
    return base.slice();
  }
  const split = Math.ceil(base.length / 2);
  const first = base.slice(0, split);
  const second = base.slice(split);
  switch (variant) {
    case 0: return base.length === 2 ? [base[1], base[1]] : base.slice(0, Math.min(3, base.length - 1));
    case 1: return base.slice();
    case 2: return [...first, ...first];
    case 3: return [...base, base[0]];
    case 4: return [...second, ...second, base.at(-1)];
    case 5: return [...second, ...first];
    case 6: return base.flatMap((event, index) => index % 3 === 0 ? [event, event] : [event]);
    case 7: return [...base, ...first.slice(0, 2)];
    case 8: return [...base, ...base];
    case 9: return [...base, ...second];
  }
}

function timing(topic, variant, count) {
  const main = topic.pattern ?? (topic.kind === "strum" ? R.halves : R.quarters);
  let beat = 0;
  const result = [];
  for (let index = 0; index < count; index += 1) {
    result.push(Math.round(beat * 1000) / 1000);
    beat += main[index % main.length];
    if (main[0] === 4) continue;
    if (variant === 2 && index === Math.floor(count / 2) - 1) beat += 1;
    if (variant === 3 && index % 2 === 1) beat += 1;
    if (variant === 5 && index === Math.floor(count / 2) - 1) beat += 0.5;
    if (variant === 6 && index % 3 === 2) beat += 0.5;
    if (variant === 9 && index === count - 3) beat += 1;
  }
  return { positions: result, beats: Math.max(2, Math.ceil(beat)) };
}

function exercise(topic, variant) {
  const selected = eventSelection(tokensFor(topic), variant, topic.pattern?.[0] === 4);
  const { positions, beats } = timing(topic, variant, selected.length);
  const entries = [];
  const alternate = topic.title === "Down-up practice" || topic.title === "Pulse ke against syncopation";
  for (const [index, token] of selected.entries()) {
    const direction = alternate ? (index % 2 === 0 ? "down" : "up") : undefined;
    if (topic.title === "Bass aur poora chord" && index % 2 === 0 && index + 1 < selected.length) {
      const next = selected[index + 1];
      entries.push({ beat: positions[index], notes: [chordNotes(next.shape)[0]], label: chordName(next.shape) + " ka bass", shape: next.shape });
    } else {
      const notes = direction === "up" ? [...token.notes].reverse() : token.notes;
      entries.push({ beat: positions[index], notes, label: token.label, shape: token.shape, direction });
    }
  }
  return { beats, events: entries };
}

function firstHint(event) {
  if (event.notes.length === 1) {
    const { string, fret } = event.notes[0];
    const pitch = noteLabel[(TUNING[string] + fret) % 12];
    return "Pehla target " + stringName[string] + " string, fret " + fret +
      (fret === 0 ? " (open)" : "") + ". Sur ka naam " + pitch + " hai.";
  }
  return "Pehla target " + (event.label ?? "chord") + ". Active taaren " +
    event.notes.map(({ string, fret }) => stringName[string] + " " + fret).join(", ") + ".";
}

export const COURSES = modules.map((course, courseIndex) => {
  const id = "course-" + String(courseIndex + 1).padStart(2, "0");
  const chapters = course.topics.flatMap((topic, topicIndex) => variants.map((variant, variantIndex) => {
    const number = 100 * courseIndex + 10 * topicIndex + variantIndex + 1;
    const { events, beats } = exercise(topic, variantIndex);
    const bpm = Math.round(Math.min(120, Math.max(45, topic.bpm + variant.tempo)));
    const shape = ["strum", "arpeggio"].includes(topic.kind) && topic.values.length === 1 ? topic.values[0] : undefined;
    const tempoTip = topic.pattern?.[0] === 4 && variantIndex <= 4
      ? "Is pass mein 12-bar progression ka ek section hai. Full form ke liye Practice check kholo."
      : variant.focus;
    const steps = [
      firstHint(events[0]),
      tempoTip,
      events.some(event => event.notes.length > 1)
        ? "Chord ke liye highlighted group ki sabhi active taaren bajao. Muted taaron ko chhod do."
        : "Har highlighted note ko sahi string aur fret par bajao. Pehle accuracy, phir speed."
    ];
    if (topic.meter) steps.push(topic.meter + " feel mein count wapas 1 tak lao.");
    return {
      id: "ch-" + String(number).padStart(4, "0"), number,
      title: topic.title + " · " + variant.name,
      courseId: id, topic: topic.title, level: course.level,
      explain: topic.explain, steps, tip: topic.tip, bpm, beats, events,
      meter: topic.meter ?? "4/4", shape
    };
  }));
  return { id, title: course.title, level: course.level, description: course.description, chapters };
});

export const CHAPTERS = COURSES.flatMap(course => course.chapters);
