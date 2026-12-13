import { TUNING } from "./curriculum.js";
import { helpFor } from "./guitar-help.js";

const sections = [
  "Meet the strings", "Your first fret", "Strings and frets", "Play to a beat",
  "Melody and strumming", "Your first chord"
];

// Each entry follows the matching Zero lesson. Practice events and answers stay with the source course.
const zero = [
  [
    "Play your first sound",
    "A guitar string makes a sound when you pluck it. For now, one sound from one string is all you need.",
    "Stretch and release a rubber band. It vibrates just like a guitar string.",
    ["Find the thickest string at the top. It is marked 6.", "Leave the neck on the left alone. Pluck string 6 once near the round sound hole.", "Click the string or sweep your finger past it on camera. Then pause and listen."],
    "You can learn the note names later. For now, listen to that first sound.",
    ["How do you play your first sound?", ["Play all six strings together", "Pluck the thickest string once", "Press the string on the left"], "Pluck the thickest string once. Watch it move and listen."]
  ],
  [
    "Play the thin string",
    "The thinnest string is at the bottom, marked 1. This time, just listen to its sound.",
    "A big drum sounds deep. A small whistle sounds higher.",
    ["Find string 1 at the bottom.", "Pluck it once near the sound hole. Leave the frets on the left alone.", "Listen. Does it sound higher than the thick string from the last lesson?"],
    "Guitar string numbers start at 6 at the top and go down to 1.",
    ["Where is the thin string numbered 1 on the screen?", ["Right at the bottom", "In the middle", "Right at the top"], "Thin string 1 is at the bottom. Thick string 6 is at the top."]
  ],
  [
    "Low sounds and high sounds",
    "Pitch is how low or high a sound is. Plucking harder changes how loud it is. The pitch can stay the same.",
    "Think of the same whistle played softly and then loudly. The pitch is still the same.",
    ["Pluck thick string 6 first. Listen to its low pitch.", "Pluck thin string 1. Listen to the higher pitch.", "Play 6 and 1 once more. Try plucking both lightly and evenly."],
    "If it's hard to hear the difference, listen to one note at a time. The note names can wait.",
    ["Which string sounded higher?", ["Thick string 6", "Both sounded the same", "Thin string 1"], "Thin string 1 sounds higher. Thick string 6 sounds lower."]
  ],
  [
    "Find strings by number",
    "Each guitar string has a number, just like an apartment door. Find 6 at the top and 5 right below it.",
    "When two doors look alike, their numbers tell you which one is yours.",
    ["Find the thick string 6 at the top. String 5 is just below it.", "Play 6, then play 5 by itself.", "Play 5 again, then 6. Pluck both near the sound hole."],
    "If two strings sound by accident, make your plucking motion smaller.",
    ["Which string is directly below 6?", ["5", "1", "4"], "From top to bottom, the strings are 6, 5, 4, 3, 2, 1."]
  ],
  [
    "Review: 6, 1, 5",
    "Play three familiar strings. Check the number each time before plucking. Take your time.",
    "Think of picking the right key for a lock. Each sound here has its own string.",
    ["Play thick string 6.", "Play thin string 1 at the bottom.", "Play string 5 just below 6, then return to 6."],
    "If you lose track, find 6 and 1 at the two edges. That makes the middle strings easier to find.",
    ["If you forget where string 1 is, where should you look first?", ["Just below 6", "At the bottom edge", "In the middle"], "Thin string 1 is at the bottom edge. Thick string 6 is at the top edge."]
  ],
  [
    "What each hand does",
    "One hand plucks a string to make it sound. The other presses down on the neck to change the pitch.",
    "It is like holding a jar with one hand while the other opens the lid.",
    ["Find the long neck on the left. This is where you will press the strings.", "Find the round sound hole on the right. Pluck the strings near here.", "Play strings 6 and 1 near the sound hole. Let your other hand rest for now."],
    "On an acoustic guitar, sit with the body resting on your leg. Let the neck angle slightly up and place your picking hand near the sound hole.",
    ["Where do you pluck a string on this screen?", ["Near the sound hole on the right", "On the numbered neck", "Outside the guitar"], "Pluck near the sound hole. Press a string on the neck when you want to change its pitch."]
  ],
  [
    "What an open string means",
    "A string played without pressing a fret is an open string. In the tab, it is marked 0.",
    "Think of an open door: there is nothing holding it shut. An open string is free to vibrate along its full length.",
    ["Release any frets that are already held.", "Play string 1 open. The tab displays it as 1:0.", "Play string 2 open, then go back to string 1. Pluck each near the sound hole."],
    "In 1:0, the first number is the string. Zero means leave your fretting hand off the neck.",
    ["What does 0 mean in 1:0?", ["Play the string very loudly", "Press the first fret", "Play the string without pressing a fret"], "Zero means open. Just pluck the string near the sound hole."]
  ],
  [
    "Play your first fret",
    "The metal strips on the neck mark the frets. The space where you press just before the first strip is fret 1.",
    "Imagine the first step on a staircase with a 1 printed on it. The first fret is numbered in the same way.",
    ["Find string 1 at the bottom. Look for the highlighted first fret on the left.", "Bring the tip of your index finger, finger 1, to the highlight. On a real guitar, press just behind the metal strip.", "Keep that finger in place and pluck string 1 near the sound hole with your other hand."],
    "With the camera, line up your fingertip with the highlight. You can also click the fret.",
    ["Which finger is number 1?", ["The index finger beside the thumb", "The little finger", "The thumb"], "Finger 1 is your index finger, the one beside your thumb."]
  ],
  [
    "Press, play, release",
    "A fretted string has a different pitch. Release it and pluck again to get the open sound back.",
    "When you hold down part of a rope, the free part that can move becomes shorter. Pressing a guitar string does the same thing.",
    ["Play thin string 1 open.", "Press fret 1 with your index finger and pluck the same string.", "Lift your finger completely and play string 1 open again."],
    "Set or lift your finger first. Then pluck. The two hands do not have to move at the same instant.",
    ["How do you return to the open sound from fret 1?", ["Pluck harder", "Lift the finger pressing the string", "Play a different string"], "Lift the finger and play the same string. It is open again."]
  ],
  [
    "The second fret and middle finger",
    "Your middle finger is finger 2. On the same string, moving from fret 1 to fret 2 takes the pitch one step higher.",
    "Think of stepping from the first stair to the second.",
    ["Play fret 1 on thin string 1 with your index finger.", "Move your middle finger to fret 2 on the same string. Place the tip just behind the fret wire.", "Play fret 2, then return to fret 1 and listen again."],
    "Stay on the same string. Move along it from fret 1 to fret 2.",
    ["Which finger plays fret 2 in this exercise?", ["Little finger", "Thumb", "Middle finger"], "Your middle finger is finger 2. Use it for fret 2 this time."]
  ],
  [
    "The third fret and ring finger",
    "The finger next to your middle finger is your ring finger, or finger 3. Use it for fret 3 on thin string 1.",
    "Start beside your thumb and count along your fingers. Index is 1, middle is 2, and ring is 3.",
    ["Find your ring finger and gently curve it.", "Place its tip at fret 3 on string 1 and pluck near the sound hole.", "Play the string open, then fret it at 3 and play it again."],
    "On a real guitar, use the fingertip so the adjacent string stays clear.",
    ["Which one is finger 3?", ["Ring finger", "Middle finger", "Thumb"], "Ring finger is 3. Middle finger is 2."]
  ],
  [
    "A small reach with your little finger",
    "The little finger is finger 4. Bring its tip to fret 4 and play a single note.",
    "It takes only your fingertip to press a small button. A precise touch works here, too.",
    ["Find fret 4 on thin string 1.", "Move your hand closer and place the tip of your little finger on the fret.", "Pluck once. Release, relax your hand, and try a second time."],
    "If you cannot reach, shift your whole hand a little. Stop if the stretch hurts.",
    ["What helps if fret 4 is too far for your little finger?", ["Move your hand closer", "Stretch your finger as hard as possible", "Pluck much faster"], "Move your whole hand a little closer, so the finger can stay relaxed."]
  ],
  [
    "Review: fingers 1, 2, 3",
    "Play the first three frets on thin string 1 using a different finger for each, then finish on the open string.",
    "Think of three compartments. Give each finger its own place.",
    ["Play fret 1 on string 1 with your index finger.", "On the same string, play fret 2 with your middle finger and fret 3 with your ring finger.", "Lift your finger and play the string open."],
    "The thumb has no number here. Count from your index finger to your little finger.",
    ["Which finger plays fret 3 in this exercise?", ["Middle finger", "Ring finger", "Little finger"], "Fret 1 uses finger 1, fret 2 uses finger 2, and fret 3 uses finger 3, the ring finger."]
  ],
  [
    "Same fret, different string",
    "The same fret number sounds different on different strings. Check both numbers each time.",
    "Two buildings on different streets can both be number 1. The number alone does not tell you the address.",
    ["Play fret 1 on thin string 1.", "Move one string up to string 2. Use the same finger at fret 1 and pluck.", "Return to fret 1 on string 1. The fret stays the same when the string changes."],
    "Say the string number first, then the fret number. For example, string two, fret one.",
    ["Which string do you play for 2:1?", ["String 1", "String 2", "String 6"], "The first number is the string. 2:1 means string 2, fret 1."]
  ],
  [
    "Review: open 6 and string 2 at fret 1",
    "Mix a familiar low open note with a new fretted one. Notice what your hand does for each.",
    "A familiar landmark can help you find a new place. Come back to the thick open string between new notes.",
    ["Play thick string 6 without pressing a fret.", "Place your index finger on fret 1 of string 2. Pluck string 2.", "Release the fret. Play string 6 open, then string 1 open."],
    "If you lose your place, pause both hands. Find the right string and fret before plucking.",
    ["What does your fretting hand do for 6:0?", ["Presses fret 1 on string 6", "Plucks string 2", "Leaves the string open"], "6:0 means play thick string 6 without pressing a fret."]
  ],
  [
    "Find a steady beat",
    "A beat is a steady pulse. Count 1, 2, 3, 4 at a constant pace.",
    "Think of your steps as you walk. Each step arrives the same amount of time after the previous one.",
    ["Tap four slow, even beats with your foot.", "Play thick string 6 once on each tap.", "Choose Beat mode. Listen to the demo, then play four notes on four beats."],
    "Start in At your pace mode if you feel rushed. Add timing when the string already feels familiar.",
    ["What makes four beats even?", ["They are equally spaced", "They all happen at once", "They each come at a different speed"], "A steady beat arrives at regular intervals."]
  ],
  [
    "Silence is part of playing",
    "You can keep counting without plucking on every beat. A bit of intentional silence is called a rest.",
    "Like a pause between words, a rest helps the notes around it stand out.",
    ["Play thick string 6 on beat 1.", "Stay silent on beat 2. Play string 6 again on beat 3.", "Stay silent again on beat 4. Try Beat mode to hear the empty beats."],
    "Count the silent beats in your head. Keep your picking hand ready.",
    ["What do you do on beat 2 here?", ["Play two strings", "Stay silent", "Count beat 1 again"], "Beat 2 is a rest. Think ‘two’ and leave the string alone."]
  ],
  [
    "Count four before playing",
    "A count-in gives you the pace before your first note. Listen to 1, 2, 3, 4 to get ready.",
    "Like a race starting signal, a count-in tells you when to get ready and when to begin.",
    ["Choose Beat mode and start the exercise.", "Listen to the first four clicks. Then play string 6 at the first playing cue.", "Play string 1 twice more. Keep each pluck small."],
    "If you start too early, count the four preparation beats to yourself before moving your hand.",
    ["What do you do during the first four preparation clicks?", ["Just listen", "Play four strings", "Stop counting"], "Listen to all four clicks. Play on the first beat after them."]
  ],
  [
    "Two notes in one beat",
    "Divide a beat into two equal halves. Count ‘one-and, two-and’. Each ‘and’ falls halfway to the next number.",
    "Two equal pieces make one whole flatbread. Two half-beats likewise make one beat.",
    ["Say ‘one-and, two-and’ slowly, with each part spaced evenly.", "Play open string 1 on ‘one’ and ‘and’. Both notes fit inside one beat.", "Do the same on ‘two-and’. Listen to the demo before trying Beat mode."],
    "Give each half its full time. Let the second note land exactly halfway to the next beat.",
    ["Where does the first ‘and’ fall?", ["Before one", "After two", "Between one and two"], "The first ‘and’ falls halfway between one and two."]
  ],
  [
    "Review: play, rest, play",
    "Play one low sound and one high sound with silence between them. Keep the pulse steady as you change strings.",
    "Clap, wait a beat, then clap again. The empty beat is still part of the pattern.",
    ["Play open string 6 on beat 1. Leave beat 2 empty.", "Play open string 1 on beat 3. Rest again on beat 4.", "If you miss a beat, replay the demo and count slowly on the next try."],
    "Use the rest to find the next string. Wait for its beat before plucking.",
    ["Can you find the next string during a rest?", ["No, the count stops", "Yes, but wait to pluck it", "Yes, pluck it immediately"], "Get your hand ready during the rest. Pluck when the next playing beat arrives."]
  ],
  [
    "A melody in three notes",
    "Make a tiny melody using three pitches on the same string.",
    "A few words can make a whole phrase. A few notes can make a melody.",
    ["Play string 1 open.", "Use your index finger at fret 1 on the same string and play again.", "Place your ring finger at fret 3 for the last, higher pitch."],
    "If the third note is tricky, repeat the first two. Then add the third.",
    ["Does the string change in this melody?", ["No, all three notes use string 1", "Yes, each note uses a different string", "Only the first note uses string 1"], "All three pitches come from string 1. Only the fretting position changes."]
  ],
  [
    "Listen, then play it back",
    "Listen to a short melody and play it back on the same string. This time the pitches move down.",
    "When someone says ‘tap, tap, tum’, you can listen and repeat the sound. Try the same idea with notes.",
    ["Listen to the whole demo before starting.", "On string 1, play fret 3, then fret 1.", "Lift your finger and finish on the open string."],
    "Replay the demo if you forget the order. The melody starts high and comes down.",
    ["Which pitch starts the melody?", ["Fret 1", "Open string", "Fret 3"], "Start on fret 3, move to fret 1, then play the string open."]
  ],
  [
    "A smaller plucking motion",
    "A small motion makes it easier to pluck just one string, especially when strings are close.",
    "You only move a curtain a little to look through a crack. Plucking needs a similarly small movement.",
    ["Find open string 2 next to the sound hole.", "Move your picking finger just past the string.", "Listen for one sound. If you also hit string 1, make the motion smaller."],
    "If you hear the string beside it, try a smaller motion. Listen to string 2 by itself.",
    ["How do you avoid hitting a second string by mistake?", ["Move your hand less", "Move your hand faster", "Keep playing both strings"], "A smaller motion helps you stop before you reach the next string."]
  ],
  [
    "Strum two neighboring strings",
    "A strum sweeps across more than one string in a single motion. Start with just the two thin strings.",
    "Brush past two small bells in one movement to hear them ring together.",
    ["Start at open string 2 near the sound hole.", "Sweep down across string 2 and then string 1.", "Stop after string 1. Listen to both strings ringing together."],
    "Start on string 2. Starting on string 3 would add an extra note.",
    ["Which string sounds first in this downstroke?", ["String 1", "Either one may be first", "String 2"], "String 2 sits above string 1. The downstroke passes 2 before 1."]
  ],
  [
    "Downstroke and upstroke",
    "A downstroke sweeps from thicker strings toward thinner ones. An upstroke returns in the other direction.",
    "A door opens one way and closes along the same path in reverse.",
    ["Downstroke: start on string 2 and sweep down to 1.", "Upstroke: start on string 1 and sweep up to 2.", "Match your movement to the arrow on screen."],
    "When the upstroke reaches string 2, stop before you catch string 3.",
    ["Which string sounds first on the upstroke here?", ["String 2", "String 1", "String 6"], "The upstroke starts at the bottom on string 1, then reaches string 2."]
  ],
  [
    "Your first chord finger",
    "A chord is a group of notes that sound together. Start your first chord with one fretted string.",
    "Mixing two colors makes a different color. Bringing notes together changes the sound, too.",
    ["Find string 5 just below thick string 6.", "Set your middle finger on fret 2 of string 5.", "Play only string 5 and listen to the note you are holding."],
    "Curve your middle finger slightly on a real guitar to keep the adjacent strings open.",
    ["Which position did you hold for the first part of the chord?", ["String 5, fret 2", "String 1, fret 2", "Open string 5"], "Hold string 5 at fret 2 with your middle finger."]
  ],
  [
    "Add the second finger",
    "Both fingers will sit at fret 2, but on neighboring strings. Hear each note separately.",
    "Imagine two seats in the same row. The row is the fret. Each seat is a different string.",
    ["Keep your middle finger on string 5 at fret 2.", "Put your ring finger on string 4 at fret 2.", "Pluck strings 5 and 4 one at a time and listen."],
    "The fret number is 2 for both fingers. Check the string number first.",
    ["Where does your ring finger go?", ["Open string 5", "String 1, fret 3", "String 4, fret 2"], "Place your ring finger on string 4, fret 2. Your middle finger is on string 5, fret 2."]
  ],
  [
    "Play the whole Em chord",
    "Put those two fretted notes together with the four open strings to play E minor.",
    "Six separate claps make one big sound when they come together. Listen for how six strings combine.",
    ["Middle finger: string 5, fret 2.", "Ring finger: string 4, fret 2. Keep the other strings open.", "Sweep down from string 6 to string 1 near the sound hole."],
    "Set both fingers before you strum. Focus on your picking hand after the fingers are in place.",
    ["Which strings do you press for Em?", ["Only open string 6", "Strings 5 and 4, both at fret 2", "Strings 1 and 2, both at fret 3"], "Em uses strings 5 and 4 at fret 2, held with different fingers."]
  ],
  [
    "Same chord, one string at a time",
    "Keep the Em shape held while you pluck some of its strings separately. This is a broken chord.",
    "You can take sweets out of a box one at a time. Do the same with the sounds in a chord.",
    ["Hold the Em shape with the middle and ring fingers at fret 2.", "Play strings 6, 5, 4, and 1 separately.", "Keep the fretting hand in position while your picking hand moves between strings."],
    "If you miss a note, put the picking finger back on that string and try it slowly once.",
    ["What do your Em fingers do as you pluck the strings separately?", ["Lift off for each note", "Stay in the Em shape", "Move to thin string 1"], "Hold the Em shape the whole time. Change only the string you pluck."]
  ],
  [
    "My first melody and chord",
    "Put a short melody and an Em chord together, with one silent beat in between.",
    "Walking across a street takes a few steps. Put together the parts you already know one at a time.",
    ["On string 1, play open, fret 1, then fret 3.", "Leave beat 4 silent while you get ready for Em.", "Set the middle and ring fingers at fret 2 on strings 5 and 4. Sweep down from string 6 to play Em."],
    "Practise the melody on its own. Once it feels familiar, add Em at your pace.",
    ["What should you do first if the new melody feels hard?", ["Play it faster", "Play one short part slowly, then add the next", "Skip the notes and play only the chord"], "Get comfortable with one small part. Then join it to the next one."]
  ]
];

