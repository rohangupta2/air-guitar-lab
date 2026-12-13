const vocabulary = {
  guitar: ["Guitar", "Ek baaja jiski taarein hilti hain toh awaaz aati hai.", "Doosre haath ki ek ungli se ek taar halka sa chhedkar suno."],
  taar: ["Taar (String)", "Guitar ki baandhi hui patli dhaat ya nylon ki line. Is guitar mein chhe taarein hain.", "Moti taar 6 hai. Patli taar 1 hai. Stage par 6 upar aur 1 neeche hai."],
  sur: ["Sur (Note)", "Ek awaaz ki pehchaan, jaise E ya G. Awaaz tez ya dheemi karo, sur phir bhi wahi ho sakta hai.", "Ek hi E taar pehle dheere, phir tez chhedo. E wahi hai, sirf zor badla."],
  khuli: ["Khuli taar (Open string)", "Guitar ki woh taar jise bajate waqt gardan par koi ungli dabayi na ho.", "Tab mein 6:0 dekho. Moti taar bajao aur fret wala haath khaali rakho."],
  fret: ["Fret", "Guitar ki gardan par numbered jagah. Us jagah taar pakadne par sur badalta hai.", "Fret 1 ke liye pehli dhaat ki line ke paas, chhoti lakdi ka hissa chuno."],
  nut: ["Nut", "Guitar ki gardan ke baayein sire par chhoti patti, jahan se fret ginna shuru karte hain.", "Virtual guitar mein fret 0 nut ke baayein, fret 1 uske daayein dikh raha hai."],
  bridge: ["Bridge", "Guitar ki body par woh hissa jahan taar ka doosra sira bandha hota hai.", "Gole suraakh ke aage chhe chhote pins ki line dekho. Woh bridge hai."],
  fretboard: ["Fretboard", "Guitar ki lambi gardan ka woh upar ka hissa jahan ungli rakhte hain.", "Map jaisa socho. Ek taar chuno, phir us taar par fret number dhoondho."],
  finger: ["Ungli ke number", "Angoothe ke bagal ki ungli 1, beech wali 2, anguthi wali 3 aur chhoti 4.", "Haath kholkar angoothe ko ginti se alag rakho. Baaki chaar ko 1 se 4 gino."],
  pluck: ["Pluck", "Ek taar chhedna, taaki woh hilkar ek sur de.", "Agar sirf taar 2 bajani hai, pluck ka raasta chhota rakho."],
  step: ["Semitone", "Do paas ke frets ke suron ke beech ka sabse chhota kadam is guitar par.", "Taar 1 par khula E bajao. Fret 1 ka F usse ek kadam ooncha hai."],
  tuning: ["Tuning", "Khuli taaron ke suron ka tay kiya hua order.", "Moti se patli taar tak is guitar mein E, A, D, G, B, e hai."],
  tab: ["Tab", "Likhkar batana ki kaunsi taar aur us par kaunsa fret bajana hai.", "2:1 padho. Taar 2, fret 1. Pehli sankhya taar ki hai."],
  pitch: ["Ooncha ya neecha sur (Pitch)", "Awaaz kitni oonchi ya neechi sunai deti hai. Zor isse alag cheez hai.", "Dheere se bajayi hui patli e taar ka sur, zor se bajayi moti E se phir bhi ooncha hai."],
  beat: ["Beat", "Barabar faasle par aane wali music ki chaal.", "Chalte waqt har kadam par 1, 2, 3, 4 bolo. Har kadam ek beat jaisa hai."],
  tempo: ["Tempo aur BPM", "Tempo beat ki speed hai. BPM batata hai ek minute mein kitni beat hoti hain.", "60 BPM par har second ek beat. 120 BPM par har second do beat."],
  metro: ["Metronome", "Barabar waqt par tik ki awaaz dene wala saathi. Isse beat pakadna aasaan hota hai.", "Pehle chaar tik tak bas taali bajaao. Agle round mein taali ki jagah ek taar bajaao."],
  rest: ["Rest", "Ginti chalti rehti hai, par us hisse mein naya sur bajane se rukte hain. Asli music mein rest chup rehne ka sanket hai.", "1 par taali, 2 par khamoshi, 3 par taali. 2 phir bhi gino."],
  hold: ["Note ko chalne do", "Ek baar taar chhedkar awaaz ko kuch waqt chalne dena.", "Ghanti ko baar-baar chhedne ki zaroorat nahi. Ek baar baja kar uski awaaz suno."],
  quarter: ["Quarter note", "4/4 mein ek beat jitna waqt lene wala sur.", "1, 2, 3, 4 ke har number par ek taali."],
  eighth: ["Eighth note", "Quarter beat ka aadha. Do eighth notes milkar ek quarter beat bharte hain.", "Gino 1-aur, 2-aur. Har bol par ek tap karo."],
  off: ["Offbeat", "Do main beat ke beech wala halka point.", "Pair 1 aur 2 par tap kare. Taali ‘aur’ par aaye."],
  bar: ["Bar (Chhota group)", "Beaton ka ek group. Poora group khatam ho toh ginti dobara 1 se shuru.", "4/4 mein 1, 2, 3, 4. Agla number phir 1."],
  meter: ["Ginti ka group (Meter)", "Batata hai har bar mein beat ka group kaise banega.", "3/4 ginte waqt 1-2-3 par laut aao. 4 dhoondhne ki zaroorat nahi."],
  pickup: ["Pickup note", "Dhun ka main hissa shuru hone se pehle aane wali chhoti shuruaat.", "Jaise poori line se pehle kisi ka naam halka sa bolkar uska dhyaan kheenchna."],
  chord: ["Chord", "Kai alag suron ka group. Saath suno toh ek mila-jula rang milta hai.", "Em pehle poora bajao. Phir usi ki taaren alag-alag chhedkar dekho."],
  shape: ["Shape", "Ek chord ke liye guitar par ungliyon ki jagah ka naksha.", "Em mein do fret pakdo, phir baaki chaar taarein khuli rehne do."],
  mute: ["Mute", "Taar ko chup rakhna. Chord diagram par X ho toh us taar ko bajana nahi hai.", "Am mein moti E ko chhodkar A se sweep shuru karo."],
  bass: ["Bass", "Group mein sunai dene wali sabse neechi awaaz. Guitar par aam taur par moti taraf se milti hai.", "Jab D chord bajaao, pehle khuli D taar ki neechi awaaz suno."],
  strum: ["Strum", "Ungli ya pick ko kai taaron par ek sweep mein chalana.", "Moti se patli taraf ek sweep karo. Har taar ke liye alag jhatka dena zaroori nahi."],
  direction: ["Down aur up", "Down mein moti se patli taar ki taraf jao. Up mein patli se moti taraf.", "Screen par neeche jaata teer ↓ down hai. Upar jaata teer ↑ up hai."],
  major: ["Major aur minor", "Suron ke do alag patterns. Chord mein ek zaroori sur badle toh major se minor ho sakta hai.", "E aur Em ke beech sirf G taar ka fret badalta hai. Dono ko suno."],
  third: ["Third", "Root se ek rishte mein doosra sur. Major third chaar semitone, minor third teen.", "E se G teen kadam hain. E se G♯ chaar."],
  seventh: ["Seventh", "Root ke saath bajne wala ek extra sur. Chord ke naam mein 7 dekhkar uska rang suno.", "E se E7 mein D taar khuli ho jaati hai. Isi D ki awaaz pakdo."],
  sus: ["Sus chord", "Chord ki third ki jagah second ya fourth aane se naya rang milta hai.", "Dsus4 se D bajao. Sabse patli taar par fret 3 se 2 ki awaaz suno."],
  chordline: ["Progression", "Chord ka order. Ek ke baad ek chord bajate ho aur yeh order repeat ho sakta hai.", "G, C, D, G khelo. Shuruaat aur wapas lautna dono G par hai."],
  scale: ["Scale", "Suron ki seedhi. Tay kiye hue sur ek order mein oonche ya neeche jaate hain.", "C se D, E, F, G, A, B aur phir agla C."],
  key: ["Key", "Dhun aur chords ka main ghar. Kai sur us ghar ki taraf lautne ka feel dete hain.", "C key ki ek line C se shuru karke C par khatam karo. Wapas aane ka feel suno."],
  sharp: ["Sharp (♯)", "Kisi sur se ek semitone upar ka sur.", "F ke ek fret aage F♯ milta hai."],
  interval: ["Interval", "Do suron ke beech ki doori. Kadam ginke yaad kar sakte ho.", "Ek hi taar par fret 1 se fret 3 tak do semitone ki doori hai."],
  root: ["Root", "Woh sur jisse chord ya scale ka naam aur uske suron ka rishta samajhte hain.", "E chord ka naam E se aata hai. E uska root hai."],
  fifth: ["Perfect fifth", "Root se saat semitone upar ka sur.", "E se shuru karo. Saat semitone upar B milta hai."],
  octave: ["Octave", "Wahi naam, oonchi ya neechi awaaz. Ek octave ka gap baarah semitone ka hai.", "Khuli moti E aur khuli patli e dono E hain. Dono ke beech do octaves hain."],
  pentatonic: ["Pentatonic", "Aisi scale jisme har octave ke andar paanch alag sur hote hain.", "E, G, A, B, D bajao. Agla E naye octave ki shuruaat hai."],
  riff: ["Riff", "Chhota suron ka tukda jo baar-baar lautkar pehchaan banata hai.", "Teen note ka tukda banao aur do baar bina badle bajaao."],
  power: ["Power chord", "Root aur fifth ka jod. Kabhi root ko ek octave upar bhi jodte hain.", "E5 mein E aur B ko suno. Beech mein major ya minor third nahi hai."],
  blue: ["Blue note", "Blues mein ek khaas rang ka sur. Use bajakar paas ke kisi sur par laut sakte ho.", "A blues mein A taar par fret 6 se 7 ka chhota kadam suno."],
  swing: ["Swing", "Do suron ke jode ka long-short jaisa feel. Exact kheench har bajane wale mein thodi alag ho sakti hai.", "Barabar ‘da-da’ ke baad ‘daaa-ba’ bolo. Main beat wahi rakho."],
  blues: ["12-bar blues", "Blues ka barah group wala chord pattern. Har group ki ginti 1 se dobara shuru hoti hai.", "Bar 1 par A7 bajaao. Chaar beat ginke doosre bar par aao."],
  turn: ["Turnaround", "Dhun ke aakhri hisse ka tukda jo phir se shuruaat ki taraf le jaata hai.", "Jaise circular raaste ka aakhri mod tumhe starting point ke saamne le aaye."],
  arpeggio: ["Arpeggio", "Ek chord ke suron ko ek-ek karke bajana.", "Chord ki ungliyan jagah par rehne do. Saari taar ek saath chhedne ke bajay baari se chhedo."],
  fingerstyle: ["Fingerstyle", "Pick ke bina daayein haath ki ungliyon se alag-alag taaren bajana.", "Angoothe se moti taar, baaki ungliyon se patli taaren. Pehle dono ka kaam alag suno."],
  alternate: ["Alternate bass", "Do neechi taaron ya suron ke beech baari-baari jaana.", "A, D, A, D. Upar ki dhun add karne se pehle yeh bass akeli karo."],
  accent: ["Accent", "Kisi beat ya sur ko baaki se thoda zyada ubhar kar bajana.", "Dheemi taaliyon ke beech doosri aur chauthi taali ko thoda zor do."],
  barre: ["Barre", "Ek hi ungli se ek fret par ek se zyada taar pakadne ki technique.", "F barre mein ungli 1 kai taaron par ek hi fret pakadti hai. Stage par har target alag dikh sakta hai."],
  triad: ["Triad", "Root, third aur fifth ke teen alag sur.", "C major mein C, E aur G milkar triad banate hain."],
  inversion: ["Inversion", "Chord ke wahi sur rakho, par neeche koi doosra sur rakh do.", "C, E, G ko E, G, C kram mein suno. Neeche ab E hai."],
  voice: ["Voicing", "Chord ke sur kin taaron par aur kis oonchaai par bajaye ja rahe hain.", "Wahi C chord alag taaron par bajaao. Naam wahi, bikhri hui awaaz ka rang alag."],
  cadence: ["Cadence", "Chords ki aisi chhoti yatra jo rukne ya ghar pahunchne ka feel deti hai.", "G7 se C par aao. Sawaal ke baad jawaab jaisa feel suno."],
  shell: ["Shell voicing", "Chord ka chhota roop, jismein zaroori sur rakhe jaate hain.", "G7 shell ke teen sur alag suno. Bachi hui taaren chup rakho."],
  transpose: ["Nayi key mein bajaana", "Dhun ya chord ka rishta wahi rakho, bas poori cheez ko nayi oonchaai par le jao.", "C–F–G–C ka pattern G se shuru karo. G–C–D–G ban jaata hai."],
  triplet: ["Triplet", "Is practice mein ek beat ko teen barabar hisson mein baantna.", "Pair se 1 tap karo aur uske andar 1-la-li barabar doori par bolo."],
  dotted: ["Dotted rhythm", "Dot kisi sur ki asli lambai ka aadha waqt aur jod deta hai.", "Aadhi beat ki note par dot ho toh woh pauna beat hold hoti hai."],
  gallop: ["Gallop", "Ek beat ka 1/2, 1/4, 1/4 wala long-short-short tukda.", "‘Daa-da-da’ bolo. Agla ‘daa’ agle foot tap par aana chahiye."],
  mode: ["Mode", "Scale ke suron ka ek pattern jiska apna root aur rang hota hai.", "D Dorian mein D ko ghar suno. B natural us rang ko D natural minor se alag karta hai."],
  slide: ["Slide", "Asli guitar mein taar par ungli rakhkar ek fret se doosre par sarakna.", "Fret 5 aur 7 pehle alag bajaao. Asli taar par ungli saath sarakne se beech ki awaaz bhi sunai deti hai."],
  sync: ["Syncopation", "Jahan zor ki ummeed ho, uske beech ya aage sur laane se banta rhythm ka twist.", "Pair beat par rakho aur ek taali do beats ke beech mein do."],
  phrase: ["Phrase (Dhun ka tukda)", "Kuch sur milkar jaise ek chhota bol ya sentence banate hain.", "Pehle do sur sawaal jaise bajao. Agle do se jawaab do."]
};

