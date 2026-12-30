/* ---------- New lesson design (test copy at /next/, chapter 1a only) ----------
   One screen, one action. The action lives in the content (the voice pill, a play button, the answer cards);
   Continue waits at the bottom in gray and turns yellow once that action is done. Designs: "HomeKey lesson screens".
   Loaded after app.js and reuses its Sound, Voice, Spotify, Progress, keyboard and content. */
var AUDIO_BASE = '../'; // the recordings live in the main folder, one level up
var NEW_LESSON = { '1a': true, '1b': true };

// Play step text for the new design (the old recording, voice-1a-play.mp3, no longer matches it).
// v2 voices that live in this folder (not the main one), e.g. the ElevenLabs stand-in for the 1a Idea (backlog #13).
CONTENT.chapters['1a'].voiceV2 = 'voice-1a-idea-v2.mp3';

// Songs screens (new design, Nov 25, 2026): no groove; Cady says her line, then the song card appears.
// One entry per song, in order; Cady's lines are ElevenLabs recordings in this folder.
CONTENT.chapters['1a'].songsV2 = [
  { headline: 'Hear it in a song', voice: 'voice-1a-songs-v2.mp3',
    intro: 'Songs that never leave home are rare, but they exist! Let\'s hear a few. Maybe you know some of them already.' },
  { headline: 'One more song', voice: 'voice-1a-song2-v2.mp3',
    intro: 'Next up: Coconut! You might hear one spicy extra note in the chord. Don\'t worry about it for now. We\'ll get to it soon!' },
  { headline: 'One last song', voice: 'voice-1a-song3-v2.mp3',
    intro: 'Here\'s something different: Inventions, by Maserati. No words, just guitar patterns that repeat over a steady, driving beat. And it stays home the whole time! Listen to how much can happen without ever leaving.' }
];
// Ear training (new design, Nov 25, 2026): in round 1 Cady explains the game, then the play button and answers appear.
// Her line: voice-1a-ear-v2.mp3 (ElevenLabs, in this folder).
CONTENT.chapters['1a'].earV2 = {
  prompt: 'Did the music stay home, or leave?', // shorter: Cady already says "you'll hear four chords"
  intro: 'Now test your ear! You\'ll hear four chords. Did the music stay home, or did it leave? Tap your answer. There are ten rounds, so take your time.',
  voice: 'voice-1a-ear-v2.mp3'
};
/* ---------- 1b in the new design (started Nov 26, 2026; screen by screen) ----------
   One pair of words everywhere: happy and sad (backlog #4). Done so far: the Idea screen (sad Cady under a
   moon, her line voice-1b-idea-v2.mp3). The other screens are interim: the old content in the new frame. */
(function () {
  var b = CONTENT.chapters['1b'];
  b.title = 'Happy home, sad home';
  CONTENT.section1.chapters.forEach(function (x) { if (x.id === '1b') { x.title = 'Happy home, sad home'; } });
  b.mood = 'sad';
  b.headlineV2 = 'Home can feel sad, too.';
  b.voiceV2 = 'voice-1b-idea-v2.mp3';
  b.explainV2 = ['Home can feel happy or sad! A happy home is called major. A sad home is called minor. And here\'s the surprise: only one note is different. The middle one!'];
  b.demoV2 = { title: 'Hear happy, then sad', sub: 'Tap play and watch the middle note.', label: 'Play happy, then sad', lit: [], caption: '',
    // after the first chord, the middle note visibly steps down: E keeps a dashed outline, a tag names the change
    move: { from: 64, to: 63, at: 1.6, tag: 'One note down', pointer: 'hand' } }; // pointer: 'hand' or 'arrow' (Nov 26: trying the hand)
  b.demo = function () { playBeats([{ notes: C_MAJOR.notes, bass: 48, caption: 'Happy: C major (C, E, G)' }, { notes: C_MINOR.notes, bass: 48, caption: 'Sad: C minor (C, E\u266D, G)' }], 1.6, 'block'); };
  b.choose.prompt = 'Listen to the chord. Is it happy or sad?';
  b.choose.options = [{ q: 'major', icon: '😊', label: 'Happy', sub: 'major' }, { q: 'minor', icon: '😢', label: 'Sad', sub: 'minor' }];
  // Ear training in the new design (Dec 27, 2026), like 1a's. Her line still needs recording (backlog #28,
  // voice-1b-ear-v2.mp3): until then voice is null and round 1 shows her line as text, with the game right below.
  b.earV2 = {
    prompt: 'Is this home happy, or sad?',
    intro: 'Now test your ear! You\'ll hear one chord. Does home feel happy, or sad? Tap your answer. There are ten rounds, so take your time.',
    voice: 'voice-1b-ear-v2.mp3', // missing on purpose until Natalie records it: the phone's own voice reads it (Dec 29, 2026)
    play: 'Play the chord',
  };
  // Play (Dec 27, 2026; one mood per round since Dec 27 testing): "you color home". Cady plays a tune and holds
  // C and G; you add the middle note on the big stone of each bar: E when the tune is happy, E flat when it's sad.
  // Bar 1 is for listening; you join from bar 2. Rounds 1-2 give a hint (happy, then sad), rounds 3-6 are by ear
  // (two happy, two sad, shuffled), then an optional bonus with the whole chord. Her line isn't recorded yet: the
  // file is missing on purpose, so the phone's own voice reads it for now; drop the mp3 into next/ later.
  b.play2 = { title: 'Your turn to play', tips: [], endHere: false, beatDur: 0.75, ball: true, bigStones: true,
    mood: {
      rounds: 6,
      // Three short tunes (placeholders until Troy writes his own), four bars each, on C D E F G only. Written happy;
      // the sad version swaps E for E flat. Arrays are two eighth notes.
      tunes: [
        [[72, 76, 79, 76], [[79, 77], 76, [74, 76], 72], [72, 76, 79, 76], [[77, 76], 74, [76, 74], 72]],
        [[79, [77, 76], 77, 79], [76, [74, 72], 76, 79], [79, [77, 76], [74, 76], 77], [76, 74, [76, 74], 72]],
        [[76, 76, [77, 79], 76], [74, 74, [76, 77], 74], [76, [79, 77], 76, 74], [72, [74, 76], 74, 72]]
      ]
    },
    voice: 'voice-1b-play-v2.mp3',
    intro: 'Your turn! I\'ll play a tune, and hold C and G for you. Listen to the first bar, then add the middle note: E if the tune sounds happy, E flat if it sounds sad. The first two rounds give you a hint. After that, it\'s all by ear!',
    reminder: 'I hold <b class="iaccent">C</b> and <b class="iaccent">G</b>. Listen first, then add <b class="iaccent">E</b> if it\u2019s happy, <b class="iaccent">E\u266D</b> if it\u2019s sad.',
    reminderShort: 'I hold <b class="iaccent">C</b> and <b class="iaccent">G</b>. Listen first, then add <b class="iaccent">E</b> if it\u2019s happy, <b class="iaccent">E\u266D</b> if it\u2019s sad.',
    reminderWhole: 'Bonus: play all three, <b class="iaccent">C</b>, the middle note, and <b class="iaccent">G</b>. I just play the tune.' };
  b.play2.beats = moodBeats(b.play2, 'H', false, 0); // sets the road's length: 4 bars of 4 beats
  // Songs: at least three per lesson (Natalie, Nov 26, 2026). All three songs use the new song design (no groove).
  b.songs.push({ title: 'Get Up, Stand Up', artist: 'Bob Marley & The Wailers', kind: 'Minor home',
    url: 'https://open.spotify.com/track/2Mw8xQJpIDAgrktDXEqxCs', spotifyId: '2Mw8xQJpIDAgrktDXEqxCs',
    startAt: 9 }); // skip the opening bars, where the bass moves around before it settles on home
  // Song 3 (Nov 27, 2026, on trial): Humankind replaced A l'écoute du moro, whose 30-second phone preview lands in its major part.
  b.songs.push({ title: 'Humankind', artist: 'Dhafer Youssef', kind: 'Minor home',
    url: 'https://open.spotify.com/track/3urHsuSN1wtFkqnRZskBev', spotifyId: '3urHsuSN1wtFkqnRZskBev' });
  b.songsV2 = [
    { headline: 'Hear it in a song', voice: 'voice-1b-song1-v2.mp3',
      intro: 'Let\'s hear a sad home in real songs! First: Carol of the Bells. Four little notes circle round and round, like bells ringing in the cold. Can you hear how the home feels sad?' },
    { headline: 'One more song', voice: 'voice-1b-song2-v2.mp3',
      intro: 'Next up: Get Up, Stand Up, by Bob Marley! The home here is sad, but listen to that beat. Sad doesn\'t have to mean slow!' },
    { headline: 'One last song', voice: 'voice-1b-song3-v2.mp3',
      intro: 'And the last one: Humankind, by Dhafer Youssef, a musician from Tunisia. Listen closely: the home stays sad the whole time.' }];
  b.recap = ['Home can feel happy or sad.', 'Happy is major. Sad is minor.', 'One note makes the difference: the middle one steps down.'];
  // Recap in the new design (Dec 29, 2026), like 1a's. Her line is missing on purpose until Natalie records it:
  // the phone's own voice reads it, and the points light up by where each one starts in her words (cueAt).
  // Once recorded, measure cues (seconds) and cuesEnd like 1a's.
  b.recap2 = {
    voice: 'voice-1b-recap-v2.mp3', line: 'Well done! Here\'s what to remember.',
    intro: 'Well done! Here\'s what to remember. Home can feel happy, or sad. A happy home is major, and a sad home is minor. And just one note makes the difference: the middle note steps down, from E to E flat.',
    cueAt: ['Home can feel', 'A happy home', 'And just one note']
  };
})();

// Recap (new design, Nov 26, 2026): Cady cheers and reads the points; each lights up while she says it.
// cues: when each point starts in voice-1a-recap-v2.mp3 (seconds); measure again if the line is re-recorded.
CONTENT.chapters['1a'].recap2 = {
  voice: 'voice-1a-recap-v2.mp3', line: 'Well done! Here\'s what to remember.',
  intro: 'Well done! Here\'s what to remember. A song can stay on one chord, and that chord is home. Home is where the music feels at rest. And when the chord changes, the music has left home.',
  cues: [3.0, 7.45, 10.4], cuesEnd: 13.9
};
// The third song, v2 only (added Nov 25, 2026): an instrumental that never leaves its one home.
CONTENT.chapters['1a'].songs.push({ title: 'Inventions', artist: 'Maserati', kind: 'Instrumental home',
  url: 'https://open.spotify.com/track/25WeY1hkgBRLjwl0R7JiB8', spotifyId: '25WeY1hkgBRLjwl0R7JiB8',
  startAt: 30 }); // the track opens with near silence: start where the music is clearly there

