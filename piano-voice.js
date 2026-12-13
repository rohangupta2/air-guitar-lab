// Bundled piano tutor audio. Timing values are in seconds.
const clips = new Map([
  ["first-key", {"hi": ["दो काली कीज़ साथ में ढूँढो। उनके ठीक बाईं ओर सी नोट है। दाएँ हाथ का अंगूठा वहाँ रखो, और हल्के से दबाकर छोड़ दो।", 7.232], "en": ["Find the pair of black keys. The white key just to their left is C. Rest your right thumb there. On the piano, the thumb is finger one.", 8.0467]}],
  ["first-three-notes", {"hi": ["सी के दाईं तरफ़ अगली दो सफ़ेद keys डी और ई हैं। सी पर अंगूठा, डी पर उसके बगल वाली उंगली, और ई पर बीच वाली उंगली रखो।", 7.4573], "en": ["D and E are the next two white keys to the right of C. Put your thumb on C, index finger on D and middle finger on E.", 7.649]}],
  ["black-key-landmarks", {"hi": ["तीन काली कीज़ को एक साथ ढूँढो। उनके ठीक बाईं ओर की सफ़ेद key एफ़ है। पहले एफ़ बजाओ। फिर उसके दाईं ओर की तीन सफ़ेद कीज़ बजाओ।", 7.6611], "en": ["The group of two black keys helps you find C. Now find the group of three. Its nearest white key to the left is F. Moving right from F gives you G, A and B.", 9.9165]}],
  ["five-finger-walk", {"hi": ["दाएँ हाथ की पाँच उंगलियाँ पास वाली पाँच सफ़ेद कीज़ पर रखो। अंगूठा सी पर होगा, और छोटी उंगली जी पर। पहले सी से जी तक जाओ, फिर वापस आओ।", 8.8967], "en": ["Set your five right-hand fingers over C, D, E, F and G. Walk up from C to G, then walk back down. Play one key at a time.", 8.5161]}],
  ["first-melody", {"hi": ["चलो, छोटी सी धुन बजाएँ। पहली लाइन सी से शुरू करो और जी पर रुको। दूसरी लाइन एफ़ से शुरू होगी और सी पर ख़त्म होगी। पहले डेमो सुन लो।", 8.0197], "en": ["Skip a few keys and listen to the bigger jumps. The first phrase is C, E, D, G. The answer is F, D, E, C. Together they make a little tune.", 9.1604]}],
  ["steady-beat", {"hi": ["बीट एक बराबर रफ़्तार से चलती है, घड़ी की तरह। कुछ notes के लिए एक गिनती है, और कुछ के लिए दो। अपनी गिनती की रफ़्तार वही रखो।", 8.0082], "en": ["A beat is like the regular ticking of a clock. In the demo, some notes last one count and some last two. Keep counting at the same speed.", 8.0966]}],
  ["black-key-steps", {"hi": ["सी और डी के बीच की काली key ढूँढो। उसे सी शार्प या डी फ़्लैट कहते हैं। सी, सी शार्प, और डी बजाकर तीनों आवाज़ें सुनो।", 7.62], "en": ["The black key between C and D is called C sharp or D flat. Both names point to the same sound. Play C, C sharp, D and listen to each small step.", 9.5727]}],
  ["half-and-whole-steps", {"hi": ["ई और एफ़ के बीच काली key नहीं है। इसलिए ई से एफ़ तक एक छोटा कदम है। फिर सी से डी बजाओ। वहाँ दो छोटे कदमों जितना फ़ासला है।", 7.9887], "en": ["A half step goes to the nearest key, black or white. E and F have no black key between them. C to D is two half steps, so it makes a whole step.", 8.8401]}],
  ["left-hand-walk", {"hi": ["अब बाएँ हाथ की बारी है। छोटी उंगली सी पर, और अंगूठा जी पर रखो। बीच वाली उंगलियाँ डी, ई और एफ़ बजाएँगी। पहले सी से जी तक जाओ, फिर वापस आओ।", 9.5938], "en": ["Play the same C, D, E, F and G with your left hand. Put your little finger on C and thumb on G. The finger numbers from C to G are now five, four, three, two, one.", 10.93]}],
  ["left-hand-pulse", {"hi": ["बाएँ हाथ की छोटी उंगली से सी बजाओ। फिर अंगूठे से जी बजाओ। ये दोनों आवाज़ें बारी-बारी बजेंगी, जैसे गाने के नीचे चलती हुई bass line।", 8.0717], "en": ["Alternate C and G with your left hand. Keep your little finger on C and thumb on G. This repeating pattern makes a simple bass line underneath a melody.", 9.7263]}],
  ["two-hand-conversation", {"hi": ["बाएँ हाथ से सी, डी, ई बजाओ। अब दायाँ हाथ जी, ए, बी से जवाब देगा। एक हाथ बजाए, तो दूसरा अपनी पहली key पर तैयार रहे।", 7.9897], "en": ["Let your left hand ask with C, D, E. Your right hand answers with G, A, B. The hands take turns, one phrase at a time.", 7.6275]}],
  ["first-double-notes", {"hi": ["दाएँ हाथ का अंगूठा सी पर और बीच वाली उंगली ई पर रखो। दोनों को एक साथ दबाओ। अब डी के साथ एफ़, और ई के साथ जी बजाओ।", 7.311], "en": ["Place your right thumb on C and middle finger on E. Press both keys at the same time. Then try D with F, followed by E with G.", 8.1303]}],
  ["build-a-chord", {"hi": ["पहले सी, ई और जी को एक-एक करके बजाओ। अब तीनों keys को अंगूठे, बीच वाली और छोटी उंगली से एक साथ दबाओ। ये सी मेजर chord है।", 7.8763], "en": ["C, E and G make a C major chord when played together. Hear the three notes separately first. Then press them together with your thumb, middle finger and little finger.", 9.9963]}],
  ["major-minor-contrast", {"hi": ["सी मेजर में सी, ई और जी हैं। अब ई की जगह उसके बाईं ओर की काली key, ई फ़्लैट बजाओ। सी और जी वहीं रहते हैं। ध्यान से सुनो, अब ये सी माइनर है।", 9.0697], "en": ["C major uses C, E and G. Replace E with the black key just to its left, E flat. Keep C and G where they are and hear the C minor chord.", 9.3228]}],
  ["broken-chord", {"hi": ["सी मेजर के notes, सी, ई और जी, एक-एक करके बजाओ। इसे arpeggio कहते हैं। सी से ऊपर जी तक जाओ, फिर ई से वापस सी पर आओ।", 8.0533], "en": ["Play the notes of C major one at a time. This is a broken chord, also called an arpeggio. Start by going up, then come back down.", 8.135]}],
  ["chord-homecoming", {"hi": ["पहले सी मेजर बजाओ। फिर सी, एफ़ और ए से एफ़ मेजर बजाओ। अगला chord है डी, जी और बी। फिर सी मेजर पर लौट आओ।", 7.0712], "en": ["After C major, play C, F and A. That's F major with C at the bottom. Then play D, G and B for G major. Return to C major and listen for the feeling of arriving home.", 11.3634]}],
  ["first-piece", {"hi": ["अपना पहला piece तीन हिस्सों में बजाओ। पहले बाएँ हाथ की bass, फिर दाएँ हाथ की धुन, और आखिर में सी मेजर chord। पहले हिस्से अलग सीखो, फिर जोड़ दो।", 9.4488], "en": ["Start with a C and G bass figure in your left hand. Pass the tune to your right hand. Play E and G together once, then finish on a C major chord.", 9.1137]}],
  ["try-marked-key", {"hi": ["चमकती हुई key देखो। पहले वही key बजाओ।", 2.8745], "en": ["Look for the highlighted key. Play that one first.", 2.6886]}],
  ["try-together", {"hi": ["इन keys को साथ दबाओ। हर key पर एक उंगली रखो।", 3.059], "en": ["Put one finger on each highlighted key, then press them together.", 3.5556]}],
  ["lesson-finished", {"hi": ["बढ़िया, पूरी exercise हो गई। अब इसे एक बार फिर बजाओ या अगला lesson खोलो।", 4.9275], "en": ["Well done. You played the whole exercise. Play it again or open the next lesson.", 4.7892]}],
]);

const cueByText = Object.fromEntries(["hi", "en"].map(language => [
  language, new Map(Array.from(clips, ([cue, entry]) => [entry[language][0], cue]))
]));

export function pianoVoiceText(cue, language) {
  return clips.get(cue)?.[language]?.[0];
}

export function pianoVoice(cue, language) {
  const id = clips.has(cue) ? cue : cueByText[language]?.get(cue);
  const clip = clips.get(id)?.[language];
  if (!clip) return [];
  const url = new URL(`./sounds/piano-tutor/${language}/${id}.m4a`, import.meta.url).href;
  return [{ url, start: 0, end: clip[1] }];
}