const startLevel = "Brand new";

const englishCourses = [
  ["Start from scratch", "Your first sound, first melody and first chord, one small step at a time."],
  ["First strings and notes", "Open strings, thick and thin strings, and your first fretted notes."],
  ["First steps on the fretboard", "Finger numbers, clean fretting and moving between strings."],
  ["Beat, silence and groove", "A metronome, note lengths, offbeats and counting."],
  ["Open chords", "From Em to dominant sevenths. Learn chord shapes, bass strings and clean strums."],
  ["Chord changes and strumming", "Chord progressions, strum direction and a steady groove."],
  ["Scales and intervals", "Major and minor scales, pentatonic patterns and octaves."],
  ["Riffs and blues", "Original riffs, power chords, blues turnarounds and repetition."],
  ["Arpeggios and fingerstyle", "Broken chords, bass control and three-finger patterns."],
  ["Movable shapes and harmony", "Barre shapes, triad inversions, chord voicings and changing keys."],
  ["Timing and performance", "Syncopation, triplets, modes, phrasing and mixed practice."]
];

const phases = {
  demo: "Watch the highlighted string and listen to its sound.",
  "after-demo": "Hear it? Now try the same thing with me, slowly.",
  guided: "Let's play together. Start where you see the highlight.",
  solo: "Your turn. Play at your own pace. You can hear the hint again if you get stuck.",
  "guided-done": "Nice! Now play that short pattern on your own.",
  "recall-right": "That's right. Ready for the next step?",
  "recall-wrong": "That's okay. Think about what you just played, then pick another answer.",
  stopped: "Let's take a break. Start again when you're ready.",
  retry: "Listen to the demo again, then take it slowly.",
  finish: "Nice work. That practice is complete.",
  repeat: "Let's watch it once more, slowly."
};