const wordsByKey = Object.freeze(Object.fromEntries(
  Object.entries(vocabulary).map(([key, [term, meaning, example]]) =>
    [key, Object.freeze({ term, meaning, example })])
));
export const GLOSSARY = Object.freeze(Object.values(wordsByKey));

const guides = {
  "Pehli baar low E": [
    "Bagal ke paani ke drum par halka tap socho. Moti E ki awaaz bhi us tarah neeche aur bhari sunai de sakti hai.",
    "Upar wali moti taar 6 hai. Fret ka haath khaali. Ek baar chhedo, phir awaaz poori suno.", "taar khuli sur"
  ],
  "Patli high e": [
    "Chhoti ghanti aur bade ghante ki awaaz yaad karo. Chhoti ghanti ka sur aasaan se ooncha pehchaan aata hai.",
    "Stage par patli e sabse neeche hai. Awaaz mein ‘high’, screen ki jagah mein neeche.", "pitch taar khuli"
  ],
  "Moti E aur patli e ka jawab": [
    "Ek hi naam ko ghar mein do alag log bolte hain. Bol wahi rehta hai, awaaz ki oonchaai alag. Dono E ko waise suno.",
    "6:0 par mota E, 1:0 par patla e. Har baar bajane se pehle number bolo.", "octave pitch tab"
  ],
  "A aur D dhoondho": [
    "Copy ke do paas ke panne socho. 5 se 4 par jaane mein bas ek line ka kadam chahiye.",
    "A taar 5 hai aur D taar 4. Aaj inke beech jao, doosri taar chhedne se pehle rukkar dekho.", "taar khuli tuning"
  ],
  "G aur B ka farq": [
    "Seedhi ke beech ke do kadam ginna aasaan hai jab pehla kadam pakka ho. G se B bhi ek taar neeche jaana hai.",
    "G 3 hai aur B 2. Dono ko do baar baari se suno, phir bina dekhe ginti bolo.", "taar sur pitch"
  ],
  "E A D G B e yaad karo": [
    "Jaise chhe jebon mein chhe cheezein order mein rakhte ho, har taar ka ek naam aur ek number hai.",
    "Do chhote groups bolo. 6–5–4 par E–A–D, phir 3–2–1 par G–B–e.", "taar tuning khuli"
  ],
  "Ulti taraf se open strings": [
    "Seedhi chadhkar wapas utarte waqt kadam wahi rehte hain aur unka order ulat jaata hai.",
    "Neeche se 1–2–3 par e–B–G. Phir 4–5–6 par D–A–E.", "tuning pitch taar"
  ],
  "Pehla fret": [
    "Lift ka 0 dabao toh zameen wala floor. 1 dabao toh ek level upar. Yahan sur ka ek chhota level badalta hai.",
    "Pehli metal line ke zara nut ki taraf ungli rakho. Line par ungli dabaane ke bajay uske paas rakho, phir usi taar ko chhedo.", "fret nut step"
  ],
  "Open se fret 2": [
    "Floor 0 se floor 2 jaana do kadam hai. Beech ka floor bajaane ki zaroorat nahi, bas pata ho ki woh hai.",
    "Taar 2 wahi rahe. Fret 0 se 2 par jao aur khuli B ke baad C♯ suno.", "khuli fret sharp"
  ],
  "Open strings ka chhota riff": [
    "Apne dost ki knock socho. Kuch tap baar-baar wahi order mein aayein toh pattern yaad ho jaata hai.",
    "Pehli do taaron ka tukda akela bajaao. Phir agla tukda jodo aur poora order suno.", "riff phrase khuli"
  ],
  "Index se fret 1": [
    "Darwaze ki ghanti ungli ke sire se dabate ho. Fret ke paas bhi ungli ka sira lagao, poora haath seedha na bichhao.",
    "Angoothe ke bagal wali ungli 1. Use thoda ghumav dekar fret wire ke bilkul pehle pakdo.", "finger fret fretboard"
  ],
  "Finger 1 aur 2": [
    "Pencil uthana aur phir eraser uthana do alag chhote kaam hain. Yahan fret badalna pehla kaam, taar bajana doosra.",
    "1 ka sira fret 1 par. 2 ka sira fret 2 par. Pehle rakhna, phir bajana.", "finger fret pluck"
  ],
  "Ring wali ungli": [
    "Haath kholkar ring ki jagah socho. Anguthi wali ungli middle ke baad aati hai aur fret ladder mein teesra kadam leti hai.",
    "Ungli 3 ko fret 3 par rakho. Kabhi 2 se 3 par galat taar chhoo jaaye toh haath dheere ghumao.", "finger fret taar"
  ],
  "Pinky ka chhota step": [
    "Chhoti ungli se table par halka tap karo. Shuru mein doosri ungliyon jitna zor na aaye, tab bhi tap sahi jagah ho sakta hai.",
    "Fret 4 ke liye chhoti ungli 4. Poora haath kasna mat. Pehle halki koshish, phir ek baar suno.", "finger fret pluck"
  ],
  "Chaar-fret ladder": [
    "Char seedhiyan 1, 2, 3, 4 chadho, phir wapas. Har kadam ki jagah alag, ginti barabar.",
    "Dheere 1–2–3–4, phir 4–3–2–1. Har sur ke beech barabar waqt rakho.", "fret finger step"
  ],
  "Do taaron ki ladder": [
    "Notebook ki pehli line par 1–2–3–4 likho. Doosri line par wahi cheez likho. Line badli, number wahi.",
    "B taar par pehle pattern poora karo. Phir agali taar ko dekho aur 1 par dobara shuru karo.", "taar fret finger"
  ],
  "Same fret, nayi taar": [
    "Building ka doosra floor do alag towers mein ho sakta hai. Number wahi, jagah alag.",
    "Fret 2 yaad rakho, par har baar taar ka naam pehle bolo. A, D, G teen alag taaren hain.", "taar fret tab"
  ],
  "Ek taar skip karo": [
    "Hopscotch mein ek ghar chhodkar agle par pair rakhta hai. A aur G ke beech D ko aise chhodna hai.",
    "Ungli pehle manzil tak le jao. Phir sirf wahi taar chhedo. Beech mein sweep karoge toh D baj sakti hai.", "taar pluck tab"
  ],
  "Fret 5 par nayi position": [
    "School ki pehli bench se paanchvi bench tak poora bag le jaate ho. Sirf ek haath door tak kheenchna mushkil hota hai.",
    "Fret 5 par poora haath le jao. Phir paas ke 6 aur 7 ko chhote kadam ki tarah dekho.", "fret fretboard finger"
  ],
  "Wahi E do jagah": [
    "Ek hi jagah pahunchne ke do raaste hote hain. B taar ka fret 5 aur khuli patli e dono E4 tak pahunchte hain.",
    "Pehle 1:0, phir 2:5 suno. Sur ki oonchaai barabar hai, lekin tab mein di hui taar use karo.", "pitch tab interval"
  ],
  "Har click par ek note": [
    "Ghadi ki barabar tik-tik par taali do. Ek tik par ek taali, jaise ek click par ek sur.",
    "Pehli chaar tik bas suno. Phir agle 1 par bajana shuru karo. Metronome se race nahi lagani.", "beat metro quarter"
  ],
  "Do beat tak ring": [
    "Darwaze ki ghanti ek baar dabao toh awaaz kuch der chalti hai. Do counts ke liye ek baar taar chhedo.",
    "1 par bajaao, 2 par suno, 3 par agla sur. Beech wale number par naya pluck nahi.", "hold beat metro"
  ],
  "Khali beat ko chhodo": [
    "Chhupam-chhupai ki ginti mein 2 ko mann mein bolo aur awaaz na nikalo. Time phir bhi aage chalta hai.",
    "Khali beat ko bhi gino. Ungli taar ke paas ready rakho aur agle target tak chup raho.", "rest beat metro"
  ],
  "1 aur 2 aur": [
    "Pair se bade kadam, haath se beech ki taali. Dono ke beech ka faasla ab aadha ho gaya.",
    "Bolo ‘1-aur 2-aur’. Chaar bol sab barabar doori par. Pehle bolkar, phir taar ke saath.", "beat eighth off"
  ],
  "Quarter aur eighth mix": [
    "Ek roti poori, doosri do barabar hisson mein. Kul waqt dono ka utna hi hai, bas doosri mein do tukde sunte hain.",
    "Single note aur do jaldi notes ke jode ko alag pehchaano. Joda khatam ho toh agle main click ka wait.", "quarter eighth beat"
  ],
  "Beat ke beech par shuru": [
    "Pair zameen par lage toh 1. Pair wapas uthe toh ‘aur’. Dono mein se beech wali jagah par taar chhedna hai.",
    "Pair ki main beat ko na badlo. Haath ko kabhi click aur kabhi uske beech mein chalne do.", "off beat metro"
  ],
  "Teen beats ka round": [
    "Teen kadamon ka ghoomna socho. 1 par bada kadam, 2 aur 3 par halki chaal. Phir dobara 1.",
    "Count zor se bolo ‘ek-do-teen, ek-do-teen’. Har naya group chauthi beat ki jagah 1 se shuru.", "meter bar accent"
  ],
  "6/8 ka jhoola": [
    "Jhoola do taraf jaata hai. Har taraf ke chhote teen bol gino. ‘Ek-do-teen’ aur ‘chaar-paanch-chhe’.",
    "1 aur 4 par mann mein halka zor. 2, 3, 5, 6 ko smooth rakho.", "meter eighth accent"
  ],
  "Beat 4 ke baad pickup": [
    "Bolne se pehle chhota sa ‘sun’ kehna, phir main baat. Pickup waali note us chhote ‘sun’ jaisi hai.",
    "Chhoti note se agli 1 ki taraf jao. Main 1 par pahunchne ki jaldi mein pickup ko skip mat karo.", "pickup off bar"
  ],
  "Beat ki mini performance": [
    "March mein kadam ek jaisi chaal rakhte hain, chahe beech mein tum haath hilaao. Isi tarah sur badle, beat pakki rahe.",
    "Agar galti ho toh pehla target yaad karo, phir slow speed par ek poora round bajao.", "beat tempo phrase"
  ],
  "Em ki pehli grip": [
    "Do darwazon ke button dabao aur baaki darwaze khule rehne do. Em mein sirf do taaron ko fret 2 par pakadna hai.",
    "Moti E khuli, A2, D2, phir G, B aur e khuli. Pehle ek-ek taar suno, phir sab par halka sweep.", "shape chord strum"
  ],
  "Am mein ek taar chup": [
    "Chhe logon mein se pehle ko chup aur baaki paanch ko gaane do. Am mein moti E ka turn nahi hai.",
    "Sweep taar 5 yani A se shuru karo. D2, G2 aur B1 pakdo. Patli e ko khula chhodo.", "mute shape bass"
  ],
  "C major ki seedhi": [
    "Teen ungliyan aise alag levels par dekho jaise chhoti seedhi ki 3, 2, 1. Baaki taaron ko unki jagah khula chhodo.",
    "A3, D2 aur B1 pehle dhoondho. G aur patli e khuli, moti E chup.", "shape fret mute"
  ],
  "G major ki chhe taar": [
    "Jaise poora curtain ek kinaare se doosre tak kholte ho, G ke is sweep mein chhe taaren cover hoti hain.",
    "Moti E3 se shuru. A2 aur patli e3 ke beech ki khuli taaren bhi suno.", "chord bass strum"
  ],
  "D major ki chaar taar": [
    "Chhe button ki line ke aakhri chaar button use karne hain. Pehla sahi button dhoondhne se extra awaaz bachti hai.",
    "Khuli D yani taar 4 se shuru. G2, B3 aur patli e2. E aur A neeche ki bass taraf chup.", "shape mute bass"
  ],
  "E major se Em compare": [
    "Nimbu ki ek boond se poore sharbat ka swaad badal sakta hai. Chord mein G ki ek jagah badalne par uska rang badalta hai.",
    "A2 aur D2 dono mein wahi. E major mein G1, Em mein G khuli. Us taar ko alag se suno.", "major third chord"
  ],
  "A major se Am compare": [
    "Teen switch mein se ek ko doosri jagah karo, baaki wahi. Yahan B taar waala switch badalta hai.",
    "A ko khula rakho. B taar ka fret 2 se 1 ho toh A major se Am banta hai.", "major third shape"
  ],
  "D minor ka chhota farq": [
    "Photo mein ek bulb ka shade badal do toh poora scene alag lag sakta hai. D se Dm mein sirf ek tez sur badalta hai.",
    "Patli e par D major fret 2, Dm fret 1. Dono ko pehle alag, phir poori chord mein suno.", "major fret shape"
  ],
  "E7 ka naya rang": [
    "Ek hi dhun mein naya jawab aane jaisa. D taar khuli hone par uski awaaz chord mein ek alag rang jodti hai.",
    "E major mein D2. E7 mein D0. Baaki shape par khaas dhyaan do ki woh na badle.", "seventh chord khuli"
  ],
  "Dsus2, Dsus4, D": [
    "Sawaal bolkar thoda rukna, phir jawaab dena. In teen chordon ka aakhri D waise settle ho sakta hai.",
    "Patli e ko 0, 3 aur 2 ke order mein badlo. Neeche ki D ko anchor ki tarah suno.", "sus chord fret"
  ],
  "Em se G ki taraf": [
    "Dance mein pair ki chaal saath rehti hai, chahe haath pose badal le. Chord badlo par strum ki chaal waise hi.",
    "Em ke aakhri count par G ki jagah dekho. Agle count par G par land karo.", "chordline shape beat"
  ],
  "Am se C ka anchor": [
    "Bag uthaate waqt ek haath handle par reh jaaye aur doosra badle, toh badlav chhota hota hai.",
    "B1 aur D2 dono chordon mein common hain. Asli guitar par inke haath ko wahin rehne do, phir balance wala fret badlo.", "shape fret chordline"
  ],
  "G se D chhota sweep": [
    "Bada brush poori page par chala, chhota brush sirf aakhri hissa par. G se D mein sweep ka start aage jaata hai.",
    "G mein 6 se 1. D mein 4 se 1. Pehli taar par nazar rakhkar hi strum shuru karo.", "strum mute chordline"
  ],
  "C–G–Am–F": [
    "Chaar jagah ka round socho. Har jagah ka apna rang, par unka order repeat hota hai.",
    "C–G aur Am–F do chhote pairs banaakar karo. Phir beech ka G se Am jod do.", "chordline key shape"
  ],
  "G–C–D–G": [
    "Ghar se park, dukaan aur phir ghar. Aakhri G mein shuruaat waali awaaz lautkar aati hai.",
    "G se C, phir D, phir G. D se laute toh G ki moti taar dobara shamil karo.", "chordline cadence bass"
  ],
  "Down-up practice": [
    "Rang bharte waqt brush ek baar neeche, ek baar upar jaata hai. Dono raaste par alag awaaz nikalo.",
    "↓ par 6 se 1. ↑ par 1 se 6. Dono sweeps dheere karo aur teer pehle dekho.", "direction strum beat"
  ],
  "Bass aur poora chord": [
    "Pehle dhol ki neechi thap, phir poore group ki awaaz. Bass aur chord ka kaam alag sunai deta hai.",
    "Sabse pehle marked moti taar. Agle target par baaki chord. Dono ko ek saath mat jodo.", "bass chord arpeggio"
  ],
  "A–D–E waqt par": [
    "Teen stations par train rukti hai, par ghadi sab jagah ek hi speed se chalti hai.",
    "A, D, E ki pehli taar alag pehchaano. Beat ke aane se pehle agla shape nazar se pakdo.", "key chordline metro"
  ],
  "2 aur 4 par accent": [
    "Chaar taaliyan do. Doosri aur chauthi ko thoda zor do, lekin taaliyon ke beech ka faasla barabar rahe.",
    "1 aur 3 soft. 2 aur 4 thode ubhar ke. Zor badle, speed aur taar ka selection wahi.", "accent beat strum"
  ],
  "Chord change offbeat par": [
    "Pair seedhe number bolta rahe, aur tum beech ke ‘aur’ par halka sa mod lo. Wahi chord change ki nayi jagah hai.",
    "Timer slow karo. Pair ki beat ko barabar rakhkar shape beech mein badlo.", "off sync chordline"
  ],
  "C major ka saaf map": [
    "Seedhi ke suron ko C se shuru karke padosi suron se guzro. Agla C wapas wahi naam, upar wali manzil.",
    "A taar 3 par shuru karo. Jab taar badle, tab ka pehla number pehle dekho.", "scale key octave"
  ],
  "G major aur F♯": [
    "Seedhi mein ek kadam ka nishaan badla. F waali jagah ab F♯ hai, baaki scale ko waise gino.",
    "D taar fret 4 par F♯. Uske baad khuli G tak dheere jao.", "scale sharp step"
  ],
  "D major mein do sharps": [
    "Do darwazon par nayi chhoti chaabi ka nishaan hai. F aur C ko ek-ek kadam upar le jaana hai.",
    "F♯ aur C♯ yaad karo. Khuli D aur scale ke aakhri D ka naam ek hi hai.", "scale sharp octave"
  ],
  "E natural minor": [
    "Wahi building mein doosri seedhi ka feel. E ko ghar samjho, aur G ki thodi neechi pehchaan suno.",
    "E se G tak rukkar suno. E minor ko jaldi se upar-neeche bajane se pehle is farq ko pakdo.", "scale major third"
  ],
  "E minor pentatonic": [
    "Paanch rangon se bhi painting ban sakti hai. Is dhun ke paanch rang E, G, A, B aur D hain.",
    "E ko ghar maano. Har chhote tukde ke baad E par lautkar suno.", "pentatonic scale root"
  ],
  "A minor pentatonic box": [
    "Ghar ke aas-paas ki chaar galiyon ka naksha, jahan se bahar jaaye bina kaafi raaste mil jaate hain.",
    "Fret 5 ko base banao. 7 aur 8 ke liye bas paas wali ungliyan use karo.", "pentatonic fretboard fret"
  ],
  "Major third aur minor third": [
    "Do raaston ka pehla point wahi, ek ki doori teen chhote kadam aur doosre ki chaar. Bas ek kadam se feel badalta hai.",
    "E ke baad G suno, phir E ke baad G♯. Dono ke doosre sur par dhyaan do.", "third interval step"
  ],
  "Root aur perfect fifth": [
    "Pehla sur ghar ka pata hai. Doosra usse ek tay doori par milta hai. Ghar badle tab bhi woh rishta wahi ho sakta hai.",
    "Khuli E ke baad A taar fret 2 par B suno. Har pair ki shuruaat ka sur pakdo.", "root fifth interval"
  ],
  "Octave shape": [
    "Lift mein same flat number do floors par mil sakta hai. Yahan naam same aur pitch oonchi hai.",
    "A3 ka C aur G5 ka C suno. Dono ke beech D taar ko chhedna nahi.", "octave pitch tab"
  ],
  "Scale se sawaal-jawaab": [
    "‘Kahan ja rahe ho?’ ke sur aakhir mein upar jaate hain. ‘Ghar’ ke jawaab mein awaaz thahar sakti hai. Dhun ko aise bolne do.",
    "Pehle tukda bajakar ek chhota gap. Jawaab mein C par wapas thahro.", "phrase scale key"
  ],
  "Low E rock riff": [
    "Jaise doston ki ek pehchaani knock, chhota pattern baar-baar sunte hi tumhe pata chal jaata hai kaun.",
    "Khuli E ko steady rakho. E ke baad 3 aur 5 ka chhota mod suno.", "riff khuli beat"
  ],
  "E5 aur G5": [
    "Do buniyadi rang saath rakho. Root aur fifth ka jod bahut saaf sunaai deta hai.",
    "Pehli teen moti taaren hi chhedo. Patli taraf extra sweep se chord badal jayega.", "power root fifth"
  ],
  "Movable power chord ladder": [
    "Ek hi stamp ko paper par thoda aage lagaao. Shape wahi rehti hai, jagah nayi.",
    "Root ki jagah dekho. Saath wali ungliyon ka faasla same rakhkar shape aage le jao.", "shape power interval"
  ],
  "A-string power roots": [
    "Pattern ko notebook ki agali line par likho to shuru wahi se karna padega. Ab root ki line A hai.",
    "Sweep ki shuruaat taar 5 se karo. Moti E ko chup rakhna yaad karo.", "power root mute"
  ],
  "Blues ki blue note": [
    "Khane mein ek lahja ya chhota teekha bite. Blue note ka rang aata hai, phir paas ka sur pakadkar thahar sakte ho.",
    "A taar fret 6 chhedo, phir fret 7. Dono ke beech chhota kadam saaf suno.", "blue scale step"
  ],
  "Blues ka long-short feel": [
    "Jhoola aage thaharta aur wapas jaldi aata mehsoos ho sakta hai. Long-short bolne par dono notes ki feeling alag lagti hai.",
    "‘Daaa-ba’ bolo. Pair main beat par, dono haath ke sur us main beat ke beech.", "swing beat metro"
  ],
  "A7–D7–E7": [
    "Teen stops ki ek chhoti yatra. Har stop par awaaz ka rang badalta hai aur A7 ghar ka feel deta hai.",
    "Chord naam ke saath ‘7’ bhi padho. Bass se shuru karke har shape pehchaano.", "blues seventh chordline"
  ],
  "12-bar blues ka naksha": [
    "Barah dibbon ki train socho. Har dibbe mein chaar count. Kaunse dibbe mein chord badlegi, pehle ginke dekho.",
    "Pehle chaar bars A7. Phir do D7, phir do A7. Aakhri chaar ka naya order tab mein dekho.", "blues bar chordline"
  ],
  "Chhota blues turnaround": [
    "Roundabout par aakhri turn wapas pehli gali par le aata hai. Chhota ending tukda bhi aisi yaatra karta hai.",
    "Aakhri A par thodi der suno. Phir pehle sur par jaane ki feeling pakdo.", "turn phrase bass"
  ],
  "Apna blues jawaab": [
    "Sawaal puchhne ke baad saamne wale ko jawaab dene ki jagah chahiye. Dhun mein bhi chhota gap zaroori ho sakta hai.",
    "Do tukde alag bajao. Beech ki khamoshi gino, phir jawaab do.", "phrase rest blues"
  ],
  "Em ko todkar bajao": [
    "Ek poori mala ko daane gin kar dekho. Chord wahi, par ab har taar ek-ek karke sunai degi.",
    "Em ki shape rakho. Taaron ko baari se chhedo. Ek sweep se saari ek saath nahi.", "arpeggio shape pluck"
  ],
  "Am mein thumb ki bass": [
    "Angoothe ki neechi thap par baaki ungliyon ka halka jawaab. Jaise dhol aur ghanti alag kaam karte hain.",
    "Asli guitar par pehle khuli A ko angoothe se chhedo. Lab par pehle wahi A target dhoondho.", "fingerstyle bass arpeggio"
  ],
  "C mein alternate bass": [
    "Do pair se chalna. Pehle ek, phir doosra. Neeche ke do sur bhi baari se lautkar chaal banate hain.",
    "Pehle C aur E ke bass ko alag karo. Phir beech ki patli taaren jodo.", "alternate bass fingerstyle"
  ],
  "G ka rolling pattern": [
    "Ek-ek boond girkar halki lehar banati hai. Chaar ya paanch sur alag aate hue bhi ek flow ban sakte hain.",
    "Sequence ko pehle do chhote tukdon mein bajaao. Phir dono ko bina rukke jodo.", "arpeggio phrase fingerstyle"
  ],
  "D ki chaar-note wave": [
    "Seaside par chhoti lehar pehle upar uthti aur phir neeche aati hai. Chaar taaron ka pattern bhi upar-neeche chalega.",
    "Neechi D pehli. Phir patli taraf jao aur tab ke order mein laut aao.", "arpeggio bass phrase"
  ],
  "Em–C broken chords": [
    "Ek hi kadam ki chaal do alag farsh par karo. Finger ka rhythm wahi, chord ki awaaz nayi.",
    "Har group ke start par uska bass pehchaano. Upar ki taaron ka order tab se dekho.", "arpeggio chordline bass"
  ],
  "Fingerstyle waltz": [
    "Dance ginti mein 1 par bada kadam aur 2, 3 par chhote. Guitar mein 1 par bass aur baaki par patli taar.", 
    "Har 1 ka bass pakka karo. 2 aur 3 par halka chhedo, phir dobara 1.", "meter fingerstyle bass"
  ],
  "Travis-style bass movement": [
    "Pair baari se chalein aur tum saath gungunao. Angoothe ki do bass taaren chalti rahein aur patli taaron ki dhun unke beech aaye.",
    "Pehle bass akeli, phir ek patli taar jodo. Dono haathon ko ek saath tez karne ki zaroorat nahi.", "alternate fingerstyle beat"
  ],
  "Open seventh ki sparkle": [
    "Ek hi painting mein chhoti chamak add karo. Seventh chord mein us extra sur ko ek-ek karke sun sakte ho.",
    "Tab mein fret 0 aaye toh taar khuli rakho. Agar poori shape confuse kare, pehle har taar alag suno.", "seventh arpeggio khuli"
  ],
  "Fingerstyle mini piece": [
    "Ghar ka raasta yaad ho jaaye toh chalte waqt aas-paas bhi dekh paate ho. Pehle bass ka raasta yaad karo, phir patli taaron par dhyaan.",
    "Am se F ko akela do baar jodo. Phir C aur G ke saath poora tukda khelo.", "fingerstyle bass phrase"
  ],
  "F barre ka blueprint": [
    "Ek chhota seedha scale ek hi line par kai taaron ko pakadta hua socho. F barre mein ungli 1 us line par hoti hai.",
    "Lab par guide se fret 1 targets dekho. Asli guitar par har taar alag chhedkar pata karo woh saaf sunai de rahi hai ya nahi.", "barre finger fret"
  ],
  "E-shape barre ko move karo": [
    "Notebook par ek hi stencil ko alag jagah slide karo. Shape wahi magar nishaan doosri jagah.",
    "Fret 1, 3, 5 par root dekho. Ungliyon ka rishta wahi rakhkar poora group move karo.", "barre shape root"
  ],
  "Major barre se minor": [
    "Ek chhote tukde ka color badlo aur zaroori fark poori picture mein dikh jaata hai. Is shape mein G taar ki jagah badlegi.",
    "F phir Fm suno. G taar par kaunsi awaaz badli, chord ko baari se chhedkar suno.", "barre major third"
  ],
  "A-shape B minor barre": [
    "Chhote ghar mein entry ab doosre darwaze se hai. Bm ki shuruaat moti E se nahi, A taar ki root se hai.",
    "A taar fret 2 ko root rakho. Moti E tab tak chup jab tak pattern usse na kahe.", "barre root mute"
  ],
  "A-shape major/minor badlo": [
    "Switchboard ka eklota switch neeche karo, doosre wahi. Bass suno aur upar badli awaaz dhundho.",
    "B aur Bm mein B taar ka fret compare karo. Pehle sur alag, phir poori chord.", "shape major third"
  ],
  "Sirf teen taaron ka triad": [
    "Teen rang bhi chhoti tasveer poori kar sakte hain. Root, third aur fifth se chord ki pehchaan milti hai.",
    "Sirf G, B aur patli e par rehna hai. D ko chhedoge toh ek extra taar bajegi.", "triad root fifth"
  ],
  "C ki teen inversions": [
    "Teen dost wahi hain. Photo mein bas har baar koi aur sabse aage khada. Neeche waala sur aise badal raha hai.",
    "Har shape ka sabse neecha sur pehle akela suno. Phir poori chord. C naam waali pehchaan suno.", "inversion triad bass"
  ],
  "Pass-paas chord voices": [
    "Bagal ki kursi par jaane ke liye poora kamra paar karne ki zaroorat nahi. Paas ki chord position se awaaz smooth badal sakti hai.",
    "Dekho kaunsi ungli apni jagah reh sakti hai, aur kaunsi paas ke fret par jayegi.", "voice shape chordline"
  ],
  "Three-note jazz shells": [
    "Ghar ka sirf zaroori dhancha socho. Teen suron se bhi chord ka rang reh sakta hai.",
    "Jahan beech ki taar chup hai, uske upar sweep mat karo. Sahi taar ek-ek karke bajao.", "shell mute cadence"
  ],
  "Same progression nayi key mein": [
    "Wahi rhyme ko thoda ooncha gaa sakte ho. Har sur ka rishta waise rehta hai, bas starting jagah badalti hai.",
    "C se shuru hone wala round aur G se shuru hone wala round baari se suno. Dono ka ‘ghar wapas’ pehchaano.", "transpose key chordline"
  ],
  "Triplet ko teen hisson mein baanto": [
    "Ek hi samay mein teen barabar taaliyan bharni hain, jaise ek roti ke teen barabar tukde.",
    "Foot tap ke beech ‘1-la-li’ bolo. ‘Li’ ko agle tap se bilkul chipka mat do.", "triplet beat metro"
  ],
  "Dotted rhythm ka long-short": [
    "Ek roti ke chaar barabar tukde socho. Pehle sur ko teen tukdon jitna waqt, doosre ko ek.",
    "Dheere 1-2-3 chalta pehla sur aur 4 par chhota sur socho. Agle main beat par phir se 1.", "dotted beat eighth"
  ],
  "Gallop mein ek wide, do close": [
    "Ghode ke ‘daa-da-da’ jaisa bol. Pehla tukda lamba, agle do jaldi aur barabar.",
    "Pehle bolkar pattern yaad karo. Phir ek hi taar par karo aur ant mein fret badlo.", "gallop beat tempo"
  ],
  "5/4 riff ka ghoomna": [
    "Paanch kadam 3 aur 2 mein baanto. Jaise ‘ek-do-teen, ek-do’, phir phir wahi chhota ghoomna.",
    "Badi ginti 1, 2, 3, 4, 5 bolo. 1 aur 4 ko halka zor, 5 ke baad phir 1.", "meter bar accent"
  ],
  "D Dorian ka bright sixth": [
    "Ek hi raaste par ek naya rang ka darwaza. D minor jaisi chaal mein B natural ka rang alag sunai deta hai.",
    "D ko base jaisa suno. B natural tak jao aur wapas D par aakar farq pehchaano.", "mode scale key"
  ],
  "Position jump aur landing": [
    "Do pathron par kadam rakhne ke liye pehle agla pathar dekho, phir pair le jao. Fret jump par bhi nazar pehle manzil par.",
    "Naye fret ko pehle aankh se pakdo. Phir haath move karo. Pluck tabhi jab wahan pahunch jao.", "fretboard fret phrase"
  ],
  "Sliding sound ka idea": [
    "Seedhi par chhote kadam alag hote hain. Slide par beech ki jagah se bhi guzarte ho. Asli guitar mein beech ki awaaz bhi sun sakte ho.",
    "Lab mein pehle 5 aur 7 ki exact jagah dhoondho. Asli taar par ungli ko saath sarakane ka feel alag se aayega.", "slide fret pitch"
  ],
  "Jazz cadence ke chord tones": [
    "Sawaal ke baad ‘achchha, samajh gaya’ jaisa sukoon. Dm7 se G7 hokar Cmaj7 tak jaakar us sukoon ko suno.",
    "Har chord ka bass pehle pehchaano. Phir do aur zaroori sur suno, phir agla chord.", "cadence shell seventh"
  ],
  "Pulse ke against syncopation": [
    "Jaise pair ki ek seedhi chaal par taali kabhi kadam ke beech mein aaye aur dhyaan kheench le.",
    "Metronome ko main chaal do. Chord ka ‘aur’ alag bolo, phir us bol par sahi teer se strum.", "sync off direction"
  ],
  "Capstone original phrase": [
    "Chhoti kahani mein pehli line, jawaab aur ending hoti hai. Neeche ke sur se baat shuru, patli taaron se jawaab, aakhri A par thahraav.",
    "Poore tukde ko teen hisson mein suno. Jis hisse mein galti aaye use do baar dheere bajaakar phir jodo.", "phrase cadence tempo"
  ]
};