CONTENT.chapters['1a'].play2 = {
  title: 'Your turn to play',
  text: 'Time to make your own little tune! Here\'s how: start the groove, and play along! Any melody or sequence of notes, one note at a time, in any order and rhythm you like.',
  tips: ['Skip the black keys.', 'When the groove stops, end on <b>C</b>. Notice how it feels like landing home.'],
  caption: 'The groove plays C major: C, E, G',
  // About 16 seconds, enough time for a little tune; the home chord lands on beat 1 of the last bar and rings out (hold, in seconds).
  beats: repeat(C_MAJOR, 20).concat([{ notes: C_MAJOR.notes, bass: C_MAJOR.bass, caption: C_MAJOR.caption, hold: 3.2 }]), beatDur: 0.75, // lands home on beat 1 of bar 6 and rings for the whole bar (Dec 29, 2026)
  ball: true, // the bouncing ball over the keys (Dec 25, 2026)
  // New design (Nov 25, 2026): Cady sets up the exercise, then a short reminder replaces her line on screen.
  voice: 'voice-1a-play-v2.mp3',
  intro: 'Your turn! In this groove, the chord stays home the whole time. But your melody doesn\'t have to! Make up a little tune, one note at a time. Skip the black keys, and when the groove stops, end on C. Hear how it lands home?',
  reminder: 'Make up a little tune on the white keys. Follow the ball, and when it lands on the house, play <b class="iaccent">C</b>!',
  reminderShort: 'Make up a tune, follow the ball, and land on <b class="iaccent">C</b>!' // with the ball: Cady shrinks once she's done, to fit one screen
};

// 1b Play: the groove for one round: tune number t, in one mood (H happy, S sad); Cady holds C and G unless whole.
function moodBeats(p, mood, whole, t) {
  var out = [], sad = function (n) { return mood === 'S' && n % 12 === 4 ? n - 1 : n; }; // E becomes E flat
  p.mood.tunes[t % p.mood.tunes.length].forEach(function (bar) {
    bar.forEach(function (x) {
      var mel = Array.isArray(x) ? [{ n: sad(x[0]), at: 0, d: 0.5 }, { n: sad(x[1]), at: 0.5, d: 0.5 }] : [{ n: sad(x), at: 0, d: 0.95 }];
      out.push({ notes: whole ? [] : [60, 67], bass: 48, caption: '', mel: mel });
    });
  });
  out = out.slice(0, out.length - 3); // land home on beat 1 of the last bar (Dec 29, 2026), not its last beat
  var last = out[out.length - 1];
  last.hold = 3.2; last.mel = [{ n: 72, at: 0, d: 4 }]; // the tune lands on C and rings for the whole bar
  return out;
}

