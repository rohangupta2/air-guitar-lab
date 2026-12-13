const level = "Bilkul naya";

const note = (string, fret = 0, finger) => finger === undefined ? { string, fret } : { string, fret, finger };
const at = (beat, ...notes) => ({ beat, notes });
const sweep = (beat, direction, ...notes) => ({ beat, notes, direction });
const recall = (question, choices, answer, why) => ({ question, choices, answer, why });

const motiE = note(0);
const patliE = note(5);
const aKhuli = note(1);
const dKhuli = note(2);
const bKhuli = note(4);
const pehliJagah = note(5, 1, 1);
const doosriJagah = note(5, 2, 2);
const teesriJagah = note(5, 3, 3);
const chauthiJagah = note(5, 4, 4);
const emA = note(1, 2, 2);
const emD = note(2, 2, 3);
const em = [motiE, emA, emD, note(3), bKhuli, patliE];

const lessons = [
  {
    title: "Pehli awaaz bajao",
    explain: "Guitar ki lambi lakeeron ko taar bolte hain. Ek taar chhedoge toh ek awaaz niklegi. Aaj bas ek baar awaaz nikalni hai.",
    example: "Rubber band ko halka kheench kar chhodo toh woh hilta hai. Guitar ki taar bhi bajkar hilti hai.",
    steps: [
      "Guitar par sabse upar wali moti taar dekho. Uske paas 6 likha hai.",
      "Abhi taar ko baaye taraf kahin dabana nahi hai. Daaye taraf bade gol chhed ke upar 6 wali taar ko ek baar chhoo kar bajao.",
      "Mouse se taar par dabao. Camera mein haath ki ungli taar ke paar le jao. Phir ruk kar awaaz suno."
    ],
    tip: "Guitar ka naam ya sur abhi yaad karne ki zarurat nahi. Ek awaaz sun li, kaam ho gaya.",
    recall: recall("Aaj ek awaaz nikaalne ke liye kya karna hai?", ["Saari taaren ek saath bajani hain", "Moti taar ek baar bajani hai", "Taar ko baaye taraf dabana hai"], 1,
      "Bas moti taar ek baar bajao. Uska hilna dekho aur awaaz suno."),
    events: [at(0, motiE)]
  },
  {
    title: "Ab patli taar bajao",
    explain: "Sabse neeche wali taar patli hai. Uske paas 1 likha hai. Is baar bas uski awaaz sunenge.",
    example: "Bada dhol gehra bolta hai. Chhoti seeti ki awaaz zyada oonchi lagti hai.",
    steps: [
      "Sabse neeche 1 wali lakeer dhoondho.",
      "Gol chhed ke paas isi taar ko ek baar bajao. Baaye taraf kuch mat dabao.",
      "Awaaz suno. Pichhli moti taar se ye thodi upar lag rahi hai?"
    ],
    tip: "1 ko dekhkar upar se mat gino. Guitar par taaron ke number upar 6 se neeche 1 aate hain.",
    recall: recall("Patli 1 wali taar screen mein kahaan hai?", ["Sabse neeche", "Beech mein", "Sabse upar"], 0,
      "Patli 1 neeche hai. Moti 6 upar hai."),
    events: [at(0, patliE)]
  },
  {
    title: "Gehri awaaz aur oonchi awaaz",
    explain: "Sur ka matlab hai awaaz kitni oonchi ya gehri lagti hai. Dheere ya zor se bajana awaaz ki zor se judi baat hai, sur ki nahi.",
    example: "Jab koi ek hi seeti dheere aur phir zor se bajata hai, seeti wahi rehti hai. Sirf uska zor badalta hai.",
    steps: [
      "Pehle moti 6 ko bajao. Gehri awaaz par dhyan do.",
      "Phir patli 1 bajao. Ye oonchi awaaz hai.",
      "Ek baar phir isi tarah 6, phir 1. Dono ko ek jaisa halka bajane ki koshish karo."
    ],
    tip: "Sunne mein farq na aaye toh pehle ek ka namuna suno, phir doosra. Abhi sur ka naam yaad nahi karna.",
    recall: recall("Kaunsi taar ka sur zyada ooncha sunai diya?", ["Moti 6", "Dono ka sur bilkul ek jaisa hai", "Patli 1"], 2,
      "Patli 1 zyada oonchi sunai deti hai. Moti 6 zyada gehri."),
    events: [at(0, motiE), at(1, patliE), at(2, motiE), at(3, patliE)]
  },
  {
    title: "Taaron ko number se dhoondho",
    explain: "Jis tarah building ke har darwaaze pe number hota hai, guitar ki har taar ka bhi number hai. Screen par upar 6 aur uske bilkul neeche 5 hai.",
    example: "Do darwaaze ek jaise dikhein toh unke number dekhkar pata chalta hai kaunsa kholna hai.",
    steps: [
      "Upar wali moti 6 par dekho. Uske turant neeche 5 hai.",
      "Pehle 6 bajao. Phir zara neeche wali 5 taar ko alag se bajao.",
      "Ab 5, phir 6. Dono baar gol chhed ke paas bajao."
    ],
    tip: "Galti se do taaren baj jaayein toh haath kam hilao. Ek taar ki lakeer ke bas thoda upar se thoda neeche.",
    recall: recall("6 ke turant neeche kaunsi taar hai?", ["5", "1", "4"], 0,
      "Upar se number 6, 5, 4, 3, 2, 1 hote hain."),
    events: [at(0, motiE), at(1, aKhuli), at(2, aKhuli), at(3, motiE)]
  },
  {
    title: "Yaad karo — 6, 1, 5",
    explain: "Ab teen pehchaani taaren milengi. Har baar pehle number dekho, fir taar bajao. Jaldi ki zarurat nahi.",
    example: "Ghar ki chaabi, almari ki chaabi aur cycle ki chaabi mein sahi chaabi chunte ho. Yahaan bhi har awaaz ke liye sahi taar chuno.",
    steps: [
      "Pehli awaaz moti 6 se nikalo.",
      "Doosri awaaz neeche ki patli 1 se nikalo.",
      "Teesri awaaz moti 6 ke neeche wali 5 se nikalo. Phir 6 par laut aao."
    ],
    tip: "Bhool jao toh sabse pehle 6 aur 1 ke dono kinaare dhoondho. Beech ki taar phir aasani se milegi.",
    recall: recall("Agar 1 bhool jao toh sabse pehle kahaan dekhoge?", ["6 ke bilkul neeche", "Neeche ke kinaare par", "Taaron ke beech"], 1,
      "Neeche ka kinaara patli 1 hai. Upar ka kinaara moti 6 hai."),
    milestone: true,
    events: [at(0, motiE), at(1, patliE), at(2, aKhuli), at(3, motiE)]
  },
  {
    title: "Dono haathon ka kaam",
    explain: "Ek haath taar ko chhedkar awaaz shuru karta hai. Doosra lambi lakdi par taar dabakar us awaaz ka sur badalta hai.",
    example: "Ek haath dibba pakde aur doosra uska dhakkan khole, waise hi dono haath milkar ek kaam karte hain.",
    steps: [
      "Baaye taraf lambi lakdi dekho. Yahin par aage hum taar dabayenge.",
      "Daaye taraf gol chhed dekho. Yahan par taar chhedkar bajayenge.",
      "Aaj bas gol chhed ke paas 6, phir 1 bajao. Doosre haath ko abhi aaraam do."
    ],
    tip: "Asli guitar milne par baith kar uska bada gol hissa pair par tikana. Gale wali lambi lakdi ko upar ki taraf halka rakho. Jis haath se bajate ho woh gol chhed ke paas rahe.",
    recall: recall("Is screen par taar kahaan chhedkar bajate hain?", ["Daaye taraf gol chhed ke paas", "Number wali lambi lakdi par", "Guitar ke bahar"], 0,
      "Gol chhed ke paas taar bajao. Lambi lakdi par taar daba kar sur badalte hain."),
    events: [at(0, motiE), at(1, patliE)]
  },
  {
    title: "Khuli taar ka matlab",
    explain: "Jab lambi lakdi par taar ko koi ungli nahi dabati, use khuli taar kehte hain. Iske liye 0 likhte hain.",
    example: "Jis darwaaze par tala nahi laga, use khula bolte hain. Khuli taar ko dabane ki zarurat nahi.",
    steps: [
      "Agar pehle se koi taar dabi nazar aaye toh dabav hatao.",
      "1 taar bina dabaye bajao. Ise likhte hain 1:0.",
      "Ab 2 taar bina dabaye bajao, phir waapas 1. Sab baar daaye taraf se bajao."
    ],
    tip: "1:0 ka pehla number taar batata hai. Doosra number 0 hai, yaani baaye taraf ungli nahi rakhni.",
    recall: recall("1:0 mein 0 ka matlab kya hai?", ["Bahut zor se bajao", "Pehli jagah par dabao", "Taar bina dabaye bajao"], 2,
      "0 yaani khuli taar. Sirf daaye taraf taar bajani hai."),
    events: [at(0, patliE), at(1, bKhuli), at(2, patliE)]
  },
  {
    title: "Pehli baar taar dabao",
    explain: "Lambi lakdi par chhoti metal ki lakirein hain. Do lakiron ke beech dabane ki jagah ko fret bolte hain. Sabse pehli jagah fret 1 hai.",
    example: "Seedhi par 1 likhi pehli paidan jaise, guitar par bhi 1 likhi jagah pehle aati hai.",
    steps: [
      "Sabse neeche 1 wali taar dekho. Baaye taraf fret 1 ki chamakti jagah dekho.",
      "Angoothe ke bagal wali ungli, yaani ungli 1, ki nok us jagah par lao. Asli guitar par jagah ki daaye metal lakir ke zara pehle dabao, lakir ke upar nahi.",
      "Ungli wahi rakhkar doosre haath se gol chhed ke paas 1 taar bajao. Awaaz aate hi ruk kar suno."
    ],
    tip: "Camera mein apni ungli aur nishaan milao. Mouse se isi jagah par dabao toh taar wahaan dab jaayegi.",
    recall: recall("Ungli 1 kaunsi hai?", ["Angoothe ke bagal wali", "Sabse chhoti ungli", "Angootha"], 0,
      "Angoothe ke bagal wali ungli ko ungli 1 kehte hain."),
    events: [at(0, pehliJagah), at(2, pehliJagah)]
  },
  {
    title: "Dabao, bajao, phir chhodo",
    explain: "Wahi taar daba kar bajao toh awaaz badalti hai. Ungli hata kar taar bajao toh phir khuli awaaz aati hai.",
    example: "Kapde ki lambi rassi ka ek hissa pakdo toh sirf bacha hua hissa hilega. Guitar par dabane se bhi hilne wala hissa chhota hota hai.",
    steps: [
      "Patli 1 khuli bajao. Yaani baaye taraf kuch mat dabao.",
      "Ungli 1 se isi taar ki fret 1 jagah dabao. Wahi taar phir bajao.",
      "Ab ungli poori hatao. Isi 1 taar ki khuli awaaz phir bajao."
    ],
    tip: "Pehle ungli ki jagah badlo, phir taar bajao. Dono kaam ek hi pal mein karna zaroori nahi.",
    recall: recall("Fret 1 se phir khuli awaaz paane ke liye kya karoge?", ["Taar aur zor se bajao", "Dabane wali ungli hatao", "Doosri taar bajao"], 1,
      "Ungli hatao aur wahi taar bajao. Ab ye phir 0, yaani khuli hai."),
    events: [at(0, patliE), at(1, pehliJagah), at(2, patliE)]
  },
  {
    title: "Doosri jagah aur beech wali ungli",
    explain: "Beech wali ungli ko ungli 2 bolte hain. Isi patli taar par fret 1 se fret 2 tak thoda daaye jaane se sur aur ooncha hota hai.",
    example: "Seedhi ki pehli paidan ke baad doosri paidan aati hai. Yahan bhi sur ek chhota kadam upar jaata hai.",
    steps: [
      "Patli 1 par fret 1 ko ungli 1 se dabakar bajao.",
      "Ab isi taar ki 2 wali jagah mein beech wali ungli lao. Ungli ki nok metal lakir ke zara pehle rakho.",
      "Is taar ko bajao. Phir pehli jagah par aakar awaaz ek baar aur suno."
    ],
    tip: "Taar wahi rehni chahiye. Sirf usi lakeer par 1 se 2 ki taraf jao.",
    recall: recall("Fret 2 par is baar kaunsi ungli rakhoge?", ["Sabse chhoti", "Angootha", "Beech wali"], 2,
      "Beech wali ungli 2 hai. Is abhyas mein isi se fret 2 dabayenge."),
    milestone: true,
    events: [at(0, pehliJagah), at(1, doosriJagah), at(2, pehliJagah)]
  },
  {
    title: "Anguthi wali ungli se teesri jagah",
    explain: "Beech wali ke baad anguthi wali ungli aati hai. Ise ungli 3 bolte hain. Is baar isi se patli 1 taar par teesri jagah dabayenge.",
    example: "Agar ungliyon ka chhota juloos lage, angoothe ke baad pehli, beech wali doosri, phir anguthi wali teesri.",
    steps: [
      "Anguthi wali ungli pehchaano aur uski nok ko halka mod kar rakho.",
      "Patli 1 ki 3 wali jagah par uski nok le jao. Gol chhed ke paas usi taar ko bajao.",
      "Ab wahi taar khuli bajao. Phir teesri jagah pakadkar dobara bajao."
    ],
    tip: "Asli guitar par ungli ko taar par seedha litaane ke bajaay uski nok se dabana. Paas wali taar ko aaraam se chhodo.",
    recall: recall("Ungli 3 kaunsi hai?", ["Anguthi wali", "Beech wali", "Angootha"], 0,
      "Anguthi wali ungli 3 hai. Beech wali 2 hai."),
    events: [at(0, teesriJagah), at(1, patliE), at(2, teesriJagah)]
  },
  {
    title: "Sabse chhoti ungli ka ek kadam",
    explain: "Sabse chhoti ungli ko ungli 4 bolte hain. Fret 4 tak ke ek chhote kaam mein bas uski nok sahi jagah laayenge.",
    example: "Chhota button dabane ke liye ungli ki nok kaafi hoti hai, poori mutthi ki zarurat nahi.",
    steps: [
      "Patli 1 taar ki fret 4 wali jagah dekho.",
      "Chhoti ungli ki nok wahan lao. Haath ko paas le aao taaki ungli ko bahut kheenchna na pade.",
      "Taar ek baar bajao. Ungli hatao, saans lo, phir waise hi ek baar dobara."
    ],
    tip: "Ungli na pahunche toh poora haath zara daaye khiskao. Kheenchne mein dard lage toh ruk jao.",
    recall: recall("Chhoti ungli door pad rahi ho toh kya karo?", ["Haath ko paas le aao", "Ungli zor se taano", "Taar bahut tez bajao"], 0,
      "Haath thoda paas laane se chhoti ungli ko kheenchna nahi padta."),
    events: [at(0, chauthiJagah), at(2, chauthiJagah)]
  },
  {
    title: "Yaad karo — ungli 1, 2, 3",
    explain: "Ab ungli 1, 2 aur 3 ko ek ke baad ek sahi jagah le jaana hai. Taar patli 1 hi rahegi.",
    example: "Teen dibbon mein alag-alag cheezein rakhne ki tarah, har ungli ki ek apni jagah hai.",
    steps: [
      "Patli 1 par angoothe ke bagal wali se fret 1 bajao.",
      "Isi taar par beech wali se fret 2, phir anguthi wali se fret 3 bajao.",
      "Aakhir mein ungli hata kar patli 1 ko khula bajao. Is baar awaaz ko pehchaano."
    ],
    tip: "Naam bhoolo toh angoothe ko ginti mein mat lo. Uske bagal se 1, 2, 3, 4 gino.",
    recall: recall("Fret 3 ke liye is abhyas mein kaunsi ungli chahiye?", ["Beech wali", "Anguthi wali", "Chhoti wali"], 1,
      "Is abhyas mein 1 par ungli 1, 2 par ungli 2, aur 3 par anguthi wali ungli 3."),
    events: [at(0, pehliJagah), at(1, doosriJagah), at(2, teesriJagah), at(3, patliE)]
  },
  {
    title: "Jagah wahi, taar nayi",
    explain: "Do taaron par ek hi fret number dabane se bhi unki awaaz alag hoti hai. Fret aur taar dono dekhne hain.",
    example: "Do alag sadkon par makaan number 1 ho sakta hai. Number ek hai, par makaan alag hain.",
    steps: [
      "Patli 1 taar par fret 1 dabao aur bajao.",
      "Ab ek taar upar jao. Yaani taar 2. Isi ki fret 1 jagah par wahi ungli lao aur bajao.",
      "Phir 1 ki fret 1 par waapas aao. Jagah ka number wahi, taar ka number badla."
    ],
    tip: "Har baar pehle taar ka number bolo, phir jagah ka number. Jaise “do taar, ek jagah”.",
    recall: recall("2:1 mein kaunsi taar bajegi?", ["Taar 1", "Taar 2", "Taar 6"], 1,
      "2:1 mein pehle 2 taar ka number hai, phir 1 dabane ki jagah."),
    events: [at(0, pehliJagah), at(1, note(4, 1, 1)), at(2, pehliJagah)]
  },
  {
    title: "Yaad karo — 6 khuli, 2 par pehli jagah",
    explain: "Purani moti awaaz aur nayi dabayi awaaz mila kar bajao. Ab do baatein yaad aa rahi hain, khuli taar aur fret.",
    example: "Purana ghar aur nayi dukaan ek hi gali mein dhoondh sakte ho. Purani pehchaan nayi jagah yaad rakhne mein madad karti hai.",
    steps: [
      "Sabse upar wali 6 ko bina dabaye bajao.",
      "Neeche ke paas 2 taar ki fret 1 par ungli 1 rakho aur 2 taar bajao.",
      "Phir ungli hatao. Upar ki 6 khuli aur aakhir mein neeche ki 1 khuli bajao."
    ],
    tip: "Agar taar badalte waqt ungli bhool jaaye toh pehle dono haath rok do. Sahi taar par haath jamao, phir bajao.",
    recall: recall("6:0 bajate waqt dabane wala haath kya karega?", ["Taar 6 ki pehli jagah dabayega", "Taar 2 ko chhedega", "Kuch nahi dabayega"], 2,
      "6:0 mein moti 6 khuli hai. Isliye baaye taraf se dabao nahi."),
    milestone: true,
    events: [at(0, motiE), at(1, note(4, 1, 1)), at(2, motiE), at(3, patliE)]
  },
  {
    title: "Dhadkan jaisa ek samaan waqt",
    explain: "Gaane mein baar-baar aane wala samaan thap beat hota hai. Jaise 1, 2, 3, 4 ek hi raftaar mein.",
    example: "Chalte waqt ek-do, ek-do ek jaisi doori par kadam padte hain. Beat bhi awaazon ko aisa samaan waqt deti hai.",
    steps: [
      "Pehle chahe toh pair se chaar dheemi thap do.",
      "Har thap par moti 6 ko ek baar bajao.",
      "Ab 'Beat ke saath' chuno. Pehle namuna suno, phir chaar thap ke saath chaar awaaz nikalo."
    ],
    tip: "Jaldi ho rahi hai toh pehle 'Apni speed' mein karo. Waqt ka hisaab baad mein lagaoge.",
    recall: recall("Chaar ek jaisi beat kaise hongi?", ["Samaan antar par", "Ek saath chaar", "Har baar alag raftaar par"], 0,
      "Beat ki thap lagataar samaan antar par aati hai."),
    events: [at(0, motiE), at(1, motiE), at(2, motiE), at(3, motiE)]
  },
  {
    title: "Chup rehna bhi bajane ka hissa hai",
    explain: "Kabhi gaane mein beat aati rehti hai, par hum taar nahi bajate. Us chhote khaali waqt ko rest kehte hain.",
    example: "Baat karte waqt shabdon ke beech mein thoda rukte ho. Wahi rukna baat ko saaf banata hai.",
    steps: [
      "Beat 1 par moti 6 bajao.",
      "Beat 2 par chup. Phir beat 3 par 6 dubara bajao.",
      "Beat 4 par phir chup. 'Beat ke saath' mein karke dekho taaki khaali beat bhi sun sako."
    ],
    tip: "Chup wali ginti par mann mein number bolte raho. Haath ko taar ke paas rok do.",
    recall: recall("Is abhyas mein beat 2 par kya karoge?", ["Do taar bajayenge", "Chup rahenge", "Beat 1 dobara bolenge"], 1,
      "2 khaali hai. Mann mein 'do' bolo, taar chhodo."),
    events: [at(0, motiE), at(2, motiE)]
  },
  {
    title: "Bajane se pehle chaar ginti",
    explain: "Teacher kabhi bajane se pehle 1, 2, 3, 4 ginta hai. Ye tayyar hone ki ginti hai. Uske baad apni pehli awaaz bajti hai.",
    example: "Daud mein 'tayyar, shuru' sunne ke baad hi bhaagte hain. Gaane mein chaar thap tayyar karti hain.",
    steps: [
      "'Beat ke saath' chuno, phir bajana shuru karo.",
      "Pehli chaar thap sirf suno. Jab bajane ka nishaan aaye, 6 bajao.",
      "Uske baad do baar 1 patli taar bajao. Har baar ungli ko uske bas zara paar le jaana kaafi hai."
    ],
    tip: "Agar pehli thap par hi bajaa diya, agali koshish mein chaaron thap ke saath mann mein ungliyan gino.",
    recall: recall("Tayyar hone ki pehli chaar thap par kya karoge?", ["Sirf sunenge", "Chaar taar bajayenge", "Ginti band kar denge"], 0,
      "Pehle chaar thap suno. Phir pehli bajane wali beat par taar bajao."),
    events: [at(0, motiE), at(1, patliE), at(2, patliE)]
  },
  {
    title: "Ek beat ke andar do chhoti awaazein",
    explain: "Ek beat ke do barabar tukde kar sakte hain. Bolkar gino 'ek-aur, do-aur'. Beech wala 'aur' agli beat tak ka aadha waqt hai.",
    example: "Ek roti ko do barabar aadhe karo. Dono tukde milkar ek hi poori roti bante hain.",
    steps: [
      "Dheere bolo 'ek-aur, do-aur'. Har shabd ek jaisa saaf bolo.",
      "'Ek' par 1 khuli taar bajao, phir 'aur' par wahi taar dobara. Dono awaazein ek hi beat ke andar hain.",
      "'Do-aur' par phir aisa karo. Namuna dhyan se suno, phir 'Beat ke saath' mein karke dekho."
    ],
    tip: "Dono aadhe barabar rakho. Pehli awaaz ke turant baad doosri jhat se mat bajao.",
    recall: recall("'Ek-aur' mein 'aur' kahaan aata hai?", ["Ek se pehle", "Do ke baad", "Ek aur do ke beech"], 2,
      "'Aur' ek aur do ke theek beech aata hai."),
    events: [at(0, patliE), at(0.5, patliE), at(1, patliE), at(1.5, patliE)]
  },
  {
    title: "Yaad karo — thap, ruk, phir thap",
    explain: "Ek gehri awaaz, ek khaali ginti, phir ek patli awaaz. Taar bhi yaad karni hai aur beech ka rukna bhi.",
    example: "Taali bajao, ek pal chup, phir doosri taali. Khaali pal bhi us pattern ka hissa hai.",
    steps: [
      "1 par khuli 6 taar bajao. 2 par koi taar nahi.",
      "3 par khuli 1 taar bajao. 4 par phir chup.",
      "Agar thap miss ho, pehle poora namuna fir suno. Phir dheere ginti ke saath bajao."
    ],
    tip: "Khaali pal mein agli taar dhoondh lo, par thap aane tak use chhedna mat.",
    recall: recall("Khaali beat par agali taar dhoondh sakte ho?", ["Nahi, ginti ruk jaati hai", "Haan, par abhi use bajana nahi hai", "Haan, aur use foran bajana hai"], 1,
      "Khaali beat par haath tayyar karo. Awaaz agali sahi thap par niklegi."),
    milestone: true,
    events: [at(0, motiE), at(2, patliE)]
  },
  {
    title: "Teen awaazon ki pehli dhun",
    explain: "Alag sur ek ke baad ek sunai dein toh chhoti dhun ban sakti hai. Aaj ek hi taar par teen awaazein milaayenge.",
    example: "Teen chhote shabd mila kar baat banti hai. Waise hi teen sur mila kar chhoti dhun banti hai.",
    steps: [
      "Patli 1 taar khuli bajao.",
      "Isi taar par ungli 1 se fret 1 bajao.",
      "Ab anguthi wali ungli se fret 3 bajao. Dhun ko namune ki tarah dheere suno."
    ],
    tip: "Kahin atko toh sirf pehli do awaazein dobara karo. Teesri baad mein jodo.",
    recall: recall("Aaj ki dhun mein taar badalti hai?", ["Nahi, teeno awaazein 1 taar par hain", "Haan, har baar nayi taar", "Sirf pehli awaaz 1 taar par hai"], 0,
      "Teeno awaazein patli 1 par hai. Sirf dabane ki jagah badalti hai."),
    events: [at(0, patliE), at(1, pehliJagah), at(2, teesriJagah)]
  },
  {
    title: "Suno, phir waise hi jawaab do",
    explain: "Dhun yaad karne ke liye pehle uski awaaz suno. Phir usi kram mein bajakar jawaab do.",
    example: "Koi 'tak-tak-tum' bole aur tum waise hi dohrao. Dhun bhi sun kar dohra sakte ho.",
    steps: [
      "Namuna ek baar poora suno. Kitni awaazein thi, ungliyon par gino.",
      "Patli 1 par 3 wali jagah, phir 1 wali jagah, phir isi taar ko khula bajao.",
      "Wahi teen awaazein fir dohrao. Dheere ho toh bhi theek."
    ],
    tip: "Padhna bhool jao toh fir suno. Dhun upar se neeche aati hai.",
    recall: recall("Aaj ki dhun mein pehle kaunsa sur aata hai?", ["Fret 1", "Khuli taar", "Fret 3"], 2,
      "Pehle 3 wali jagah, phir 1, phir khuli. Sur neeche jaate hain."),
    events: [at(0, teesriJagah), at(1, pehliJagah), at(2, patliE), at(3, teesriJagah), at(4, pehliJagah), at(5, patliE)],
    beats: 8
  },
  {
    title: "Haath ki ek chhoti harkat",
    explain: "Ek taar ko chhedne ke liye poora haath zor se ghumaana nahi padta. Ungli ko taar ke paas laao aur taar ke zara paar le jao.",
    example: "Parde ko zara sa hataane ke liye poora parda kheench kar nahi le jaate. Taar ke liye bhi chhoti harkat kaafi hai.",
    steps: [
      "Gol chhed ke paas 2 wali taar dhoondho.",
      "Taar ke bas thoda upar se thoda neeche jao. Sirf 2 ki awaaz suno.",
      "Haath rok kar phir wahi chhoti harkat karo. Pehle ek-ek awaaz saaf nikaalo."
    ],
    tip: "Saath wali 1 bhi baj jaaye toh haath aur kam hilao. Harkat rokne par awaaz ko sunne do.",
    recall: recall("Ek taar ke saath doosri bhi baj jaaye toh kaam kaise aasaan hoga?", ["Haath kam hilao", "Haath tez ghuma do", "Dono taar ek saath bajate raho"], 0,
      "Chhoti harkat galti se doosri taar tak nahi jayegi."),
    events: [at(0, bKhuli), at(1, bKhuli), at(2, bKhuli)]
  },
  {
    title: "Do paas wali taaron ko ek baar mein bajao",
    explain: "Ek hi sweep mein paas wali do ya zyada taaren bajti hain toh use strum bolte hain. Ab neeche ki taraf ka chhota strum karenge.",
    example: "Do paas wali ghantiyon par ek hi harkat se haath phiraao, toh dono ki awaaz sunai degi.",
    steps: [
      "Neeche ki taar 2 aur 1 dhoondho. Taar 2, taar 1 ke bilkul upar hai.",
      "Gol chhed ke paas taar 2 se shuru karo. Haath neeche le jaate hue taar 1 tak jao.",
      "Dono bajne ke baad ruk jao. Wahi neeche wali harkat phir dohrao."
    ],
    tip: "Taar 3 se shuru karoge toh teen taaren bajengi. Is baar sirf neeche wali do chahiye.",
    recall: recall("Neeche strum karte waqt pehle kaunsi taar baje?", ["Taar 1", "Dono mein pehle koi bhi", "Taar 2"], 2,
      "Taar 2 upar hai. Neeche jaoge toh pehle 2 aur phir 1 bajegi."),
    events: [sweep(0, "down", bKhuli, patliE), sweep(2, "down", bKhuli, patliE)]
  },
  {
    title: "Neeche jao, phir upar aao",
    explain: "Strum wapas upar bhi aa sakta hai. Neeche jaane par 2, phir 1 bajti hai. Upar lautne par 1, phir 2.",
    example: "Darwaaza jis raaste se khulta hai, band hote waqt wahi raasta ulta leta hai.",
    steps: [
      "Taar 2 se taar 1 ki taraf neeche jao. Dono awaazein suno.",
      "Haath rok kar ab taar 1 se taar 2 ki taraf upar aao.",
      "Aankh se teer dekho. Neeche aur upar ek-ek baar fir dohrao."
    ],
    tip: "Upar aate hue taar 2 ke baad ruk jao. Wapas aane mein zor lagane ki zarurat nahi.",
    recall: recall("Upar aane wale chhote strum mein pehle kya bajega?", ["Taar 2", "Taar 1", "Taar 6"], 1,
      "Upar aate waqt neeche ki taar 1 pehle, uske baad 2."),
    milestone: true,
    events: [sweep(0, "down", bKhuli, patliE), sweep(1, "up", bKhuli, patliE),
      sweep(2, "down", bKhuli, patliE), sweep(3, "up", bKhuli, patliE)]
  },
  {
    title: "Chord ki pehli ungli",
    explain: "Kuch sur saath bajte hain toh use chord bolte hain. Apna pehla chord banane se pehle uski ek ungli alag se rakhenge.",
    example: "Do awaazein saath milke ek alag rang deti hain, jaise do rang mila kar teesra rang banta hai.",
    steps: [
      "Upar moti 6 ke neeche taar 5 dhoondho.",
      "Taar 5 par fret 2 ki jagah beech wali ungli, yaani 2, ki nok rakho.",
      "Is taar ko gol chhed ke paas bajao. Pehle sirf ek ungli sahi jagah jaane do."
    ],
    tip: "Asli guitar par ungli ki nok se dabao. Beech wali ungli ko aise modna ki uske neeche wali taar khuli reh sake.",
    recall: recall("Pehle chord ke liye abhi kaunsi jagah pakdi?", ["Taar 5 par fret 2", "Taar 1 par fret 2", "Taar 5 bina dabaye"], 0,
      "Pehla hissa taar 5, fret 2 hai. Beech wali ungli wahaan rakho."),
    events: [at(0, emA), at(2, emA)]
  },
  {
    title: "Ab doosri ungli jodo",
    explain: "Pehli ungli taar 5 par lag gayi. Ab uske neeche taar 4 par isi number wali jagah mein doosri ungli jodenge.",
    example: "Do paas wali kursiyon par alag log baithe hain. Kursi ka ilaqa ek hai, par dono log apni seat par hain.",
    steps: [
      "Taar 5 ki fret 2 mein beech wali ungli rakho. Is taar ko ek baar bajao.",
      "Taar 4 ki fret 2 mein anguthi wali ungli rakho. Camera ke nishaan par ek-ek karke dono ungli rakh sakte ho.",
      "Ab taar 4 ko bajao, phir 5 ko. Dono ungliyon ki jagah yaad rakho."
    ],
    tip: "Dono ungliyan ek hi jagah ke number mein hain, par alag taaron par. Camera mein ungli set karke chhodne wala tareeka lo agar ek saath pakadna mushkil ho.",
    recall: recall("Anguthi wali ungli ab kahaan gayi?", ["Taar 5 ki fret 0", "Taar 1 ki fret 3", "Taar 4 ki fret 2"], 2,
      "Anguthi wali ungli taar 4, fret 2 mein hai. Beech wali taar 5, fret 2 mein."),
    shape: "Em",
    fingers: [null, 2, 3, null, null, null],
    events: [at(0, emA), at(1, emD), at(2, emA), at(3, emD)]
  },
  {
    title: "Poora Em chord bajao",
    explain: "Taar 5 aur 4 par do ungliyan pakdi hain. Baaki chaar taar khuli hain. Is poore chord ka naam Em hai.",
    example: "Chhe log milkar ek awaaz jaisi taali bajaayein toh ek badi awaaz sunai deti hai. Yahan chhe taaron ka mila hua sur suno.",
    steps: [
      "Beech wali ungli taar 5 ki fret 2 mein aur anguthi wali taar 4 ki fret 2 mein rakho.",
      "6, 3, 2 aur 1 ko khula rehne do. Un par koi ungli nahi.",
      "Gol chhed par moti 6 se shuru karke ek hi harkat mein neeche patli 1 tak jao. Namune ka mila hua sur suno."
    ],
    tip: "Pehli baar mushkil ho toh pehle dono ungliyon ki jagah set karwa lo. Phir sirf bajane wale haath par dhyan do.",
    recall: recall("Em mein kaunsi taaren dabate hain?", ["Sirf khuli taar 6", "Taar 5 aur 4, dono fret 2", "Taar 1 aur 2, dono fret 3"], 1,
      "Em ki do dabayi taaren 5 aur 4 hain. Dono fret 2, alag ungliyon se."),
    shape: "Em",
    fingers: [null, 2, 3, null, null, null],
    events: [sweep(0, "down", ...em), sweep(2, "down", ...em)]
  },
  {
    title: "Wahi chord, ab ek-ek taar",
    explain: "Chord ki ungliyan apni jagah reh sakti hain, aur taaren ek saath ki jagah ek-ek karke baj sakti hain.",
    example: "Ek hi dibbe ki mithaiyaan ek baar mein dikh sakti hain, ya tum unhein ek-ek karke nikaal sakte ho.",
    steps: [
      "Em ke do nishaan pakdo. Taar 5 aur 4 par fret 2.",
      "Moti 6 khuli, taar 5 dabi, phir taar 4 dabi, phir patli 1 khuli bajao.",
      "Bajane wale haath ko har baar agli taar par le jao. Dabane wala haath wahi rakho."
    ],
    tip: "Alag awaazein saaf suno. Agar koi awaaz chhoot jaaye toh wahi taar ek baar dheere test karo.",
    recall: recall("Ek-ek taar bajate waqt Em ki ungliyon ka kya karoge?", ["Har awaaz par hata denge", "Wahi jagah pakde rahenge", "Patli taar 1 par le jayenge"], 1,
      "Jagah Em ki hi rahegi. Sirf daaye haath se bajayi jaane wali taar badalti hai."),
    shape: "Em",
    fingers: [null, 2, 3, null, null, null],
    events: [at(0, motiE), at(1, emA), at(2, emD), at(3, patliE)]
  },
  {
    title: "Meri pehli chhoti dhun aur chord",
    explain: "Ab tum taar pehchaan sakte ho, ek ungli rakh sakte ho, chup beat chhod sakte ho aur do ungliyon ka chord bana sakte ho. Sab ko ek chhoti dhun mein milaao.",
    example: "Pehle ek kadam, phir do, phir poori sadak paar. Jo cheezein alag seekhi thi, ab dheere-dheere ek saath chalengi.",
    steps: [
      "Patli 1 khuli, phir fret 1, phir fret 3. Chauthi beat khaali rakho.",
      "Ab Em ke do nishaan tayyar karo. Taar 5 aur 4 dono fret 2. Upar se neeche jaate hue ek hi harkat mein chhe taaren bajao.",
      "Ginti mushkil lage toh apni speed mein bajao. Dhun yaad ho jaaye, tabhi thap ke saath fir karo."
    ],
    tip: "Ab aage ke guitar chapters kholo. Jab kisi cheez mein uljhan ho, yahan taar, jagah, beat ya chord wala chhota abhyas dobara kar sakte ho.",
    recall: recall("Nayi dhun mushkil lage toh pehla kaam kya rakho?", ["Ise aur tez bajaao", "Dheere ek chhota tukda bajao, phir agla jodo", "Saare sur chhodkar bas chord bajao"], 1,
      "Ek chhota tukda theek karo, phir aage badho. Aise hi poori dhun aayegi."),
    milestone: true,
    events: [at(0, patliE), at(1, pehliJagah), at(2, teesriJagah), sweep(4, "down", ...em)],
    beats: 8
  }
];

const sections = [
  "Taar pehchaano",
  "Ungli ki pehli jagah",
  "Taar aur jagah yaad karo",
  "Thap ke saath",
  "Dhun aur strum",
  "Pehla chord"
];

export const BEGINNER_COURSE = {
  id: "zero",
  title: "Bilkul shuru se",
  level,
  description: "Guitar haath mein pehli baar. Ek awaaz se pehli dhun aur chord tak, chhote kadmon mein.",
  chapters: lessons.map((lesson, index) => ({
    id: `zero-${String(index + 1).padStart(2, "0")}`,
    number: index + 1,
    courseId: "zero",
    level,
    section: sections[Math.floor(index / 5)],
    bpm: index < 15 ? 48 : 52,
    meter: "4/4",
    beats: 4,
    ...lesson
  }))
};