const variants = [
  ["Listen first", "Listen to the demo and copy just the first short phrase."],
  ["Full phrase, slowly", "Play the full phrase slowly. If you make a mistake, find the exact spot."],
  ["Play and answer", "Play the first part twice. Match the sound and timing on the second pass."],
  ["Feel the gap", "Count the space between the two groups. Leave those beats silent."],
  ["Practise the ending", "Repeat only the ending. Aim for a clean last note or chord change."],
  ["Join the two parts", "Move from the last section back to the first. Land on the right beat after the gap."],
  ["Make each group clear", "Count inside the note groups. Let the first note of each group stand out."],
  ["Pick up the pace", "Play a little faster while keeping every note clear."],
  ["Two rounds without stopping", "Begin the second round as soon as the first ends. Keep the pulse even."],
  ["Practice check", "After the demo, play one clean pass. Check your notes, strings and timing in the result."]
];

const topics = [
  // First strings and notes
  ["Your first low E", "Low E is the thickest guitar string. It is open when you play it without holding a fret.", "Play only low E for now. A small sweep across the string is enough.", "Listen for a low sound, like a gentle tap on a big drum."],
  ["The thin high E", "Low E and high E share the note name E. The thin high E string sounds much higher.", "Find the thinnest string at the bottom before you play.", "Compare the thin string to a whistle and the thick string to a drum."],
  ["Low E answers high E", "Listen to a low note and a high note. They are both E, two octaves apart.", "Move your finger to the next string before you pluck.", "Sing one E low and imagine the same note much higher, like an echo in another register."],
  ["Find A and D", "A sits next to low E, followed by D. Learn to recognise these two open strings separately.", "Lift your picking finger clear of A before you pluck D to avoid an extra note.", "Look down from the thick edge: low E, A, then D."],
  ["Tell G and B apart", "G and B follow D. Listening to each separately helps you remember their order.", "If the wrong string sounds, find the correct line before your next pluck.", "Count from low E down to D, then find the next two lines: G and B."],
  ["Remember E A D G B E", "Standard tuning goes E, A, D, G, B, E from thickest to thinnest. Low E is string 6 and high E is string 1.", "Say each note name as you pluck the corresponding string.", "Treat these six names like stops on a route. Say each one on the way past."],
  ["Open strings in reverse", "Play from high E back to low E. Listen as the notes get steadily lower.", "Check the order of B and G on the way back.", "Think of walking downstairs: high E, B, G, D, A, low E."],
  ["Your first fret", "Fret zero is open. Fret one raises the pitch by one semitone. On high E, fret one sounds F.", "Set the fret first, then pluck that same string.", "Play open E, then press the first fret. That small rise is one semitone."],
  ["From open to fret 2", "The open B string sounds B. Its second fret sounds C sharp, two semitones higher.", "Stay on the B string. Change only from fret zero to fret two.", "Think of moving two steps along the same line rather than crossing to another line."],
  ["A short open-string riff", "Combine a few open strings into your first riff. Give each note time to sound clearly.", "When moving from B to high E, avoid plucking G by mistake.", "Listen to the notes as one small tune you could recognise again."],
  // First steps on the fretboard
  ["First fret with your index finger", "Guitarists call the index finger finger one. Place its tip on fret one, just behind the metal fret wire.", "The lab checks your fret number. On a real guitar, use only enough pressure to get a clear note.", "A fingertip can press the string precisely, much like pressing a small button."],
  ["Fingers 1 and 2", "Use your index finger at fret one and your middle finger at fret two. Each fret raises the pitch by one step.", "Wait until the new fret is in place before plucking.", "Let your fretting hand find its seat before your picking hand comes in."],
  ["Your ring finger", "The ring finger is finger three. Use three different fingers for frets one, two and three in the same position.", "Keep your elbow and fingers relaxed. Bring the hand closer instead of stretching hard.", "Count along the fingers from your index finger. The ring finger is third."],
  ["A small step with your little finger", "Your little finger is finger four. Play slowly so it has enough time to reach the fret and sound clearly.", "After fret four, pause at fret three and listen before bringing your little finger back.", "Keep the stretch small. A slight hand shift makes it easier to reach the fret."],
  ["Four-fret ladder", "The one-two-three-four pattern is chromatic. Each step moves up by one semitone.", "Match the spacing and volume of all four notes.", "Imagine climbing four stairs, one at a time and at an even pace."],
  ["A ladder across two strings", "Play the same one-two-three-four pattern on B and high E. You can keep the same basic hand shape.", "Check that your fingertip is lined up with the new string before plucking.", "Treat the two strings like neighboring staircases with the same number of steps."],
  ["Same fret, new string", "Keep fret two and move across the A, D and G strings. The pitch still changes when you change strings.", "Aim for the next string. Skip straight from A to G only when the tab asks for it.", "Think of three doors with the same number on different streets."],
  ["Skip a string", "Move from A to G without playing the D string in between. Plan the move slowly at first.", "If D sounds accidentally, shorten the pluck and try again.", "Imagine stepping over a crack in the pavement. Cross it without touching down on it."],
  ["A new position at fret 5", "Move your hand near fret five. Treat frets five, six and seven as a new starting position.", "On a real guitar, shift your whole hand so you do not have to reach for fret seven.", "Move your whole hand as if you were sliding a ruler along a table."],
  ["The same E in two places", "Open high E and fret five on the B string both sound E4. The pitch is the same, though the strings feel and sound slightly different.", "Listen to both, then use the exact string shown in the tab.", "Play the two notes back to back. See if you can hear the different tone at the same pitch."],
  // Beat, silence and groove
  ["One note per click", "A beat is a steady pulse. A quarter note takes one beat here. Count one, two, three, four along with the metronome.", "Give the click time to arrive. Listen closely if the practice feedback says you're early.", "Tap your foot with the clicks before trying to match them on guitar."],
  ["Let it ring for two beats", "A half note lasts two beats. Pluck once and let the sound ring through the next click.", "Count the second beat without starting another note.", "Ring a bell once. It keeps sounding even after your hand stops moving."],
  ["Leave a beat empty", "A rest is deliberate silence. The metronome and your count continue during the rest.", "Keep your hand ready without crossing the string on the empty beat.", "Clap on one and three. Count two silently in between."],
  ["Count one-and, two-and", "Split each beat into two equal halves. A note can land on the and between the numbered beats.", "Say the count out loud before trying it with the guitar.", "Tap your foot on the numbers and clap on each and."],
  ["Mix quarter and eighth notes", "Two half-beat notes fill one beat. Listen for both short and long gaps in this drill.", "After the quick pair, wait for the next beat.", "Use two short claps, then one longer pause, to feel how the groups differ."],
  ["Start between the beats", "An offbeat falls between two main clicks. After your first note, the pattern lands on the and between beats.", "Tap your foot on the main beat and pluck between taps.", "Picture two stepping stones. The offbeat is halfway between them."],
  ["Count in groups of three", "In three-four time, the count one, two, three keeps repeating. Give beat one a little extra weight.", "After three, return straight to one.", "Think of a waltz: strong, light, light."],
  ["The sway of 6/8", "Feel six eighth notes as two groups: one, two, three and four, five, six. Accents fall on one and four.", "Feel a smooth sway between groups instead of giving each note a hard accent.", "Think of a swing going forward on one and coming back on four."],
  ["A pickup after beat 4", "A pickup is a short note that leads into the next phrase. Aim its energy toward the next beat one.", "Give the pickup its full length and wait for the main beat.", "A short ‘ready’ comes just before a clear ‘go’. The pickup has the same job."],
  ["A short rhythm performance", "Combine open and fretted notes at a steady pace. Keep the beat firm before adding the decorative notes.", "Play a whole round without stopping before increasing the speed.", "Keep the pulse running underneath the phrase, like footsteps underneath a conversation."],
  // Open chords
  ["Your first Em shape", "A chord combines notes that sound together. In Em, press A and D at fret two and leave the other strings open.", "Select Em and sweep from low E to high E.", "Listen first to the two held notes, then hear how the open strings fill out the sound."],
  ["Am with one string muted", "Leave low E silent for Am. Play open A, fret two on D and G, fret one on B, and open high E.", "Start the sweep on A. Low E would add an extra note.", "Land on the open A string before moving through the rest of the chord."],
  ["The C major shape", "C major starts with C at fret three on A. The other notes are D two, open G, B one and open high E.", "Skip low E. Hear the bass C first, then the whole chord.", "Let the low C lead the shape, like the first note of a tune."],
  ["Six strings for G major", "This G shape uses low E three, A two, open D, open G, open B and high E three. The bass note is G.", "Cover all six strings in one smooth movement.", "Think of one long sweep across all six strings."],
  ["Four strings for D major", "D major starts on open D and continues with G two, B three and high E two. Leave E and A silent.", "Use a short sweep from D through the highest string.", "Compared with G, your starting point is two strings lower on the screen."],
  ["Compare E major and Em", "E major uses fret one on G. E minor leaves G open. That one note changes the sound of the chord.", "Play the G string separately after each shape change.", "Keep all the other notes in place and listen to the difference one finger makes."],
  ["Compare A major and Am", "A major uses fret two on D, G and B. For A minor, move only the B string to fret one.", "Keep open A as the bass note in both chords.", "Think of a single adjustment to the shape while the bass line stays put."],
  ["The small change to D minor", "D minor uses fret one on high E. D major uses fret two there. The other positions stay the same.", "Listen to high E by itself to hear what separates the two chords.", "Play the top note of each shape first, then listen again in the full chord."],
  ["A new colour with E7", "For E7, move the D string from fret two to open D. That open D gives the chord its minor seventh.", "Play E and E7 in turn. Listen closely to what changes on D.", "Listen for the extra tension that open D adds to the usual E chord."],
  ["Dsus2, Dsus4 and D", "A suspended chord replaces the third with a second or fourth. The high E frets are zero, three and two across these three shapes.", "Return to D at the end and listen to the chord settle.", "Treat the suspended shapes like two small detours before coming back to D."],
  // Chord changes and strumming
  ["Move from Em to G", "Both Em and G use all six strings. Keep your picking hand moving at the same pace while the shape changes.", "Get the next chord ready just before its beat.", "Think of changing gears while your forward speed stays steady."],
  ["An anchor from Am to C", "Am and C share fret one on B and fret two on D. On a real guitar, those fingers can stay in place.", "In the lab, compare the two shapes in the tab as you change chords.", "Let the shared fingers act like an anchor while just one part of the shape moves."],
  ["A shorter sweep from G to D", "G uses six strings and D uses four. Move the starting point as soon as you switch to D.", "Leave low E and A silent on the D chord.", "Pretend you are painting a shorter stripe. Start the stroke closer to the end."],
  ["C–G–Am–F", "In C major, this is a one, five, six minor, four progression. Roman numerals name each chord's role in the key.", "Use the shape guide to hear F. Practise the changes slowly and cleanly.", "Listen to how the chords feel like four stops in one repeating route."],
  ["G–C–D–G", "Begin on G, move through C and D, then return to G. Listen to how the move from D back to G feels.", "Start D on its own bass string. Return to low E when you switch back to G.", "The final G feels like arriving back where the progression started."],
  ["Downstrokes and upstrokes", "A downstroke moves from thick strings to thin. An upstroke moves from thin to thick. The two strokes feel different.", "Follow the arrows. Keep your wrist relaxed and each sweep smooth.", "Brush your hand across the strings in one direction, then reverse the path."],
  ["Bass, then the whole chord", "Play the lowest string first, then play the rest of the chord notes. This pattern is common in folk accompaniment.", "Let the bass note stand out and give the high strings a lighter touch.", "Treat the bass as a footstep underneath the brighter chord sounds."],
  ["Time your A–D–E changes", "The one, four and five chords in A are A, D and E. Find the right lowest string for each one.", "Keep the beat going. Slow down first if you need more time to change shapes.", "Practise just the bass strings before bringing in the rest of each chord."],
  ["Accent beats 2 and 4", "Backbeats give beats two and four a little more weight. Keep the other strokes light.", "Keep the target strings and the timing clean when you add the accents.", "Tap all four beats, but clap a little harder on two and four."],
  ["Change chords on an offbeat", "Sometimes the next chord arrives before the main click. Count the offbeat before attempting the change.", "Keep the picking hand steady. The click pattern stays the same while the chord moves earlier.", "Keep tapping the main beat and say ‘change’ between two taps."],
  // Scales and intervals
  ["Map the C major scale", "C major uses C, D, E, F, G, A and B. The next C is one octave above the starting one.", "Start with C at fret three on A. Give each string change the same attention as a fret change.", "Hear the second C as the top of a staircase that began on the first C."],
  ["G major and F sharp", "G major uses F sharp instead of F. Find F sharp at fret four on the D string.", "Take the move from F sharp to open G slowly.", "Listen for how F sharp pulls toward the next G."],
  ["The two sharps in D major", "D major uses F sharp and C sharp. Start on open D and find the octave D at fret three on B.", "Compare open D and the last D. Their name is the same even though one is higher.", "Think of D as your starting point and the octave as the same point on a higher floor."],
  ["E natural minor", "E natural minor uses E, F sharp, G, A, B, C and D. G is its minor third.", "Listen to E followed by G. That interval helps you hear the difference from major.", "Compare the character of E to G with the brighter sound of a major third."],
  ["E minor pentatonic", "A pentatonic scale uses five notes per octave. E minor pentatonic uses E, G, A, B and D.", "Remember the open-position pattern of two notes on each string in this drill.", "Play two notes at a time and let each pair lead you to the next string."],
  ["A minor pentatonic box", "A familiar box shape for A minor pentatonic sits around fret five. Its notes are A, C, D, E and G.", "Treat fret five as home. Relax your hand as you reach frets seven and eight.", "Notice how the scale fits inside a small area of the neck."],
  ["Major and minor thirds", "E to G is a minor third. E to G sharp is a major third. One semitone changes the character of the interval.", "Play open E first in each pair so your ear has the same reference point.", "Listen to both pairs one after the other to hear the change clearly."],
  ["Root and perfect fifth", "E to B is a perfect fifth. Play it with open low E and fret two on A.", "Hear both notes as a pair. Find open E again in each repetition.", "Listen for the stable sound these two pitches make together."],
  ["The octave shape", "C at fret three on A and C at fret five on G are an octave apart. Skip the D string in between.", "Leave D silent so the root and octave stand out clearly.", "Play the same note name on two floors, with a string in the middle that stays quiet."],
  ["Question and answer with a scale", "Use small groups of scale notes to make a musical question and answer.", "Listen to the answer come back home when it ends on C.", "Play the first group like a question that rises, then let the second group settle."],
  // Riffs and blues
  ["A low E rock riff", "A riff is a short musical line that repeats. E, G and A stand out in this original example.", "Keep open E steady. Make the move from fret three to fret five clean.", "Remember the riff by its repeating open note and the two higher frets."],
  ["E5 and G5", "Power chords contain a root and a fifth. This shape also doubles the root one octave up.", "Play only the three thickest strings.", "Listen to the open sound of E5, then move the same idea to G5."],
  ["Move a power chord shape", "Keep the same shape and move it along the fretboard. The root changes even though the interval stays the same.", "Compare E5, G5 and A5. Focus on the move between fret positions.", "Slide an imaginary stencil along the neck. Its outline stays the same."],
  ["Power chords with A-string roots", "Find B, C and D roots on the A string. Start the power chord shape on that string.", "If you hear low E, move the starting point to A.", "Find each bass note on its own before adding the rest of the shape."],
  ["The blues blue note", "Add E flat to A minor pentatonic to get the A blues scale. The blue note is at fret six on A.", "Let that note lead into the nearby E at fret seven.", "Hear the blue note as a bit of tension on the way to a stronger landing."],
  ["A long-short blues feel", "In swing, a pair of eighth notes often feels long then short, with the first note taking more of the beat.", "Say ‘daaa-ba’ slowly and line up the start of each pair with the click.", "Try even eighth notes first, then stretch the first sound in each pair."],
  ["A7–D7–E7", "The main dominant chords in A blues are A7, D7 and E7. Each contains a major third and a minor seventh.", "Compare your shape with the tab if a minor or suspended note slips in.", "Listen for the tension each seventh adds to the chord."],
  ["Map the 12-bar blues", "A classic A blues starts with four bars of A7, two of D7 and two of A7. It ends E7, D7, A7, E7.", "Play a chord on the first click of each bar and count the last three beats.", "Think of the twelve bars as three groups of four."],
  ["A short blues turnaround", "A turnaround brings a phrase back to its starting point. The bass notes in this line descend D, C, B, A.", "Keep each note clear and let the final A feel like home.", "Imagine taking the last turn of a circular route back to the beginning."],
  ["Play a blues answer", "The first phrase repeats a note and the second moves a little higher. The space between them is part of the groove.", "Give the silence between question and answer its full beat.", "Leave enough room for the first phrase to finish before answering."],
  // Arpeggios and fingerstyle
  ["Break the Em chord into notes", "Arpeggios pick the notes of a chord one after another. Listen to the open strings in Em first.", "Hold Em and pluck just one string at a time.", "Think of opening the chord like a fan, one blade at a time."],
  ["Thumb bass for Am", "The thumb often handles the bass notes in fingerstyle. On a real guitar, play A with your thumb and use fingers for the higher notes.", "The lab checks strings and timing. Start the count with the bass A.", "Let the thumb set the low pulse while the fingers handle the melody."],
  ["Alternate the bass in C", "A C chord can alternate between C and E in the bass while the higher notes stay clear.", "Move from A to D for every other bass note in this pattern.", "Practise the two bass notes back and forth before adding the higher ones."],
  ["A rolling pattern in G", "A roll lets the notes unfold from one string to the next. Move up and back down the G chord.", "Find all the strings before repeating. Then play the roll without stopping.", "Let the notes come out smoothly, like a ripple moving across water."],
  ["A four-string roll in D", "Roll across the four strings in a D chord. Listen for the difference between the low D and the high F sharp.", "Skip from G to B only when the tab shows that move.", "Think of the four strings as a short wave rising from its bass note."],
  ["Em–C broken chords", "The bass and some middle notes change when you move from Em to C. Use the same picking pattern for both chords.", "Find the first bass note of each group, then add the other strings.", "Keep your picking hand's routine steady while the other hand changes shape."],
  ["Fingerstyle waltz", "Count a waltz in three. Play the bass on one, then two higher notes.", "Give one a clear bass note and play two and three lightly.", "Listen for a strong, light, light pattern underneath the chords."],
  ["Travis-style alternating bass", "Add a higher melody over alternating bass notes. Loop the first pair slowly before moving on.", "Keep a steady thumb pulse. On a real guitar, practise the coordination slowly.", "Think of the thumb as a metronome underneath the melody."],
  ["Hear the open seventh chords", "Pick through C major seventh and E minor seventh one string at a time. Listen for the sound of each seventh.", "Leave the strings marked fret zero open.", "Hear how the seventh colours the chord after the lower notes sound."],
  ["A short fingerstyle piece", "Play an original pattern across Am, F, C and G. Follow the bass while the higher notes keep moving.", "On F, stick to the strings and frets in the tab. Aim for clear notes before speed.", "Use the bass line as a guide for where each picking group begins."],
  // Movable shapes and harmony
  ["The F barre shape", "F major uses the E shape moved to fret one. On a real guitar, your index finger holds a barre there.", "The camera checks fret positions. Use a real guitar to practise the pressure needed for a clear barre.", "Picture your index finger taking the place of the nut as the shape moves up one fret."],
  ["Move the E-shape barre", "The E-family barre gives you F, G and A at frets one, three and five. Its intervals stay the same.", "Use low E for the root. Check the starting fret before every move.", "Move the full shape like a stencil to a new place on the neck."],
  ["Major to minor barre", "In an E-shape barre, the third on the G string shifts by one fret between major and minor.", "Listen to the minor third in F minor and G minor. Sweep all six strings evenly.", "Pick the G string on its own to hear the one-note change between the two shapes."],
  ["The A-shape B minor barre", "B minor starts at fret two on A. Play D four, G four, B three and high E two while low E stays muted.", "Start on the A string. On a real guitar, use light pressure at the index-finger barre.", "Confirm the bass first, then strum the remaining four strings in one motion."],
  ["A-shape major and minor changes", "Going from B major to B minor moves the B string from fret four to fret three. Moving the minor shape up a fret gives C minor.", "Listen for what changes in the chord even when the bass note stays the same.", "Single out the moving note before comparing the full shapes."],
  ["A triad on three strings", "A triad is made of a root, a third and a fifth. Use only the three highest strings in this exercise.", "Sweep from G to high E. Leave the D string silent.", "Imagine a small strum window covering only three strings."],
  ["Three inversions of C", "C major still contains C, E and G when you put the notes in a different order. The bass can be C, E or G.", "Listen to the lowest note in each of the three voicings.", "Reorder three cards without changing which cards you are holding."],
  ["Keep chord voices close", "Chord changes sound smoother when notes stay near each other. Listen for close movement on the top three strings.", "Focus on the notes that move the least across each change.", "Compare how a small step between notes sounds next to a large jump."],
  ["Three-note jazz shells", "Shell voicings keep a few essential chord tones. Listen to D minor seven, G seven and C major seven in this progression.", "If you hit a muted middle string, pick the notes separately, then try a smaller sweep.", "Strip each chord back to the pitches that give it its character."],
  ["The same progression in a new key", "A one, four, five, one progression can be C–F–G–C in C major or G–C–D–G in G major.", "Listen for the same musical roles after the chord names change.", "Think of starting the same story on a different floor."],
  // Timing and performance
  ["Split a beat into triplets", "Fit three equally spaced notes inside each beat. Count ‘one-la-li, two-la-li’ to feel the spacing.", "Give each of the three notes the same amount of time.", "Fit three taps evenly between two foot taps."],
  ["Long-short dotted rhythm", "A dotted eighth followed by a sixteenth divides one beat into three quarters and one quarter.", "Give the short note its full space. Count the gap before speeding up.", "Think of a long first syllable with a short second syllable completing the beat."],
  ["A long-short-short gallop", "A gallop fits a half-beat note and two quarter-beat notes inside one beat.", "Say ‘daa-da-da’ before you add the picking motion.", "Keep each new ‘daa’ aligned with the next foot tap."],
  ["A riff in 5/4", "A bar of five-four has five quarter-note beats. It can feel like a group of three followed by a group of two.", "Give beats one and four a light accent. Return to one after five.", "Try counting ‘one-two-three, one-two’ while following the longer five-beat bar."],
  ["The bright sixth in D Dorian", "D Dorian uses D, E, F, G, A, B and C. D natural minor uses B flat instead of B natural.", "Pause on open B. Listen to how it sounds against D.", "Listen to the brightness of B natural before coming home to D."],
  ["Jump positions and land cleanly", "Moving a phrase from fret five up to frets nine through twelve takes a clear landing. Look ahead to the destination.", "Slide the hand as a unit and keep the picking pulse going through the move.", "Find the landing spot with your eyes before moving your hand."],
  ["How a slide sounds", "On a real guitar, a slide keeps the finger on the string as it travels from one fret to another. Here you can rehearse positions and timing.", "Feel five to seven and seven to nine as single motions. The lab checks your note positions and timing.", "Play the endpoints clearly before trying to connect them on a real instrument."],
  ["Chord tones in a jazz cadence", "Hear the tones in D minor seven, G seven and C major seven separately, then listen to how the two-five-one resolves.", "Find the third and seventh of each chord and hear their colour against the bass.", "Let the final C major seven feel like a clear answer to the movement before it."],
  ["Syncopation against the pulse", "Offbeat chord changes can push the groove forward. The clicks stay steady while the chord attacks shift.", "Count through silently first. Follow the upstroke cue where it falls off the beat.", "Keep your foot on the main beats while your hand places a note between them."],
  ["Final performance: an original phrase", "Start with a motif on the low strings, answer with higher chord tones, and finish by resolving to A.", "Check which strings or beats gave you trouble in the practice result, then repeat that pass.", "Hear the phrase as a small performance with a beginning, a reply and a landing."]
];