var L = (function () {
  var s = null;
  var ICON = {
    play: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4 L20 12 L6 20 Z"></path></svg>',
    stop: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="5" width="14" height="14" rx="2"></rect></svg>',
    again: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12 A8 8 0 1 0 7 5.8"></path><path d="M4 4 V9 H9"></path></svg>',
    bars: '<svg class="lbars" aria-hidden="true" width="30" height="22" viewBox="0 0 30 22"><rect x="1" y="8" width="4" height="6" rx="2"></rect><rect x="9" y="2" width="4" height="18" rx="2"></rect><rect x="17" y="5" width="4" height="12" rx="2"></rect><rect x="25" y="9" width="4" height="4" rx="2"></rect></svg>',
    back: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12 H5 M11 6 L5 12 L11 18"></path></svg>',
    close: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6 L18 18 M18 6 L6 18"></path></svg>',
    phones: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14 V12 A9 9 0 0 1 21 12 V14"></path><rect x="3" y="14" width="4" height="7" rx="1.5" fill="currentColor"></rect><rect x="17" y="14" width="4" height="7" rx="1.5" fill="currentColor"></rect></svg>',
    arrow: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12 H19 M13 6 L19 12 L13 18"></path></svg>',
    check: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12 L10 17 L19 7"></path></svg>',
    cross: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M7 7 L17 17 M17 7 L7 17"></path></svg>',
    note: '<svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18 V5 L20 3 V16"></path><circle cx="6.5" cy="18" r="2.5"></circle><circle cx="17.5" cy="16" r="2.5"></circle></svg>',
    cheer: '<svg aria-hidden="true" width="64" height="76" viewBox="0 0 64 76"><line x1="46" y1="52" x2="46" y2="8" stroke="#F5B841" stroke-width="4.5" stroke-linecap="round"></line><path d="M46 8 C48 22 62 26 58 44 C58 32 51 28 46 26 Z" fill="#F5B841"></path><ellipse cx="27" cy="57" rx="22" ry="16" transform="rotate(-18 27 57)" fill="#F5B841"></ellipse><path d="M17 52 Q20 48 23 52" fill="none" stroke="#1A1300" stroke-width="2.2" stroke-linecap="round"></path><path d="M29 49 Q32 45 35 49" fill="none" stroke="#1A1300" stroke-width="2.2" stroke-linecap="round"></path><path d="M20 61 Q28 68 37 58" fill="none" stroke="#1A1300" stroke-width="2.4" stroke-linecap="round"></path><path d="M8 50 L2 40" stroke="#F5B841" stroke-width="4" stroke-linecap="round"></path></svg>'
  };

  function ch() { return CONTENT.chapters[s.id]; }
  // Fade something in only the first time it appears: the screen is redrawn on every voice change (start, end,
  // replay), and replaying the fade made the text look like it reloaded.
  // (A redraw during the fade continues it from where it was, via a negative delay, instead of starting over.)
  function fadeOnce(key) {
    s.seen = s.seen || {};
    var now = Date.now(), t0 = s.seen[key] || (s.seen[key] = now), gone = now - t0;
    return gone > 500 ? '' : ' fadein" style="animation-delay: -' + gone + 'ms';
  }
  // The new-design entry for a song screen ('song0', 'song1', ...), if that song has one.
  function v2Song(name) { var c = ch(), si = songIndex(name); return si >= 0 && c.songsV2 && c.songsV2[si] || null; }
  function cur() { return s.list[s.i]; }
  function songIndex(name) { return name.indexOf('song') === 0 ? Number(name.slice(4)) : -1; }
  function stepOf(name) { return songIndex(name) >= 0 ? 1 : { idea: 0, demo: 0, ear: 2, play: 3, recap: 4 }[name]; }

  /* ---------- Voice: the note reads the screen's text aloud ---------- */
  function voiceFor(name) {
    var c = ch();
    var v = name === 'idea' ? c.voice && { url: c.voiceV2 || c.voice.audio, local: !!c.voiceV2, words: (c.explainV2 || (c.voice.skipHeadline ? c.explain : [c.headline].concat(c.explain))).join(' ') }
      : v2Song(name) ? { url: v2Song(name).voice, local: true, words: v2Song(name).intro }
      : name === 'song0' ? c.listenVoice && { url: c.listenVoice.audio, words: c.listenIntro }
      : name === 'play' && c.play2 && c.play2.voice ? { url: c.play2.voice, local: true, words: c.play2.intro }
      : name === 'ear' && c.earV2 ? (s.round === 1 && !s.picked && !!c.earV2.voice) && { url: c.earV2.voice, local: true, words: c.earV2.intro }
      : name === 'ear' ? (hasGuide(c.choose) && s.round === 1 && !s.picked) && { url: c.choose.voice.audio, words: c.choose.intro }
      : name === 'recap' && c.recap2 ? { url: c.recap2.voice, local: true, words: c.recap2.intro }
      : name === 'recap' ? hasGuide(c.recapGuide) && { url: c.recapGuide.voice.audio, words: [c.recapGuide.intro].concat(c.recap).join(' ') }
      : null;
    return v && (v.url || Voice.supported) ? v : null;
  }
  // The voice is the first thing to do on a screen that has one, until it has been heard (or read instead).
  function voiceFirst(name) { return !!voiceFor(name) && name !== 'recap' && !s.heard[name] && !s.read[name]; }
  // Subtitles that only repeat Cady show in text mode only (Dec 25, 2026); with her voice on, she just talks.
  function textShown(name) { return !voiceFor(name) || TextMode.on(); }

  function speak() {
    var name = cur(), v = voiceFor(name);
    if (!v) { return; }
    if (s.voice === 'speaking' || s.voice === 'loading') { Voice.stop(); voiceEnded(); return; }
    stopAll();
    s.voice = 'loading'; refresh();
    var begin = function () { if (s && cur() === name && s.voice === 'loading') { s.voice = 'speaking'; refresh(); } };
    var finish = function () { if (s && cur() === name && (s.voice === 'speaking' || s.voice === 'loading')) { voiceEnded(); } };
    timers.push(setTimeout(begin, 4000)); // some browsers never report the start
    if (v.url) { Voice.play((v.local ? '' : AUDIO_BASE) + v.url, v.words, begin, finish); } else { Voice.speak(v.words, begin, finish); }
    if (name === 'recap' && ch().recap2) { followRecapCues(); }
  }
  // Heard, or stopped part way: either way the screen moves on to its next action.
  function voiceEnded() { s.voice = 'idle'; s.heard[cur()] = true; refresh(); }

  /* ---------- Grooves: one at a time; Stop, the end of the groove, or any other sound counts as heard ---------- */
  function startGroove(id, beats, beatDur, style) {
    playBeats(beats, beatDur, style); // stops every other sound first
    s.groove = id;
    timers.push(setTimeout(function () { if (s && s.groove === id) { s.groove = null; grooveHeard(id); refresh(); } }, lastPlayLen * 1000 + 300));
    refresh();
  }
  function grooveHeard(id) {
    if (id === 'play' && ch().play2.mood) { // 1b: a round counts once its groove has played (or was stopped)
      var m = moodSt(), tapped = Object.keys(m.taps).length;
      m.done[m.r] = true; m.score = tapped ? Object.keys(m.taps).filter(function (k) { return m.taps[k]; }).length : null;
      s.playGroove = s.playGroove || m.done[ch().play2.mood.rounds - 1]; // after the last round (no play.ready(): it would light C minor)
      if (s.ball !== 'landed') { light(moodWhole() ? [] : [60, 67], ''); }
      return;
    }
    if (id === 'play') { s.playGroove = true; ch().play.ready(); if (s.ball === 'landed') { landLight(); } else { light(ch().play2.lit || C_MAJOR.notes, ch().play2.caption); } }
    else { s.songs[id] = s.songs[id] || {}; s.songs[id].groove = true; }
  }
  // Called by app.js when all sounds stop: a playing groove counts as heard.
  function onStop() {
    if (!s || state.view !== 'lesson') { return; }
    if (s.groove) { var g = s.groove; s.groove = null; grooveHeard(g); }
  }
  // Called by app.js when only the voice is hushed (a piano key, another sound): the groove keeps playing.
  function onHush() {
    if (!s || state.view !== 'lesson') { return; }
    if (s.voice === 'speaking' || s.voice === 'loading') { s.voice = 'idle'; s.heard[cur()] = true; refresh(); }
  }

  /* ---------- Ear training ---------- */
  function setupEar() {
    s.round = 1; s.results = []; s.picked = null; s.asked = false; s.listening = false; s.listened = false;
    state.round = 1; s.q = drawQuestion(ch(), null);
  }
  function ask() {
    var c = ch();
    c.choose.play(s.q);
    s.asked = true; s.listening = true;
    var secs = s.q.beats ? s.q.beats.length * 0.8 + 0.4 : 1.8;
    var round = s.round;
    timers.push(setTimeout(function () { if (s && s.round === round && s.listening) { s.listening = false; s.listened = true; refresh(); } }, secs * 1000));
    refresh();
  }

  /* Cady's short verdict after each answer ("Correct!", "Almost!" ...), picked at random but never the same twice
     in a row. The chords replay only once she's done, so the two never overlap. Clips live in this folder. */
  var VERDICT = {
    good: [['voice-ear-correct-1.mp3', 'Correct!'], ['voice-ear-correct-2.mp3', 'Yes! That\'s it!'], ['voice-ear-correct-3.mp3', 'You got it!']],
    bad: [['voice-ear-notquite-1.mp3', 'Not quite.'], ['voice-ear-notquite-2.mp3', 'Almost!'], ['voice-ear-notquite-3.mp3', 'Hmm, not this time.']]
  };
  var lastVerdict = null;
  function verdictVoice(good, then) {
    var list = VERDICT[good ? 'good' : 'bad'].filter(function (x) { return x[0] !== lastVerdict; });
    var pickV = list[Math.floor(Math.random() * list.length)], round = s.round, done = false;
    lastVerdict = pickV[0];
    var go = function () { if (!done && s && s.round === round && s.picked) { done = true; then(); } };
    if (TextMode.on()) { timers.push(setTimeout(go, 400)); return; } // text mode: no spoken verdict
    Voice.play(pickV[0], pickV[1], function () {}, function () { timers.push(setTimeout(go, 150)); });
    timers.push(setTimeout(go, 3000)); // in case the clip never reports its end
  }

  /* ---------- Moving through the screens ---------- */
  // opts.cadyStarts: reached by tapping on from the previous lesson or the intro, so Cady starts the Idea by herself.
  // From the path she waits for a tap (the user may have opened it just to look, somewhere they can't play sound).
  function start(id, opts) {
    stopAll();
    s = { id: id, i: 0, voice: 'idle', heard: {}, read: {}, demoPlayed: false, songs: {}, groove: null, spotOpen: null,
      round: 1, results: [], q: null, picked: null, asked: false, listening: false, playGroove: false };
    s.list = ['idea', 'demo'];
    CONTENT.chapters[id].songs.forEach(function (x, i) { s.list.push('song' + i); });
    s.list.push('ear', 'play', 'recap');
    if (TextMode.on()) { s.list.forEach(function (n) { s.read[n] = true; }); } // her words show right away
    state.chapter = id; state.lit = []; state.caption = '';
    go('lesson');
    render();
    if (opts && opts.cadyStarts && voiceFor('idea') && !TextMode.on()) { speak(); }
  }
  function goTo(i, back) {
    stopAll();
    s.i = i; s.voice = 'idle'; s.spotOpen = null; s.groove = null; s.ball = 'idle';
    var name = cur();
    Progress.reach(s.id, stepOf(name));
    state.lit = []; state.caption = '';
    // Plain keys until the chord has played (Dec 28, 2026): lit keys looked like the main button; they light up with the sound.
    if (name === 'demo') { var dv = ch().demoV2; state.lit = !s.demoPlayed ? [] : dv ? dv.lit : C_MAJOR.notes; state.caption = !s.demoPlayed ? '' : dv ? dv.caption : 'Home: C major (C, E, G)'; }
    if (name === 'ear') { setupEar(); }
    if (name === 'play' && !ch().play2.voice) { state.lit = ch().play2.lit || C_MAJOR.notes; state.caption = ch().play2.caption; }
    render();
    window.scrollTo(0, 0);
    // Without a voice guide, the first chords play as soon as the ear training opens.
    if (name === 'ear' && !voiceFor('ear') && !(ch().earV2 && !ch().earV2.voice)) { ask(); } // 1b, until recorded: read Cady's line first, then tap Play
    // The new Songs screen is reached by tapping Continue, so Cady may start by herself (not when coming back).
    if ((v2Song(name) || (name === 'ear' && ch().earV2) || (name === 'play' && ch().play2.voice) || (name === 'recap' && ch().recap2)) && !back && !s.heard[name] && !s.read[name] && voiceFor(name)) { speak(); }
  }
  // Continue on a song screen waits until the song has had about 8 seconds (Dec 28, 2026: it lit up the moment Play
  // was tapped). A plain timeout, not in timers, so starting the song (which stops other sounds) doesn't cancel it.
  var SONG_WAIT = 8;
  function songOk(i) {
    var sg = s.songs['song' + i], me = s;
    if (sg.ok || sg.wait) { return; }
    sg.wait = true;
    setTimeout(function () { sg.ok = true; sg.wait = false; if (s === me && songIndex(cur()) === i) { refresh(); } }, SONG_WAIT * 1000);
  }
  function canContinue(name) {
    var si = songIndex(name);
    if (name === 'idea') { return !voiceFor('idea') || !!s.heard.idea || !!s.read.idea; }
    if (name === 'demo') { return !!s.demoDone; }
    if (si >= 0) { var sg = s.songs['song' + si] || {}; if (v2Song(name)) { return !!sg.ok || !ch().songs[si].url; } return !!sg.ok || (!!sg.groove && !ch().songs[si].url); }
    if (name === 'play') { return s.playGroove; }
    return true;
  }

  /* ---------- Drawing ---------- */
  /* The five steps as arrows (Nov 26, 2026): finished steps yellow, the current one filling up as you go
     (by screen, or by round in ear training), the next ones dark with faded icons. */
  function stepsBarHtml() {
    var name = cur(), step = stepOf(name), same = s.list.filter(function (n) { return stepOf(n) === step; });
    var frac = name === 'ear' ? (s.round - (s.picked ? 0 : 0.5)) / ch().rounds : name === 'recap' ? 1 : (same.indexOf(name) + 0.5) / same.length;
    var h = '<div class="lsteps" role="img" aria-label="Step ' + (step + 1) + ' of 5: ' + STEP_LABEL[step][1] + '">';
    STEP_LABEL.forEach(function (x, k) {
      var fill = k < step ? 100 : k === step ? Math.round(frac * 100) : 0;
      var inner = '<div class="lsegfill" style="width: ' + fill + '%"></div><span aria-hidden="true">' + x[0] + '</span>';
      // Finished steps can be tapped to go back to their first screen (this replaces the back arrow).
      h += k < step
        ? '<button type="button" class="lseg done" data-act="l-step" data-k="' + k + '" aria-label="Back to ' + x[1] + '">' + inner + '</button>'
        : '<div class="lseg' + (k === step ? ' now' : '') + '">' + inner + '</div>';
    });
    return h + '</div>';
  }
  function topHtml() {
    return '<div class="ltop"><button type="button" class="lx" data-act="l-close" aria-label="Close lesson">' + ICON.close + '</button>' +
      stepsBarHtml() + '</div>';
  }
  function pillHtml(name, optional) {
    if (!voiceFor(name)) { return ''; }
    var v = s.voice, cta = !optional && v === 'idle' && voiceFirst(name);
    var cls = 'lpill' + (cta ? ' primary' : '');
    var inner = v === 'loading' ? ICON.bars + 'Getting ready…'
      : v === 'speaking' ? ICON.bars + 'Playing · tap to stop'
      : (s.heard[name] ? ICON.again + 'Listen again' : ICON.play + (optional ? 'Listen' : 'Tap to listen'));
    return '<button type="button" class="' + cls + '" data-act="l-speak" data-voice="' + v + '">' + inner + '</button>';
  }
  // A screen still waiting for its action shows a small "Skip" under the gray Continue (handy when testing,
  // and for anyone who'd rather not wait for the voice). Its slot keeps its height, so nothing jumps.
  function bottomHtml(label, on, act, noSkip, skipLink) {
    var skip = skipLink ? '<div class="lskipslot">' + skipLink + '</div>'
      : act || noSkip ? '' : '<div class="lskipslot">' + (on ? '' : '<button type="button" class="llink lskip" data-act="l-skipscreen">Skip</button>') + '</div>';
    return '<div class="lbottom" id="lbottom"><button type="button" class="lgo' + (on ? ' on' : '') + '" data-act="' + (act || 'l-next') + '"' + (on ? '' : ' aria-disabled="true"') + '>' + label + '</button>' + skip + '</div>';
  }
  /* The note on its couch, in the middle of the screen. The whole note is the button: before listening it bobs,
     its mouth moves as if about to speak and a "..." bubble shows; while speaking it talks and the bubble shows
     sound bars; once heard it smiles and the bubble offers a replay. No text label: a small hint shows until the first tap. */
  var COUCH =
    '<line x1="20" y1="190" x2="300" y2="190" stroke="#2B3A52" stroke-width="3" stroke-linecap="round"></line>' +
    '<circle cx="262" cy="52" r="17" fill="none" stroke="#4A5E7E" stroke-width="3"></circle><path d="M262 42 V52 L270 57" fill="none" stroke="#4A5E7E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>' +
    '<rect x="66" y="84" width="188" height="76" rx="18" fill="#2B3A52"></rect><rect x="50" y="138" width="220" height="40" rx="14" fill="#3A4C69"></rect><rect x="40" y="114" width="34" height="66" rx="14" fill="#44587A"></rect><rect x="246" y="114" width="34" height="66" rx="14" fill="#44587A"></rect><rect x="62" y="178" width="10" height="12" rx="2" fill="#2B3A52"></rect><rect x="248" y="178" width="10" height="12" rx="2" fill="#2B3A52"></rect>';
  var CADY =
    '<g class="nbody"><line x1="182" y1="112" x2="182" y2="40" stroke="#F5B841" stroke-width="5" stroke-linecap="round"></line><path d="M182 40 C184 58 206 62 200 86 C200 72 190 66 182 64 Z" fill="#F5B841" stroke="#F5B841" stroke-width="2" stroke-linejoin="round"></path><ellipse cx="160" cy="120" rx="27" ry="21" transform="rotate(-18 160 120)" fill="#F5B841"></ellipse><circle cx="151" cy="116" r="2.8" fill="#1A1300"></circle><circle cx="166" cy="112" r="2.8" fill="#1A1300"></circle>' +
    '<path class="nsmile" d="M152 126 Q161 133 171 123" fill="none" stroke="#1A1300" stroke-width="2.4" stroke-linecap="round"></path><ellipse class="nmouth" cx="161" cy="127" rx="5.5" ry="4.5" fill="#1A1300" transform="rotate(-18 161 127)"></ellipse>' +
    '<path d="M150 139 L141 150 L133 150" fill="none" stroke="#F5B841" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M168 139 L162 151 L154 151" fill="none" stroke="#F5B841" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path>' +
    '<path class="nbub" d="M96 28 H136 Q146 28 146 38 V52 Q146 62 136 62 H124 L138 78 L112 62 H96 Q86 62 86 52 V38 Q86 28 96 28 Z"></path>' +
    '<g class="ndots"><path d="M110.5 36.5 L125 45 L110.5 53.5 Z" stroke-width="3" stroke-linejoin="round"></path></g>' +
    '<g class="nbars"><rect x="100" y="41" width="4" height="8" rx="2"></rect><rect x="108" y="35" width="4" height="20" rx="2"></rect><rect x="116" y="38" width="4" height="14" rx="2"></rect><rect x="124" y="42" width="4" height="6" rx="2"></rect></g>' +
    '<path class="nagain" d="M109 45 A7 7 0 1 0 111.5 39.6 M109 36 V40.5 H113.5" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path></g>';
  var NOTE_SCENE = COUCH + CADY;
  // 1b: a melancholic Cady (worried brows, eyes down, a small frown once she's done) under a moon, no clock.
  var SAD_CADY = CADY
    .replace('<circle cx="151" cy="116" r="2.8" fill="#1A1300"></circle><circle cx="166" cy="112" r="2.8" fill="#1A1300"></circle>',
      '<circle cx="151" cy="117.5" r="2.6" fill="#1A1300"></circle><circle cx="166" cy="113.5" r="2.6" fill="#1A1300"></circle>' +
      '<path d="M145.5 112.5 L152.5 108" stroke="#1A1300" stroke-width="2" stroke-linecap="round"></path><path d="M161 104 L169 107.5" stroke="#1A1300" stroke-width="2" stroke-linecap="round"></path>')
    .replace('d="M152 126 Q161 133 171 123"', 'd="M154 131 Q161 126.5 169 128"');
  var SAD_SCENE = COUCH.replace(/<circle cx="262"[^]*?<\/path>/, '') +
    '<circle cx="262" cy="46" r="13" fill="#D9D4C4"></circle><circle cx="269" cy="41" r="11.5" fill="#0F1724"></circle>' +
    '<circle cx="246" cy="32" r="1.8" fill="#D9D4C4"></circle><circle cx="282" cy="66" r="1.5" fill="#D9D4C4"></circle><circle cx="240" cy="60" r="1.3" fill="#D9D4C4"></circle>' + SAD_CADY;
  var HINT_KEY = 'homekey.noteTapped';
  function noteTapped() { try { return localStorage.getItem(HINT_KEY) === '1'; } catch (e) { return true; } }
  // Which of the five steps a screen belongs to, as a small label above its headline (same icons as the intro).
  var STEP_LABEL = [['\uD83D\uDCA1', 'Idea'], ['\uD83C\uDFB5', 'Songs'], ['\uD83D\uDC42', 'Ear training'], ['\uD83C\uDFB9', 'Play'], ['\uD83D\uDCCC', 'Recap']];
  function stepLabel(name) {
    var x = STEP_LABEL[stepOf(name)];
    // The lesson number comes first (Dec 25, 2026), so you always know which lesson you're in: "🎵 1B · SONGS".
    return '<div class="eyebrow lstep"><span aria-hidden="true">' + x[0] + '</span>' + esc(s.id) + ' · ' + x[1] + '</div>';
  }
  function ideaHtml() {
    var c = ch(), shown = textShown('idea'), v = s.voice;
    var st = v === 'speaking' ? 'speaking' : v === 'loading' ? 'loading' : (s.heard.idea || s.read.idea) ? 'heard' : 'idle';
    var label = st === 'speaking' || st === 'loading' ? 'Stop Cady' : st === 'heard' ? 'Hear Cady again' : 'Tap Cady to listen';
    var h = stepLabel('idea') + '<h1 class="lh">' + esc(c.headlineV2 || c.headline) + '</h1>';
    h += '<div class="lstage"><button type="button" class="lnote" data-act="l-speak" data-state="' + st + '" aria-label="' + label + '">' +
      '<svg aria-hidden="true" viewBox="30 10 260 190">' + (c.mood === 'sad' ? SAD_SCENE : NOTE_SCENE) + '</svg></button>' +
      '<div class="lhint"></div></div>'; // no "Tap Cady" words since Dec 25, 2026: the play icon in her bubble says it (the slot keeps its height)
    h += '<div class="lsubs' + (shown ? fadeOnce('subs-idea') : '') + '" aria-live="polite">' + (shown ? (c.explainV2 || c.explain).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') : '') + '</div>';
    return h + bottomHtml('Continue', canContinue('idea'));
  }
  function demoHtml() {
    var d = ch().demoV2 || { title: 'Hear a home chord', sub: 'Tap play and notice how settled it sounds.', label: 'Play the home chord' };
    var h = stepLabel('demo') + '<h1 class="lh">' + esc(d.title) + '</h1><p class="lp">' + esc(d.sub) + '</p>';
    h += '<div class="lmid"><div class="lcenter"><button type="button" class="lround' + (s.demoPlayed ? '' : ' primary') + '" data-act="l-demo" aria-label="' + (s.demoPlayed ? 'Play it again' : esc(d.label)) + '">' + (s.demoPlayed ? ICON.again : ICON.play) + '</button>' +
      '<div class="lroundlbl' + (s.demoPlayed ? '' : ' on') + '">' + (s.demoPlayed ? 'Play it again' : esc(d.label)) + '</div></div>';
    var kb = keyboardHtml();
    if (d.move) {
      // A fixed slot for the tag above the keys (empty until the note has moved), so nothing jumps.
      var mv = s.demoMoved;
      // Right after the move, a straight arrow shoots from E up to E flat, twice, then fades away.
      var since = mv && s.movedAt ? Date.now() - s.movedAt : 1e9;
      var arrow = since >= 3000 ? '' : d.move.pointer === 'hand'
        // A pointing hand slides from E over to E flat, twice, then disappears.
        ? '<span class="lmovehand" aria-hidden="true" style="animation-delay: -' + since + 'ms"><svg viewBox="0 0 24 30" width="30" height="38"><g fill="#FF9A5C"><rect x="7.5" y="1" width="5.4" height="16" rx="2.7"></rect><rect x="5" y="12" width="15" height="15" rx="5.5"></rect><rect x="12" y="10.5" width="4.6" height="7" rx="2.3"></rect><rect x="15.6" y="11.5" width="4.4" height="7" rx="2.2"></rect><rect x="1.2" y="14.5" width="8" height="4.6" rx="2.3" transform="rotate(28 5 17)"></rect></g><g fill="none" stroke="#C9693A" stroke-width="0.9" stroke-linecap="round"><path d="M12.4 13.5 V16.5"></path><path d="M16.1 14 V17"></path></g></svg></span>'
        // The arrow (tried first, kept for now): rises from E toward E flat, twice, then fades.
        : since < 2800 ? '<svg class="lmovearrow" aria-hidden="true" style="animation-delay: -' + since + 'ms"><defs>' +
        '<marker id="lmah" viewBox="0 0 10 10" refX="3" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#FF9A5C" stroke="#0F1724" stroke-width="1.2"></path></marker></defs>' +
        '<line class="sh" x1="27.5%" y1="78%" x2="22.2%" y2="52%"></line>' +
        '<line class="ar" x1="27.5%" y1="78%" x2="22.2%" y2="52%" marker-end="url(#lmah)"></line></svg>' : '';
      kb = kb.replace('<div class="kb">', '<div class="lmove"><span' + (mv ? '' : ' hidden') + '>' + esc(d.move.tag) + '</span></div><div class="kb' + (mv ? ' lmoved' : '') + '">' + arrow);
      if (mv) { kb = kb.replace('class="wk" data-note="' + d.move.from + '"', 'class="wk was" data-note="' + d.move.from + '"').replace('class="wk lit" data-note="' + d.move.from + '"', 'class="wk was" data-note="' + d.move.from + '"'); }
    }
    h += kb + '</div>'; // play button and keys together, centered in the space above Continue
    return h + bottomHtml('Continue', canContinue('demo'));
  }
  // New first Songs screen: only the real song (the card appears once Cady is done, stopped, or read).
  function songV2CtlHtml(i) {
    var song = ch().songs[i], sg = s.songs['song' + i] || {};
    if (hasSpot(song)) {
      if (s.spotOpen === i) { return ''; }
      return '<button type="button" class="btn lgroove' + (sg.real ? ' ready' : ' primary') + '" data-act="l-spot" data-i="' + i + '">' + ICON.phones + (sg.real ? 'Play it again' : 'Play the song') + '</button>' +
        '<div class="lnext">Plays from Spotify, right here</div>';
    }
    return song.url ? '<a class="btn lgroove' + (sg.real ? ' ready' : ' primary') + '" data-act="l-link" data-i="' + i + '" href="' + song.url + '" target="_blank" rel="noopener">' + ICON.phones + 'Play the song on Spotify ↗</a>' : '';
  }
  // Big Cady (Dec 27, 2026, mockup): while she talks she fills the empty space; once she's done (or stopped) she
  // shrinks into the small icon, once, with a short animation, and the screen's content appears. Not in text mode.
  function cadyBig(done) { return !done && !TextMode.on(); }
  function cadyCls(name, big) {
    s.wasBig = s.wasBig || {};
    if (big) { s.wasBig[name] = true; return ' lbig'; }
    if (s.wasBig[name]) { delete s.wasBig[name]; return ' lshrink'; }
    return '';
  }
  function songV2Html(i) {
    var c = ch(), id = 'song' + i, song = c.songs[i], line = c.songsV2[i], v = s.voice, done = !!s.heard[id] || !!s.read[id];
    var st = v === 'speaking' ? 'speaking' : v === 'loading' ? 'loading' : done ? 'heard' : 'idle';
    var label = st === 'speaking' || st === 'loading' ? 'Stop Cady' : st === 'heard' ? 'Hear Cady again' : 'Tap Cady to listen';
    var h = stepLabel(id) + '<h1 class="lh">' + esc(line.headline) + '</h1>', big = cadyBig(done);
    h += '<div class="irow lsongrow' + cadyCls(id, big) + '"><button type="button" class="lnote ismall" data-act="l-speak" data-state="' + st + '" aria-label="' + label + '">' +
      '<svg aria-hidden="true" viewBox="80 20 140 140">' + CADY + '</svg></button>' +
      '<p class="lp lsubline' + (TextMode.on() ? '' : ' short') + '" aria-live="polite">' + (TextMode.on() ? esc(line.intro) : '') + '</p></div>';
    if (big) { return h + bottomHtml('Continue', canContinue(id)); }
    h += '<div class="grow"></div>';
    if (done) {
      h += '<div class="lcard' + fadeOnce('card-' + id) + '"><div class="lsong"><div class="lsongic">' + ICON.note + '</div><div><div class="lsongt">' + esc(song.title) + '</div><div class="lsongs">' + esc(song.artist) + ' · ' + esc(song.kind) + '</div></div></div>' +
        '<div class="lctl" id="song-ctl">' + songV2CtlHtml(i) + '</div><div class="spot lspot" id="spot-' + i + '"></div></div>'; // Cady says any note about the song
    }
    h += '<div class="grow"></div>';
    return h + bottomHtml('Continue', canContinue(id));
  }
  function songCtlHtml(i) {
    var c = ch(), song = c.songs[i], id = 'song' + i, sg = s.songs[id] || {}, wait = voiceFirst(id);
    var h = s.groove === id
      ? '<button type="button" class="btn ready lgroove" data-act="l-groove" data-i="' + i + '">' + ICON.stop + 'Stop</button>'
      : sg.groove
        ? '<button type="button" class="btn ready lgroove" data-act="l-groove" data-i="' + i + '">' + ICON.again + 'Groove again</button>'
        : '<button type="button" class="btn lgroove' + (wait ? ' ready' : ' primary') + '" data-act="l-groove" data-i="' + i + '">' + ICON.play + 'Play the groove</button>';
    if (!sg.groove) { h += '<div class="lnext">Next: the real recording</div>'; }
    else if (hasSpot(song)) {
      if (s.spotOpen !== i) {
        h += '<button type="button" class="btn lgroove' + (sg.real ? ' ready' : ' primary') + '" data-act="l-spot" data-i="' + i + '">' + ICON.phones + (sg.real ? 'Hear the real song again' : 'Hear the real song') + '</button>' +
          '<div class="lnext">Plays from Spotify, right here</div>';
      }
    } else if (song.url) {
      h += '<a class="btn lgroove' + (sg.real ? ' ready' : ' primary') + '" data-act="l-link" data-i="' + i + '" href="' + song.url + '" target="_blank" rel="noopener">' + ICON.phones + 'Hear the real song on Spotify ↗</a>';
    }
    return h;
  }
  function songHtml(i) {
    var c = ch(), song = c.songs[i], id = 'song' + i;
    var h = stepLabel(id) + '<h1 class="lh">' + (i === 0 ? 'Hear it in a song' : 'One more song') + '</h1>';
    if (i === 0) {
      h += '<div class="lsub">' + (textShown(id) ? '<p>' + esc(c.listenIntro) + '</p>' : '') + '</div>';
      h += '<div class="lguide">' + pillHtml(id) + '</div>';
    } else {
      h += '<p class="lp">Same feeling, another song. Play the groove, then the real recording.</p>';
    }
    h += '<div class="lcard"><div class="lsong"><div class="lsongic">' + ICON.note + '</div><div><div class="lsongt">' + esc(song.title) + '</div><div class="lsongs">' + esc(song.artist) + ' · ' + esc(song.kind) + '</div></div></div>' +
      (song.note ? '<div class="lsongs">' + esc(song.note) + '</div>' : '') +
      '<div class="lctl" id="song-ctl">' + songCtlHtml(i) + '</div>' +
      '<div class="spot lspot" id="spot-' + i + '"></div></div>';
    h += '<div class="grow"></div>' + keyboardHtml();
    return h + bottomHtml('Continue', canContinue(id));
  }
  function dotsHtml(total, results, current) {
    var h = '<div class="ldots" role="img" aria-label="Round ' + Math.min(current, total) + ' of ' + total + '">';
    for (var k = 0; k < total; k++) {
      h += '<span class="' + (k < results.length ? (results[k] ? 'ok' : 'miss') : (k === current - 1 ? 'now' : '')) + '"></span>';
    }
    return h + '</div>';
  }
  function earHtml() {
    var c = ch(), picked = s.picked, waitVoice = voiceFor('ear') && voiceFirst('ear');
    var h = '<div class="spread lsteprow">' + stepLabel('ear') + dotsHtml(c.rounds, s.results, s.round) + '</div>';
    h += '<h1 class="lh">' + esc(c.earV2 ? c.earV2.prompt : c.choose.prompt) + '</h1>';
    if (c.earV2) {
      // Round 1: small Cady explains the game; the play button and answers appear once she's done (or read).
      var v = s.voice, done = !!s.heard.ear || !!s.read.ear, talk = s.round === 1 && !done && !!c.earV2.voice;
      // Not recorded yet: in round 1 a quiet Cady shows her line as text, and the game is right below.
      if (!c.earV2.voice && s.round === 1) { // stays after the answer too, so nothing jumps (Dec 27, 2026)
        h += '<div class="irow lsongrow lcompact"><div class="lnote ismall nobub" aria-hidden="true"><svg viewBox="80 20 140 140">' + CADY + '</svg></div>' +
          '<p class="lp lsubline">' + esc(c.earV2.note || c.earV2.intro) + '</p></div>';
      }
      // Once she's done, the game takes her place: every round then has the same layout, and nothing jumps while playing.
      if (talk) {
        var st = v === 'speaking' ? 'speaking' : v === 'loading' ? 'loading' : done ? 'heard' : 'idle';
    h += '<div class="irow lsongrow' + cadyCls('ear', cadyBig(done)) + '"><button type="button" class="lnote ismall" data-act="l-speak" data-state="' + st + '" aria-label="' + (st === 'speaking' || st === 'loading' ? 'Stop Cady' : 'Hear Cady again') + '">' +
          '<svg aria-hidden="true" viewBox="80 20 140 140">' + CADY + '</svg></button>' +
          '<p class="lp lsubline' + (TextMode.on() ? '' : ' short') + '" aria-live="polite">' + (TextMode.on() ? esc(c.earV2.intro) : '') + '</p></div>';
            if (!done) { return h + (cadyBig(done) ? '' : '<div class="grow"></div>') + bottomHtml('Continue', false, null, true, '<button type="button" class="llink lskip" data-act="l-skip" aria-label="Skip the ear training">Skip</button>'); }
      }
      waitVoice = false;
    } else if (voiceFor('ear')) {
      h += '<div class="lsub">' + (textShown('ear') ? '<p>' + esc(c.choose.intro) + '</p>' : '') + '</div><div class="lguide">' + pillHtml('ear') + '</div>';
    }
    if (c.earV2) { h += '<div class="grow"></div>'; } // the game sits in the middle of the free space
    // One fixed-height slot for the play button, the listening circle, the replay button and the keyboard,
    // so the answer cards below never move when it changes.
    var playLbl = (c.earV2 && c.earV2.play) || 'Play the chords';
    h += '<div class="learslot">';
    if (picked) {
      h += keyboardHtml();
    } else {
      h += '<div class="lcenter">' + (s.listening
        ? '<div class="lround listen" role="status" aria-label="Listening">' + ICON.bars + '</div><div class="lroundlbl">Listening…</div>'
        : !s.asked
          ? '<button type="button" class="lround' + (waitVoice ? '' : ' primary') + '" data-act="l-ask" aria-label="' + esc(playLbl) + '">' + ICON.play + '</button><div class="lroundlbl' + (waitVoice ? '' : ' on') + '">' + esc(playLbl) + '</div>'
          : '<button type="button" class="lround" data-act="l-ask" aria-label="' + esc(c.choose.replay) + '">' + ICON.again + '</button><div class="lroundlbl">' + esc(c.choose.replay) + '</div>') + '</div>';
    }
    h += '</div>';
    // The answers stay faded until the chord has been heard once (Dec 27, 2026); tapping one early wiggles Play.
    h += '<div class="choices' + (c.choose.options.length > 2 ? ' three' : '') + (s.asked && !s.listening && !picked ? ' go' : '') + (!picked && !s.listened ? ' wait' : '') + '">';
    c.choose.options.forEach(function (o) {
      var cls = !picked ? '' : (s.q.q === o.q ? ' right' : (picked === o.q ? ' wrong' : ' dim'));
      h += '<button type="button" class="choice' + cls + '" data-act="l-pick" data-q="' + o.q + '">' + (o.icon ? '<span class="emo' + (o.iconWhite ? ' white' : '') + '" aria-hidden="true">' + o.icon + '</span>' : '') + '<b>' + esc(o.label) + '</b><span>' + esc(o.sub) + '</span></button>';
    });
    h += '</div>';
    if (c.earV2) { h += '<div class="grow"></div>'; }
    if (!picked) {
      var skipEar = '<button type="button" class="llink' + (c.earV2 ? ' lskip' : '') + '" data-act="l-skip" aria-label="Skip the ear training">Skip</button>';
      if (c.earV2) { return h + '<div class="learbottom">' + bottomHtml('Continue', false, null, true, skipEar) + '</div>'; }
      return h + skipEar + bottomHtml('Continue', false, null, true); // has its own "Skip"
    }
    var good = picked === s.q.q, last = s.round >= c.rounds;
    var words = c.choose.verdict(s.q, good).replace(/^(Correct|Not quite): /, '');
    words = words.charAt(0).toUpperCase() + words.slice(1);
    if (c.earV2) { h += '<div class="learbottom">'; } // same height before and after answering, so nothing above moves
    return h + '<div class="lfeed ' + (good ? 'good' : 'bad') + '" id="lbottom" role="status"><div class="lfrow"><div class="lfic">' + (good ? ICON.check : ICON.cross) + '</div><div><div class="lft">' + (good ? 'Correct!' : 'Not quite') + '</div><div class="lfs">' + esc(words) + '</div></div></div>' +
      '<button type="button" class="lgo' + (s.revealed ? ' on' : '') + '" data-act="l-round"' + (s.revealed ? '' : ' aria-disabled="true"') + '>' + (last ? 'Continue' : 'Next round' + ICON.arrow) + '</button></div>' + (c.earV2 ? '</div>' : '');
  }
  /* ---------- Play: the bouncing ball (Dec 25, 2026; mockup "Bouncing ball mockup") ----------
     One stepping stone per beat, in bars of four, and a house marked C at the end. While the groove plays, the ball
     hops onto a stone on every beat (timed by the audio clock); the last bar turns yellow with a 3, 2, 1 countdown,
     and on the last beat it lands on the house as the C key lights up. s.ball: 'idle', 'running' or 'landed'. */
  var BALL = { R: 11, GROUND: 124, X0: 16, GAP: 20.5, BAR_GAP: 14, BAR: 4 };
  var ballRaf = 0;
  function ballXs(n) {
    var out = [];
    for (var i = 0; i < n; i++) { out.push(BALL.X0 + i * BALL.GAP + Math.floor(i / BALL.BAR) * BALL.BAR_GAP + (i === n - 1 ? 10 : 0)); }
    // Stretch the road so the house always sits at the right edge (it lands on a bar's first beat since Dec 29, 2026).
    var k = (567 - BALL.X0) / (out[n - 1] - BALL.X0);
    return out.map(function (x) { return BALL.X0 + (x - BALL.X0) * k; });
  }
  // Where the groove is: beat index i and how far into it (f), from the audio clock.
  function ballAt(n) {
    if (s.ball === 'landed') { return { i: n - 1, f: 0, e: n - 1 + (Sound.now() - (s.landedAt || 0)) / ch().play2.beatDur }; }
    if (s.ball !== 'running') { return { i: 0, f: 0, e: -1 }; }
    var e = (Sound.now() - Sound.startedAt()) / ch().play2.beatDur;
    if (e < 0) { return { i: 0, f: 0, e: e }; }
    var i = Math.min(Math.floor(e), n - 1);
    return { i: i, f: i >= n - 1 ? 0 : e - i, e: e };
  }
  function ballGeom(n, i, f) {
    var xs = ballXs(n), a = xs[i], b = xs[Math.min(i + 1, n - 1)], R = BALL.R;
    var onStone = BALL.GROUND - R, onHouse = BALL.GROUND - 42 - R + 2; // the final landing is on the roof's peak
    var base = i >= n - 1 ? onHouse : i === n - 2 ? onStone + (onHouse - onStone) * f : onStone;
    var h = i >= n - 1 ? 0 : 4 * f * (1 - f) * 40, x = a + (b - a) * f, cy = base - h;
    var sq = i < n - 1 && (f < 0.07 || f > 0.93) ? 0.8 : 1; // a little squash on each touchdown
    return { x: x, cy: cy, h: h, sq: sq, xs: xs };
  }
  // Where the ball lands: C in 1a, the C minor chord in 1b (play2.land).
  function landOf() {
    if (ch().play2.mood) { var mid = moodMid(moodSt().moods[moodSt().r]); return { notes: moodWhole() ? [60, mid, 67] : [60, 67], caption: '', house: 'C' }; }
    return ch().play2.land || { notes: [60], caption: 'Land on C: home!', house: 'C', now: 'Now: C!', idle: 'Follow the ball: one hop per beat' };
  }
  function landLight() { var l = landOf(); light(l.notes, l.caption); }
  function ballText(n, at) {
    if (ch().play2.mood) { return moodText(n, at); }
    var lastBar = n - 1 - BALL.BAR; // the bar before the house (home lands on the next bar's first beat)
    if (s.ball === 'landed') { return { t: at.e > n + 1 ? 'Home!' : landOf().now, go: true }; }
    if (s.ball !== 'running') { return { t: landOf().idle, go: false }; }
    if (at.i >= lastBar) { return { t: 'Get ready: ' + (n - 1 - at.i), go: true }; } // 4, 3, 2, 1
    if (at.i >= lastBar - 1) { return { t: 'Last bar coming up', go: true }; }
    return { t: 'Bar ' + (Math.floor(at.i / BALL.BAR) + 1) + ' of ' + Math.ceil(n / BALL.BAR), go: false };
  }
  function roadHtml() {
    var n = ch().play2.beats.length, at = ballAt(n), g = ballGeom(n, at.i, at.f), xs = g.xs, G = BALL.GROUND, hx = xs[n - 1];
    var lit = s.ball === 'landed' || (s.ball === 'running' && at.i >= n - BALL.BAR - 2), h = '';
    for (var i = 0; i < n - 1; i++) {
      var big = ch().play2.bigStones && i % BALL.BAR === 0; // 1b: a bigger stone where you play the chord
      h += '<rect class="lstone' + (i >= n - 1 - BALL.BAR && lit ? ' on' : '') + (i % BALL.BAR === 0 ? ' first' : '') + (big ? ' big' : '') + '" data-i="' + i + '" x="' + (xs[i] - (big ? 10 : 8)) + '" y="' + (G - (big ? 2 : 0)) + '" width="' + (big ? 20 : 16) + '" height="' + (big ? 13 : 9) + '" rx="' + (big ? 6 : 4.5) + '"></rect>';
    }
    h += '<rect x="' + (hx - 17) + '" y="' + (G - 22) + '" width="34" height="31" rx="3" fill="#F4F1EA"></rect>' +
      '<path d="M' + (hx - 24) + ' ' + (G - 20) + ' L' + hx + ' ' + (G - 42) + ' L' + (hx + 24) + ' ' + (G - 20) + ' Z" fill="#6AD1C7"></path>' +
      '<text x="' + hx + '" y="' + (G + 3) + '" text-anchor="middle" class="lhouse">' + esc(landOf().house) + '</text>' +
      '<ellipse id="lball-shadow" cx="' + g.x + '" cy="' + (G + 4) + '" rx="9" ry="2.5" fill="#000" opacity="' + (at.i >= n - 1 ? 0 : 0.35) + '"></ellipse>' +
      '<circle id="lball" cx="' + g.x + '" cy="' + g.cy + '" r="' + BALL.R + '" fill="#F5B841"></circle>';
    if (ch().play2.mood) { h += moodSignsHtml(xs); }
    var txt = ballText(n, at);
    return '<div class="lroad"><svg viewBox="0 58 600 ' + (ch().play2.mood ? 108 : 80) + '" role="img" aria-label="A road of stepping stones, one per beat, ending at a house marked ' + esc(landOf().house) + '">' + h + '</svg></div>' +
      '<p class="lroadst' + (txt.go ? ' go' : '') + '" id="lball-status" aria-live="polite">' + esc(txt.t) + '</p>';
  }
  // Moves the ball every frame while the groove plays; stops itself when the screen changes or the groove is stopped.
  function ballFrame() {
    ballRaf = 0;
    if (!s || cur() !== 'play' || state.view !== 'lesson') { return; }
    var n = ch().play2.beats.length, at = ballAt(n);
    if (s.ball === 'running' && s.groove !== 'play' && at.e < n - 1) { s.ball = 'idle'; refresh(); return; } // stopped early
    if (s.ball === 'running' && at.e >= n - 1) { s.ball = 'landed'; s.landedAt = Sound.now(); landLight(); refresh(); } // only the home note(s) stay lit
    var ball = document.getElementById('lball');
    if (ball) {
      var g = ballGeom(n, at.i, at.f), bottom = g.cy + BALL.R;
      ball.setAttribute('cx', g.x); ball.setAttribute('cy', g.cy);
      ball.setAttribute('transform', 'translate(' + g.x + ' ' + bottom + ') scale(' + (2 - g.sq) + ' ' + g.sq + ') translate(' + (-g.x) + ' ' + (-bottom) + ')');
      var sh = document.getElementById('lball-shadow');
      if (sh) { sh.setAttribute('cx', g.x); sh.setAttribute('rx', Math.max(3, 9 - g.h / 7)); sh.setAttribute('opacity', at.i >= n - 1 ? 0 : 0.35); }
      var lastBar = n - 1 - BALL.BAR, lit = s.ball === 'landed' || at.i >= lastBar - 1;
      document.querySelectorAll('.lstone').forEach(function (r) { r.classList.toggle('on', lit && Number(r.getAttribute('data-i')) >= lastBar); });
      var st = document.getElementById('lball-status'), txt = ballText(n, ballAt(n));
      if (st && st.textContent !== txt.t) { st.textContent = txt.t; st.classList.toggle('go', txt.go); }
    }
    // Keep going through the landing, until the last chord has rung out.
    if (s.ball === 'running' || (s.ball === 'landed' && Sound.now() - (s.landedAt || 0) < 3.2)) { ballRaf = requestAnimationFrame(ballFrame); }
  }
  function startBall() { s.ball = 'running'; s.landedAt = 0; if (!ballRaf) { ballRaf = requestAnimationFrame(ballFrame); } }

  // 1b Play rounds (play2.mood): rounds 0-5, then 6 = the bonus. moods: one per round, H or S.
  function moodSt() {
    if (!s.mood) {
      var ear = ['H', 'H', 'S', 'S'];
      for (var i = ear.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = ear[i]; ear[i] = ear[j]; ear[j] = t; }
      s.mood = { r: 0, done: [], moods: ['H', 'S'].concat(ear, [Math.random() < 0.5 ? 'H' : 'S']), taps: {}, score: null };
    }
    return s.mood;
  }
  function moodHint() { return moodSt().r < 2; }
  function moodWhole() { return moodSt().r === ch().play2.mood.rounds; }
  function moodCur() { return moodSt().moods[moodSt().r]; }
  function moodRound(r) {
    var m = moodSt();
    if (s.groove === 'play') { stopAll(); }
    m.r = r; m.taps = {}; m.score = null; s.ball = 'idle';
    state.lit = moodWhole() ? [] : [60, 67]; state.caption = '';
  }
  function moodStart() {
    var m = moodSt(); m.taps = {}; m.score = null;
    startGroove('play', moodBeats(ch().play2, moodCur(), moodWhole(), m.r), ch().play2.beatDur, 'groove'); startBall(); refresh();
  }
  function moodMid(m) { return m === 'H' ? 64 : 63; }
  // A screen key tapped while the groove plays: counts for the bar the ball is in (a little early is fine); bar 1 is for listening.
  function onKey(n, key) {
    if (!s || cur() !== 'play' || !ch().play2.mood || s.groove !== 'play' || (s.ball !== 'running' && s.ball !== 'landed')) { return; }
    if (n !== 63 && n !== 64) { return; }
    var m = moodSt(), e = (Sound.now() - Sound.startedAt()) / ch().play2.beatDur, bar = Math.floor((e + 0.5) / BALL.BAR);
    if (bar < 1 || bar > 3) { return; }
    var ok = n === moodMid(moodCur());
    m.taps[bar] = ok;
    key.classList.remove('hit', 'miss'); void key.offsetWidth; key.classList.add(ok ? 'hit' : 'miss');
    setTimeout(function () { key.classList.remove('hit', 'miss'); }, 450);
  }
  function moodSign(mood) { return mood === 'H' ? '\u2600\uFE0F' : '\uD83C\uDF19'; }
  function moodSignsHtml(xs) {
    var m = moodSt(), show = moodHint() || m.done[m.r] && s.groove !== 'play', h = '';
    for (var bar = 0; bar < 4; bar++) {
      h += '<text class="lsign" x="' + (xs[bar * BALL.BAR]) + '" y="' + (BALL.GROUND + 32) + '" text-anchor="middle">' + (bar === 0 ? '\uD83D\uDC42' : show ? moodSign(moodCur()) : '?') + '</text>';
    }
    return h;
  }
  function moodWhat(mood) { return mood === 'H' ? 'happy: play E' : 'sad: play E\u266D'; }
  function moodText(n, at) {
    var m = moodSt(), mood = moodCur();
    if (s.ball === 'landed') { return { t: 'Home!', go: true }; }
    if (s.ball !== 'running') {
      if (m.done[m.r] && !moodHint()) { return { t: 'It was ' + moodWhat(mood).replace(': play', ':'), go: true }; }
      return { t: moodHint() ? 'This tune is ' + moodWhat(mood) : 'Listen first, then play: happy or sad?', go: false };
    }
    var bar = Math.min(Math.floor(at.i / BALL.BAR), 3);
    if (bar === 0) { return { t: '\uD83D\uDC42 Listen\u2026', go: false }; }
    return { t: 'Bar ' + (bar + 1) + ' of 4 \u00B7 ' + (moodHint() ? moodWhat(mood) : 'happy or sad?'), go: true };
  }
  function moodHtml(p) {
    var m = moodSt(), N = p.mood.rounds, playing = s.groove === 'play', whole = moodWhole();
    if (!playing && s.ball !== 'running' && s.ball !== 'landed' && !state.lit.length && !whole) { state.lit = [60, 67]; }
    var kb = keyboardHtml().replace('<div class="kb">', '<div class="kb lmood' + (whole ? ' lwhole' : '') + '">');
    [60, 64, 67].forEach(function (nt) { kb = kb.replace(new RegExp('class="wk( lit)?" data-note="' + nt + '"'), function (x, l) { return 'class="wk lshow' + (l || '') + '" data-note="' + nt + '"'; }); });
    kb = kb.replace(/(data-note="64"[^>]*><span>)E(<\/span>)/, '$1\u2600\uFE0F<br>E$2');
    kb = kb.replace(/(class="bk[^"]*" data-note="63"[^>]*>)(<\/button>)/, '$1<span class="bkl">\uD83C\uDF19</span>$2');
    if (s.ball === 'landed') { var lm = moodMid(moodCur()); kb = kb.replace('data-note="' + lm + '"', 'data-note="' + lm + '" data-land="1"'); }
    var tags = whole ? '' : '<div class="ltags" aria-hidden="true"><span style="left:5%">Cady</span><span style="left:45%">Cady</span></div>';
    var h = '<div class="lplay">' + roadHtml() + tags + kb + '</div>';
    var done = m.done[m.r] && !playing, last = m.r === N - 1;
    h += '<p class="lmscore">' + (done && m.score !== null ? 'You matched ' + m.score + ' of 3 bars!' : '') + '</p>'; // fixed slot, so nothing jumps
    if (playing) { h += '<button type="button" class="btn ready lgroove" data-act="l-groove" data-i="play">' + ICON.stop + 'Stop</button>'; }
    else if (!done) { h += '<button type="button" class="btn ' + (s.playGroove ? 'ready' : 'primary') + ' lgroove" data-act="l-groove" data-i="play">' + ICON.play + (whole ? 'Start the bonus' : 'Start round ' + (m.r + 1)) + '</button>'; }
    else if (m.r < N - 1) { h += '<button type="button" class="btn ' + (s.playGroove ? 'ready' : 'primary') + ' lgroove" data-act="l-mround" data-r="' + (m.r + 1) + '" data-go="1">' + ICON.play + 'Next round</button>'; }
    else { h += '<button type="button" class="btn ready lgroove" data-act="l-groove" data-i="play">' + ICON.again + 'Play this round again</button>'; }
    // A quiet way to repeat a round, or to try the bonus once the six rounds are done.
    if (done && m.r < N - 1) { h += '<button type="button" class="lmlink" data-act="l-groove" data-i="play">Play this round again</button>'; }
    else if (done && last) { h += '<button type="button" class="lmlink" data-act="l-mround" data-r="' + N + '">Bonus: try the whole chord</button>'; }
    return h;
  }
  function moodProgress(p) {
    var m = moodSt(), N = p.mood.rounds;
    var h = '<div class="lmprog"><span>' + (moodWhole() ? 'Bonus round' : 'Round ' + (m.r + 1) + ' of ' + N + (moodHint() ? ' \u00B7 with a hint' : ' \u00B7 by ear')) + '</span><span class="ldots" aria-hidden="true">';
    for (var k = 0; k < N; k++) { h += '<span class="' + (m.done[k] ? 'ok' : k === m.r ? 'now' : '') + '"></span>'; }
    return h + '</span></div>';
  }
  function hasPiano() { try { return localStorage.getItem('homekey.hasPiano') === 'yes'; } catch (e) { return false; } }
  function play2Html() {
    var p = ch().play2, v = s.voice, done = !!s.heard.play || !!s.read.play;
    var st = v === 'speaking' ? 'speaking' : v === 'loading' ? 'loading' : done ? 'heard' : 'idle';
    var h = stepLabel('play') + '<h1 class="lh">' + esc(p.title) + '</h1>';
    if (p.mood && done) { h += moodProgress(p); }
    // While she talks, her full line; once she's done, a short reminder (the tips) takes its place.
    var compact = p.ball && st === 'heard'; // with the ball, Cady shrinks once she's said her piece
    var big = cadyBig(done);
    h += '<div class="irow lsongrow' + (compact ? ' lcompact' : '') + cadyCls('play', big) + '"><button type="button" class="lnote ismall" data-act="l-speak" data-state="' + st + '" aria-label="' + (st === 'speaking' || st === 'loading' ? 'Stop Cady' : 'Hear Cady again') + '">' +
      '<svg aria-hidden="true" viewBox="80 20 140 140">' + CADY + '</svg></button>' +
      '<p class="lp lsubline' + (done || !TextMode.on() ? ' short' : '') + '" aria-live="polite">' + (p.mood && done && moodWhole() ? p.reminderWhole : compact ? p.reminderShort : done ? p.reminder : '') + '</p></div>';
    if (!done) {
      return h + (big ? '' : '<div class="grow"></div>') + bottomHtml('I played it', false);
    }
    if (p.mood) { return h + '<div class="grow"></div>' + moodHtml(p) + bottomHtml('I played it', canContinue('play')); }
    var kb = keyboardHtml();
    if (p.ball && s.ball === 'landed') { landOf().notes.forEach(function (nt) { kb = kb.replace('data-note="' + nt + '"', 'data-note="' + nt + '" data-land="1"'); }); } // the ball landed: play it!
    if (p.was) { kb = kb.replace(/class="wk( lit)?" data-note="64"/, 'class="wk was" data-note="64"').replace('<div class="kb">', '<div class="kb lmoved">'); } // 1b: E stepped down to E flat
    if (p.endHere !== false) { kb = kb.replace(/<div class="kb[^"]*">/, function (m) { return '<div class="lend" aria-hidden="true"><span>End here</span></div>' + m; }); }
    // With the ball, the road and the keys sit together in one block (tighter spacing), so the screen fits a phone.
    h += '<div class="grow"></div>' + (p.ball ? '<div class="lplay">' + roadHtml() + kb + '</div>' : kb);
    if (!p.ball || hasPiano()) { h += '<p class="lsmall">' + (hasPiano() ? 'Play on your piano, or on these keys.' : 'Play on these keys.') + '</p>'; } // with the ball, the reminder already says it
    h += s.groove === 'play'
      ? '<button type="button" class="btn ready lgroove" data-act="l-groove" data-i="play">' + ICON.stop + 'Stop</button>'
      : '<button type="button" class="btn lgroove' + (s.playGroove ? ' ready' : ' primary') + '" data-act="l-groove" data-i="play">' + (s.playGroove ? ICON.again + 'Play the groove again' : ICON.play + 'Start the groove') + '</button>';
    return h + bottomHtml('I played it', canContinue('play'));
  }
  function playHtml() {
    var p = ch().play2;
    if (p.voice) { return play2Html(); }
    var h = stepLabel('play') + '<h1 class="lh">' + esc(p.title) + '</h1><p class="lp">' + esc(p.text) + '</p>';
    if (p.tips.length) { h += '<div class="ltips"><div class="eyebrow">Tips for a pro sound</div>' + p.tips.map(function (t) { return '<div class="ltip"><span></span><div>' + t + '</div></div>'; }).join('') + '</div>'; }
    h += '<div class="grow"></div>' + (p.endHere === false ? keyboardHtml() : keyboardHtml().replace('<div class="kb">', '<div class="lend" aria-hidden="true"><span>End here</span></div><div class="kb">'));
    h += '<p class="lsmall">No piano nearby? Play on these keys.</p>';
    h += s.groove === 'play'
      ? '<button type="button" class="btn ready lgroove" data-act="l-groove" data-i="play">' + ICON.stop + 'Stop</button>'
      : '<button type="button" class="btn lgroove' + (s.playGroove ? ' ready' : ' primary') + '" data-act="l-groove" data-i="play">' + (s.playGroove ? ICON.again + 'Play the groove again' : ICON.play + 'Start the groove') + '</button>';
    return h + bottomHtml('I played it', canContinue('play'));
  }
  function nextChapter() {
    var list = CONTENT.section1.chapters;
    for (var k = 0; k < list.length - 1; k++) { if (list[k].id === s.id && CONTENT.chapters[list[k + 1].id]) { return list[k + 1]; } }
    return null;
  }
  // While Cady reads the recap, the point she's on lights up, following the clip's own clock.
  var cueTicker = null;
  function followRecapCues() {
    clearInterval(cueTicker);
    var r = ch().recap2, lit = -1;
    cueTicker = setInterval(function () {
      if (!s || cur() !== 'recap') { clearInterval(cueTicker); return; }
      var t = s.voice === 'speaking' ? Voice.clipTime() : -1, k = -1;
      if (t >= 0 && r.cues) { if (t < r.cuesEnd) { r.cues.forEach(function (c0, j) { if (t >= c0) { k = j; } }); } }
      else if (s.voice === 'speaking' && r.cueAt) {
        // No measured cues yet (the phone's voice, or a new recording): follow where each point starts in her words.
        var pos = t >= 0 ? t * 14 : Voice.speechPos();
        r.cueAt.forEach(function (w, j) { var at = r.intro.indexOf(w); if (at >= 0 && pos >= at) { k = j; } });
      }
      if (k !== lit) { lit = k; document.querySelectorAll('.lrpoint').forEach(function (el, j) { el.classList.toggle('on', j === k); }); }
    }, 100);
  }
  function recap2Html() {
    var c = ch(), r = c.recap2, n = nextChapter(), got = s.results.filter(Boolean).length, v = s.voice, done = !!s.heard.recap || !!s.read.recap;
    var st = v === 'speaking' ? 'speaking' : v === 'loading' ? 'loading' : done ? 'heard' : 'idle';
    var h = stepLabel('recap') + '<h1 class="lh">Lesson ' + esc(s.id) + ' done!</h1>';
    if (s.results.length) { h += '<div class="spread lscore"><div class="lgot">You got ' + got + ' of ' + s.results.length + ' by ear.</div>' + dotsHtml(s.results.length, s.results, 0) + '</div>'; }
    h += '<div class="grow"></div>'; // Cady and the points sit lower, sharing the free space (Dec 27, 2026)
    h += '<div class="irow lsongrow lrecaprow"><button type="button" class="lnote ismall" data-act="l-speak" data-state="' + st + '" aria-label="' + (st === 'speaking' || st === 'loading' ? 'Stop Cady' : 'Hear Cady again') + '">' +
      '<svg aria-hidden="true" viewBox="80 20 140 140">' + CADY + '<path d="M140 108 L122 92" stroke="#F5B841" stroke-width="5" stroke-linecap="round"></path></svg></button>' +
      '<p class="lp">' + esc(r.line) + '</p></div>';
    h += '<div class="grow"></div>'; // and some space between Cady and the points (Dec 27, 2026)
    h += '<div class="lcard lrecap"><div class="eyebrow">To remember</div>' + c.recap.map(function (p) { return '<div class="lrpoint"><span></span><div>' + esc(p) + '</div></div>'; }).join('') + '</div>';
    h += '<div class="grow"></div>'; // no "Do this lesson again" (Dec 27, 2026): the Path offers it
    return h + (n ? bottomHtml('Next: ' + esc(n.id) + ', ' + esc(n.title), done, 'l-nextch') : bottomHtml('Back to your path', done, 'l-close'));
  }
  function recapHtml() {
    if (ch().recap2) { return recap2Html(); }
    var c = ch(), n = nextChapter(), got = s.results.filter(Boolean).length;
    var h = stepLabel('recap') + '<div class="lwin">' + ICON.cheer + '<div><h1 class="lh">Lesson ' + esc(s.id) + ' done!</h1>' +
      (s.results.length ? '<div class="lgot">You got ' + got + ' of ' + s.results.length + ' by ear.</div>' : '') + '</div></div>';
    if (s.results.length) { h += dotsHtml(s.results.length, s.results, 0); }
    h += '<div class="lcard"><div class="spread"><div class="eyebrow">To remember</div>' + pillHtml('recap', true) + '</div>' +
      c.recap.map(function (r) { return '<div class="ltip"><span></span><div>' + esc(r) + '</div></div>'; }).join('') + '</div>';
    h += '<div class="grow"></div>';
    return h + (n ? bottomHtml('Next: ' + esc(n.id) + ', ' + esc(n.title), true, 'l-nextch') : bottomHtml('Back to your path', true, 'l-close'));
  }
  function html() {
    var name = cur(), si = songIndex(name);
    var body = name === 'idea' ? ideaHtml() : name === 'demo' ? demoHtml() : v2Song(name) ? songV2Html(si) : si >= 0 ? songHtml(si) : name === 'ear' ? earHtml() : name === 'play' ? playHtml() : recapHtml();
    return '<div class="lesson">' + topHtml() + body + '</div>';
  }
  // Redraws the screen, except where a Spotify player is open: then only its buttons and Continue change.
  function refresh() {
    if (!s || state.view !== 'lesson') { return; }
    var si = songIndex(cur());
    if (si >= 0 && s.spotOpen === si) {
      var ctl = document.getElementById('song-ctl'); if (ctl) { ctl.innerHTML = v2Song(cur()) ? songV2CtlHtml(si) : songCtlHtml(si); }
      var b = document.getElementById('lbottom'); if (b) { b.outerHTML = bottomHtml('Continue', canContinue(cur())); }
      return;
    }
    var y = window.scrollY;
    render();
    window.scrollTo(0, y);
  }

  /* ---------- Taps ---------- */
  function click(act, el) {
    var c = ch(), name = cur();
    if (act === 'l-close') { stopAll(); s = null; go('path'); render(); }
    else if (act === 'l-speak') { try { localStorage.setItem(HINT_KEY, '1'); } catch (e) {} speak(); }
    else if (act === 'l-read') { if (s.voice !== 'idle') { Voice.stop(); s.voice = 'idle'; } s.read[name] = true; refresh(); }
    else if (act === 'l-next') { if (canContinue(name) && s.i < s.list.length - 1) { if (name === 'play') { Progress.complete(s.id); } goTo(s.i + 1); } }
    else if (act === 'l-step') {
      var k = Number(el.getAttribute('data-k'));
      for (var j = 0; j < s.list.length; j++) { if (stepOf(s.list[j]) === k) { goTo(j, true); break; } }
    }
    else if (act === 'l-back') { if (s.i > 0) { goTo(s.i - 1, true); } } // the screen comes back as it was left (ear training starts over)
    else if (act === 'l-skipscreen') { if (s.i < s.list.length - 1) { if (name === 'play') { Progress.complete(s.id); } goTo(s.i + 1); } }
    else if (act === 'l-demo') {
      stopAll(); lastPlayLen = 0; c.demo(); s.demoPlayed = true; s.demoMoved = false; refresh();
      var mvd = c.demoV2 && c.demoV2.move;
      if (mvd) { timers.push(setTimeout(function () { if (s && cur() === 'demo') { s.demoMoved = true; s.movedAt = Date.now(); refresh(); } }, mvd.at * 1000 + 60)); }
      // Continue turns yellow once the chords and the pointing hand (two 1.5 s slides) are done (Dec 27, 2026).
      if (!s.demoDone) {
        var demoSecs = Math.max(lastPlayLen + 0.8, 2.2, mvd ? mvd.at + 3.2 : 0); // 2.2: a single chord rings for 2 s (1a)
        timers.push(setTimeout(function () { if (s && cur() === 'demo') { s.demoDone = true; refresh(); } }, demoSecs * 1000));
      }
    }
    else if (act === 'l-groove') {
      var gi = el.getAttribute('data-i'), gid = gi === 'play' ? 'play' : 'song' + gi;
      if (s.groove === gid) { stopAll(); if (gid !== 'play') { light([], ''); } refresh(); return; }
      if (s.spotOpen !== null) { Spotify.forget(); s.spotOpen = null; render(); }
      if (gid === 'play' && c.play2.mood) { moodStart(); return; }
      if (gid === 'play') { startGroove('play', c.play2.beats, c.play2.beatDur, 'groove'); if (c.play2.ball) { startBall(); refresh(); } }
      else { var sg = c.songs[Number(gi)]; startGroove(gid, sg.beats, sg.beatDur, sg.style || 'groove'); }
    }
    else if (act === 'l-mround') { // switch round (tabs, "Now by ear", the bonus link); data-go starts it right away
      moodRound(Number(el.getAttribute('data-r')));
      if (el.getAttribute('data-go')) { moodStart(); }
      refresh();
    }
    else if (act === 'l-spot') {
      var pi = Number(el.getAttribute('data-i')), sp = c.songs[pi];
      stopAll();
      s.songs['song' + pi] = s.songs['song' + pi] || {}; s.songs['song' + pi].real = true; s.spotOpen = pi; songOk(pi);
      refresh();
      var box = document.getElementById('spot-' + pi);
      Spotify.open(box, sp.spotifyId, function () {
        box.innerHTML = '<a class="spotify" href="' + sp.url + '" target="_blank" rel="noopener">Open the real song on Spotify ↗</a>';
      }, sp.startAt);
    }
    else if (act === 'l-link') { var li = Number(el.getAttribute('data-i')); stopAll(); s.songs['song' + li] = s.songs['song' + li] || {}; s.songs['song' + li].real = true; songOk(li); setTimeout(refresh, 300); return 'follow'; }
    else if (act === 'l-ask') { if (!s.picked) { ask(); } else { c.choose.play(s.q); } }
    else if (act === 'l-pick') {
      if (s.picked) { return; }
      if (!s.listened) { // not heard yet: nudge the Play button ("listen first")
        var pb = document.querySelector('.lround'); if (pb) { pb.classList.remove('wiggle'); void pb.offsetWidth; pb.classList.add('wiggle'); }
        return;
      }
      s.picked = el.getAttribute('data-q'); s.listening = false;
      s.results.push(s.picked === s.q.q);
      render();
      // "Next round" turns yellow only once the keys have lit up and the chord(s) have played (Dec 27, 2026).
      s.revealed = false;
      var round = s.round, revealNow = function () {
        c.choose.reveal(s.q);
        var secs = s.q.beats ? s.q.beats.length * 0.8 + 0.3 : 1.2;
        timers.push(setTimeout(function () {
          if (!s || s.round !== round || !s.picked) { return; }
          s.revealed = true;
          var nb = document.querySelector('[data-act="l-round"]'); if (nb) { nb.classList.add('on'); nb.removeAttribute('aria-disabled'); }
        }, secs * 1000));
      };
      if (c.earV2) { verdictVoice(s.picked === s.q.q, revealNow); } else { revealNow(); }
    }
    else if (act === 'l-round') {
      if (!s.revealed) { return; } // the keys haven't been shown yet
      stopAll();
      if (s.round >= c.rounds) { goTo(s.list.indexOf('play')); return; }
      s.round += 1; state.round = s.round; s.picked = null;
      s.q = drawQuestion(c, s.q); s.listened = false; s.revealed = false;
      state.lit = []; state.caption = '';
      render();
      ask();
    }
    else if (act === 'l-skip') { goTo(s.list.indexOf('play')); }
    else if (act === 'l-again') { start(s.id); }
    else if (act === 'l-nextch' && name === 'recap' && ch().recap2 && !(s.heard.recap || s.read.recap)) { return; }
    else if (act === 'l-nextch') { var nx = nextChapter(); s = null; if (nx) { startChapter(nx.id, { cadyStarts: true }); } }
  }

  return { onKey: function (n, k) { if (s) { onKey(n, k); } }, scene: NOTE_SCENE, cady: CADY, start: start, html: html, click: click, onStop: onStop, onHush: onHush, refresh: refresh, active: function () { return !!s; }, debug: function () { return s; } };
})();