const zeroWords = [
  [/chord|shape|jod|do taar saath/i, "chord shape strum"],
  [/ginti|beat|ruk|tali|taali|sannata/i, "beat metro rest"],
  [/patl|mot|oonch|neech|unch/i, "taar pitch khuli"],
  [/fret|gardan|ungli|dab/i, "fret fretboard finger"],
  [/tab|map|number/i, "tab taar fret"],
  [/pluc|chhed|tara|taar/i, "taar sur pluck"]
];

const fallback = [
  "Ginti ke chhote game jaisa socho. Pehle sahi taar pehchaano, phir uski awaaz ko yaad rakho.",
  "Demo ka pehla tukda suno. Pehle wahi ek baar karo, phir agla step jodo.", "taar sur tab"
];

export function helpFor(chapter = {}) {
  const title = typeof chapter.title === "string" ? chapter.title : "";
  const topic = typeof chapter.topic === "string" ? chapter.topic : title.split(" · ")[0];
  const zero = chapter.courseId === "zero";
  const row = Object.hasOwn(guides, topic) ? guides[topic] : fallback;
  const keyList = zero
    ? zeroWords.find(([pattern]) => pattern.test(title))?.[1] ?? "guitar taar sur"
    : row[2];
  return {
    example: zero && typeof chapter.example === "string" && chapter.example.trim() ? chapter.example : row[0],
    remember: zero && typeof chapter.tip === "string" && chapter.tip.trim() ? chapter.tip : row[1],
    words: keyList.split(" ").map(key => wordsByKey[key])
  };
}