const pitches = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
const strings = ["low E", "A", "D", "G", "B", "high E"];

function startingHint(event) {
  const notes = event?.notes;
  if (!notes?.length) return "Start with the first highlighted note.";
  if (notes.length === 1) {
    const { string, fret } = notes[0];
    const pitch = pitches[(TUNING[string] + fret) % 12];
    return `Start on the ${strings[string]} string at fret ${fret}${fret === 0 ? " (open)" : ""}. The note is ${pitch}.`;
  }
  const frets = notes.map(({ string, fret }) => `${strings[string]} ${fret}`).join(", ");
  return `Start with ${event.label ?? "the chord"}. Play only these strings and frets: ${frets}.`;
}

function translateZero(chapter) {
  const [title, explain, example, steps, tip, [question, choices, why]] = zero[chapter.number - 1];
  return {
    ...chapter, title, explain, example, steps, tip, section: sections[Math.floor((chapter.number - 1) / 5)],
    level: startLevel, recall: { ...chapter.recall, question, choices, why }
  };
}

export function translateChapter(chapter) {
  if (chapter.courseId === "zero") return translateZero(chapter);
  const [topic, explain, tip, example] = topics[Math.floor((chapter.number - 1) / 10)] ?? [];
  if (!topic) return chapter;
  const [name, focus] = variants[(chapter.number - 1) % 10];
  const steps = [
    startingHint(chapter.events[0]),
    chapter.steps[1].startsWith("Is pass mein 12-bar")
      ? "This pass covers one section of the 12-bar progression. Open Practice check for the full form."
      : focus,
    chapter.events.some(event => event.notes.length > 1)
      ? "Strum the highlighted strings in the group. Leave the muted strings silent."
      : "Play each highlighted note on the right string and fret. Get it clean before increasing the speed."
  ];
  if (chapter.steps.length > 3) steps.push(`Count back to one at the start of each bar in ${chapter.meter}.`);
  return { ...chapter, title: `${topic} · ${name}`, explain, steps, tip, example };
}

