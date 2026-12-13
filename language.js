const english = new Map([
  ["Seedha paath par jao", "Skip to lesson"],
  ["Studio ki language", "Studio language"],
  ["Light mode lagao", "Switch to light mode"],
  ["Dark mode lagao", "Switch to dark mode"],
  ["Dikhavat", "Appearance"],
  ["Device ki theme", "System default"],
  ["Course aur paath", "Courses and lessons"],
  ["Course chuno", "Choose a course"],
  ["Paath poore hue", "Lessons completed"],
  ["Poore hue paath", "Completed lessons"],
  ["Zero Se par jao", "Start from zero"],
  ["Sabhi paath mein dhoondho", "Search all lessons"],
  ["Paath dhoondho", "Find a lesson"],
  ["Search saaf karo", "Clear search"],
  ["Paath ki list", "Lesson list"],
  ["Paath badlo", "Change lesson"],
  ["Paath ke notes", "Lesson notes"],
  ["Pichhla paath", "Previous lesson"],
  ["Agla paath", "Next lesson"],
  ["Is paath ke kadam", "Steps in this lesson"],
  ["Samjho", "Learn"],
  ["Dekho", "Watch"],
  ["Saath karo", "Follow along"],
  ["Khud bajao", "Play solo"],
  ["Yaad karo", "Recall"],
  ["Dheere phir dikhao", "Replay slowly"],
  ["Dekhkar seekho", "Watch demo"],
  ["Practice shuru", "Start practice"],
  ["Demo suno", "Play demo"],
  ["Tareeqa", "Mode"],
  ["Apni speed", "Your own pace"],
  ["Beat ke saath", "With the beat"],
  ["Tumhara guitar", "Your guitar"],
  ["Touch, mouse ya keyboard se bajao", "Play with touch, mouse or keyboard"],
  ["Camera band hai", "Camera off"],
  ["Camera frames isi device par rehte hain.", "Camera frames stay on this device."],
  ["Camera on karo", "Turn camera on"],
  ["Hinglish voice coach", "Voice tutor"],
  ["Teacher ki awaaz", "Tutor voice"],
  ["Band hai", "Off"],
  ["Chalu karo", "Turn on"],
  ["Phir suno", "Hear it again"],
  ["Guitar ka fretboard", "Guitar fretboard"],
  ["Ungli ki jagah", "Fret here"],
  ["Taar bajao", "Pluck here"],
  ["Haath ki jagah", "Finger placement"],
  ["Ungli tikaane ka samay", "Finger hold progress"],
  ["Ungli phir dikhao", "Show placement again"],
  ["Guitar ki chhe taaren", "Six guitar strings"],
  ["Ungli kahan?", "Where does my finger go?"],
  ["Frets clear", "Clear frets"],
  ["Kaise bajayein", "How to play"],
  ["Fretboard par angootha aur uske bagal wali ungli milao. Doosre haath ki ungli ko gol chhed ke paas taar ke paar le jao.", "Pinch your thumb and index finger on the fretboard. Move a finger on your other hand across a string near the sound hole."],
  ["Mouse ya touch", "Mouse or touch"],
  ["Baayi taraf ungli ki jagah chuno. Daayi taraf taar dabao ya uske paar swipe karo.", "Select a fret on the left. Click or swipe across strings on the right."],
  ["6–1 se taar bajao. Fretboard par arrow keys se jagah chuno aur Enter dabao. Space se strum karo.", "Use keys 6–1 to pluck. On the fretboard, select a spot with the arrow keys and press Enter. Press Space to strum."],
  ["Kadam", "Steps"],
  ["Shabd", "Terms"],
  ["Bina dekhe yaad karo", "Recall check"],
  ["Ho gaya", "Done"],
  ["Camera frets", "Camera fretting"],
  ["Pinch tak hold", "Hold while pinching"],
  ["Pinch se lock", "Pinch to lock"],
  ["Mirror camera", "Mirror camera"],
  ["Haath ke points dikhao", "Show hand landmarks"],
  ["Teacher", "Tutor"],
  ["Bolne ki speed", "Speaking speed"],
  ["Aaraam se", "Relaxed"],
  ["Dheere", "Slow"]
]);

export function setupInterfaceLanguage() {
  const text = [];
  const attributes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const original = node.data;
    const translated = english.get(original.trim());
    if (translated) text.push([node, original, original.replace(original.trim(), translated)]);
  }
  for (const element of document.querySelectorAll("[aria-label], [placeholder]")) {
    for (const name of ["aria-label", "placeholder"]) {
      const original = element.getAttribute(name);
      const translated = english.get(original);
      if (translated) attributes.push([element, name, original, translated]);
    }
  }

  return language => {
    const isEnglish = language === "en";
    document.documentElement.lang = isEnglish ? "en-IN" : "hi-Latn-IN";
    for (const [node, original, translated] of text) {
      if (node.isConnected) node.data = isEnglish ? translated : original;
    }
    for (const [element, name, original, translated] of attributes) {
      element.setAttribute(name, isEnglish ? translated : original);
    }
    document.getElementById("language-hi").setAttribute("aria-pressed", String(!isEnglish));
    document.getElementById("language-en").setAttribute("aria-pressed", String(isEnglish));
  };
}