export function translateCourse(course) {
  const index = course.id === "zero" ? 0 : Number(course.id.split("-")[1]);
  const [title, description] = englishCourses[index] ?? [course.title, course.description];
  return { ...course, title, description, level: course.id === "zero" ? startLevel : course.level };
}

export function englishLessonSpeech(chapter, phase = "intro") {
  if (phase === "recall") {
    return chapter.courseId === "zero" ? "Quick question. " + zero[chapter.number - 1][5][0] : "";
  }
  if (phase !== "intro" && phase !== "tip") return phases[phase] ?? "";
  const translated = translateChapter(chapter);
  if (phase === "tip") return translated.tip;
  if (chapter.courseId === "zero") return translated.explain + " " + translated.steps.slice(0, 2).join(" ");
  const [, focus] = variants[(chapter.number - 1) % 10];
  return translated.explain + " " + focus;
}

const glossary = {
  "Guitar": ["Guitar", "An instrument with strings that vibrate and make sound when you pluck them.", "Lightly pluck one string and listen as it vibrates."],
  "Taar (String)": ["String", "A thin line of metal or nylon stretched along the guitar. This guitar has six strings.", "Thick string 6 is at the top of the stage. Thin string 1 is at the bottom."],
  "Sur (Note)": ["Note", "A sound with a musical pitch, such as E or G. You can change the volume without changing its pitch.", "Pluck the E string softly, then louder. It remains E."],
  "Khuli taar (Open string)": ["Open string", "A guitar string played without pressing any fret.", "6:0 means play the thickest string and leave the fretboard alone."],
  "Fret": ["Fret", "A numbered position on the neck. Press a string just behind the fret wire to change its pitch.", "Find the first metal line and press the string just behind it to play fret 1."],
  "Nut": ["Nut", "The narrow strip at the start of the guitar neck, where the strings pass into the headstock.", "Fret 0 represents an open string. Fret 1 sits just past the nut."],
  "Bridge": ["Bridge", "The part of the guitar body that anchors the strings at the opposite end from the headstock.", "Look past the round sound hole to the row of six bridge pins."],
  "Fretboard": ["Fretboard", "The long, flat playing surface on top of the guitar neck where you place your fingers.", "Use it like a map. Pick a string, then find the numbered fret along it."],
  "Ungli ke number": ["Finger numbers", "Index is 1, middle is 2, ring is 3, and little finger is 4.", "Open your hand. Skip your thumb and count the other fingers from 1 to 4."],
  "Pluck": ["Pluck", "Brush or pick one string to make it vibrate and sound.", "To play only string 2, use a small motion across just that string."],
  "Semitone": ["Semitone", "The pitch distance between two neighboring frets on the same guitar string, also called a half step.", "Open high E becomes F when you move up to fret 1."],
  "Tuning": ["Tuning", "The assigned pitches of the open strings.", "Standard guitar tuning goes E, A, D, G, B, E from thickest string to thinnest."],
  "Tab": ["Tab", "Short for tablature. In the lab, it tells you which string and fret to play.", "2:1 means string 2, fret 1. The string number comes first."],
  "Ooncha ya neecha sur (Pitch)": ["Pitch", "How high or low a sound is. How loud it is is a separate quality.", "The thin high E still has a higher pitch when played quietly than a loudly played low E."],
  "Beat": ["Beat", "A regularly spaced pulse in music.", "Count 1, 2, 3, 4 as you walk. Each step is like one beat."],
  "Tempo aur BPM": ["Tempo and BPM", "Tempo is the speed of the beat. BPM tells you how many beats occur in one minute.", "At 60 BPM there is one beat each second. At 120 BPM there are two."],
  "Metronome": ["Metronome", "A device or app that clicks at regular intervals to help you keep a steady beat.", "Clap with four clicks. On the next round, play one string in place of each clap."],
  "Rest": ["Rest", "A written instruction to stay silent for a certain amount of time. The count keeps going.", "Clap on 1 and 3. Count 2 silently in between."],
  "Note ko chalne do": ["Let a note ring", "Pluck once and let the sound continue rather than cutting it off or plucking again.", "Ring a bell once. Listen as the sound gradually fades."],
  "Quarter note": ["Quarter note", "A note that lasts one beat in 4/4 time.", "Clap once on each count: 1, 2, 3, 4."],
  "Eighth note": ["Eighth note", "A note that lasts half a quarter-note beat. Two eighth notes fit inside one quarter note.", "Count ‘one-and, two-and’. Tap on each syllable."],
  "Offbeat": ["Offbeat", "A point between the main beats.", "Tap your foot on 1 and 2. Clap on the and in between."],
  "Bar (Chhota group)": ["Bar", "A group of beats, also called a measure. The count starts again at 1 in each new bar.", "In 4/4, count 1, 2, 3, 4 and return to 1."],
  "Ginti ka group (Meter)": ["Meter", "The pattern that tells you how the beats are grouped in each bar.", "In 3/4, count 1, 2, 3 and return to 1."],
  "Pickup note": ["Pickup note", "One or more notes that lead into the first strong beat of a phrase.", "It is like a short ‘ready’ before a clear ‘go’."],
  "Chord": ["Chord", "Several notes that together create a musical harmony.", "Play Em all at once, then listen to its strings one at a time."],
  "Shape": ["Chord shape", "A pattern of finger positions used to play a chord on a guitar.", "For Em, hold two frets and leave the other four strings open."],
  "Mute": ["Mute", "Keep a string silent. An X in a chord diagram means that string stays silent.", "For Am, leave low E silent and start the strum on A."],
  "Bass": ["Bass", "The lowest sound in a group of notes. The thicker strings usually play the bass on guitar.", "In a D chord, listen first to the open D string at the bottom of the sound."],
  "Strum": ["Strum", "Sweep your finger or pick across several strings in one motion.", "Sweep from the thick side to the thin side in one motion."],
  "Down aur up": ["Downstrokes and upstrokes", "A downstroke goes from thick to thin strings. An upstroke goes from thin to thick.", "A down arrow means a downstroke. An up arrow means an upstroke."],
  "Major aur minor": ["Major and minor", "Two note patterns with different sounds. Moving the third by one semitone changes a major chord into a minor chord.", "E major and E minor differ at the G string."],
  "Third": ["Third", "An interval above the root. A major third spans four semitones. A minor third spans three.", "E to G is three semitones. E to G sharp is four."],
  "Seventh": ["Seventh", "An interval above the root that adds a different colour to the chord. A 7 in the chord name tells you to listen for it.", "The D string switches to open when you move from E to E7. Listen to that D."],
  "Sus chord": ["Suspended chord", "A chord with a second or fourth in place of the third.", "Play Dsus4, then D. Listen as the high E string goes from fret 3 to fret 2."],
  "Progression": ["Progression", "An ordered series of chords. Its pattern can repeat.", "Play G, C, D and G. You start and finish on G."],
  "Scale": ["Scale", "An ordered group of pitches that can be played higher or lower.", "Play C, D, E, F, G, A, B and the next C."],
  "Key": ["Key", "The musical home of a melody and its chords. Other pitches can create a feeling of returning to it.", "Play a phrase in C, then end on C. Listen for the feeling of coming home."],
  "Sharp (♯)": ["Sharp (♯)", "A sharp raises the written pitch by one semitone.", "Move one fret higher than F to play F sharp."],
  "Interval": ["Interval", "The distance between two pitches, which you can measure in semitones.", "Fret 1 to fret 3 on one string spans two semitones."],
  "Root": ["Root", "The pitch that names a chord or scale and anchors its interval relationships.", "E is the root of an E chord."],
  "Perfect fifth": ["Perfect fifth", "An interval of seven semitones above the root.", "Count seven semitones up from E to get B."],
  "Octave": ["Octave", "A twelve-semitone interval between two pitches with the same note name.", "Open low E and open high E are both E, two octaves apart."],
  "Pentatonic": ["Pentatonic", "A scale with five distinct notes in each octave.", "Play E, G, A, B, D. The next E starts a new octave."],
  "Riff": ["Riff", "A short, repeated musical pattern that gives a piece a recognisable sound.", "Create a pattern with three notes and repeat it twice."],
  "Power chord": ["Power chord", "A root and fifth, sometimes with the root doubled an octave higher.", "E5 contains E and B, without a major or minor third."],
  "Blue note": ["Blue note", "A note that adds a distinctive colour to blues, often by leaning toward a nearby scale note.", "In A blues, listen to fret 6 move to fret 7 on the A string."],
  "Swing": ["Swing", "A long-short feel in pairs of notes. The exact balance can vary with the player and the tempo.", "Say ‘da-da’ evenly, then say ‘daaa-ba’ with the same overall beat."],
  "12-bar blues": ["12-bar blues", "A blues progression that lasts twelve bars.", "Play A7 at the start of bar 1. Count four beats before moving to bar 2."],
  "Turnaround": ["Turnaround", "A phrase near the end that leads you back to the beginning.", "Think of the final bend of a circular route leading back to the starting point."],
  "Arpeggio": ["Arpeggio", "The notes of a chord played separately, one at a time.", "Keep a chord shape held and pluck its strings in turn."],
  "Fingerstyle": ["Fingerstyle", "Playing individual strings with your picking hand's fingers.", "Use your thumb for a low string and another finger for a higher one. Listen to each by itself."],
  "Alternate bass": ["Alternating bass", "Moving back and forth between two low pitches or strings.", "Play A, D, A, D before adding the higher melody."],
  "Accent": ["Accent", "Extra emphasis given to a particular note or beat.", "Clap four times. Make the second and fourth claps stand out."],
  "Barre": ["Barre", "Holding two or more strings at the same fret with one finger.", "Your index finger can hold several strings at fret 1 for an F barre chord."],
  "Triad": ["Triad", "A chord made of three distinct notes: the root, third and fifth.", "C, E and G form a C major triad."],
  "Inversion": ["Inversion", "A chord arrangement in which a note other than the root is lowest.", "Rearrange C, E, G as E, G, C. E is now the lowest note."],
  "Voicing": ["Voicing", "The way a chord's notes are arranged across strings and octaves.", "Play C on different strings. The chord name stays the same, but its sound changes."],
  "Cadence": ["Cadence", "A small progression that gives music a sense of pause or arrival.", "Play G7 and then C. Listen for the feeling of an answer after a question."],
  "Shell voicing": ["Shell voicing", "A compact chord shape that keeps only the pitches needed to suggest the harmony.", "Play a G7 shell and let only its three target strings sound."],
  "Nayi key mein bajaana": ["Transposition", "Move a melody or harmony to a new pitch while keeping the intervals the same.", "Start C–F–G–C on G instead. It becomes G–C–D–G."],
  "Triplet": ["Triplet", "For this exercise, three equally spaced notes inside one beat.", "Tap a foot on 1 and say ‘one-la-li’ at an even pace before the next tap."],
  "Dotted rhythm": ["Dotted rhythm", "A dot makes a note last half its original length longer.", "A dotted half-beat note lasts three quarters of a beat."],
  "Gallop": ["Gallop", "A long-short-short figure of one half-beat and two quarter-beats.", "Say ‘daa-da-da’. Each new ‘daa’ should meet the next foot tap."],
  "Mode": ["Mode", "A scale pattern with its own root and character.", "Listen to B natural in D Dorian to hear how it differs from D natural minor."],
  "Slide": ["Slide", "On a real guitar, moving between frets while the finger stays on the string.", "Play frets 5 and 7 separately. A slide connects those pitches on a real string."],
  "Syncopation": ["Syncopation", "A rhythmic effect produced by emphasizing parts of the beat that are usually weaker.", "Keep tapping the main beats and clap between two taps."],
  "Phrase (Dhun ka tukda)": ["Phrase", "A group of notes that makes a musical thought, like a sentence.", "Play two notes as a question, then answer with another short group."]
};

export function englishHelpFor(chapter) {
  const translated = translateChapter(chapter);
  const words = helpFor(chapter).words.map(({ term }) => {
    const [name, meaning, example] = glossary[term];
    return { term: name, meaning, example };
  });
  return { example: translated.example, remember: translated.tip, words };
}
