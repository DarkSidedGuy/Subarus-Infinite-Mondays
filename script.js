/* =========================================================
   SUBARU'S INFINITE MONDAYS — Complete Game Engine & Content
   Zero dependencies • Vanilla ES6 • College Game-Night Ready
   ========================================================= */

(() => {
  'use strict';

  const SAVE_KEY = 'subaru_infinite_mondays_save_v1';
  const LEADERBOARD_KEY = 'subaru_infinite_mondays_leaderboard_v1';

  /* -------------------------------------------------------
     1. INLINE SVG CHARACTER PORTRAITS
     ------------------------------------------------------- */
  const CHARACTERS = {
    subaru: {
      name: 'Natsuki Subaru',
      role: 'Time-Looping Tracksuit Hero',
      bio: 'A witty high schooler armed with zero magic, endless determination, and a very stubborn Monday.',
      color: '#f97316',
      svg: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#1b1538"/><circle cx="40" cy="34" r="18" fill="#fde6d2"/><path d="M20 30 Q26 10 40 12 Q56 10 60 30 L56 22 L46 25 L40 16 L32 25 L24 22 Z" fill="#18181b"/><circle cx="33" cy="35" r="2.5" fill="#18181b"/><circle cx="47" cy="35" r="2.5" fill="#18181b"/><path d="M34 44 Q40 49 46 44" stroke="#9a3412" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M18 80 Q22 54 40 54 Q58 54 62 80 Z" fill="#1f2937"/><path d="M27 56 L32 80 M53 56 L48 80" stroke="#f97316" stroke-width="4"/></svg>`
    },
    emilia: {
      name: 'Emilia',
      role: 'Silver-Haired Royal Candidate',
      bio: 'Kind-hearted, earnest, and slightly puzzled by Subaru’s oddly specific predictions about Mondays.',
      color: '#a855f7',
      svg: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#1f1640"/><path d="M16 42 Q18 10 40 10 Q62 10 64 42 L68 78 L12 78 Z" fill="#e5e7eb"/><circle cx="40" cy="36" r="16" fill="#fff1e6"/><path d="M24 30 Q40 18 56 30" fill="#e5e7eb"/><circle cx="34" cy="36" r="2.6" fill="#7c3aed"/><circle cx="46" cy="36" r="2.6" fill="#7c3aed"/><path d="M36 44 Q40 47 44 44" stroke="#db2777" stroke-width="2" fill="none"/><path d="M22 80 Q28 56 40 56 Q52 56 58 80 Z" fill="#ffffff"/><path d="M32 58 L40 68 L48 58" stroke="#a855f7" stroke-width="3" fill="none"/></svg>`
    },
    rem: {
      name: 'Rem',
      role: 'Blue-Haired Manor Maid',
      bio: 'Hyper-efficient, loyal, and keeps track of every teacup and schedule in Roswaal’s mansion.',
      color: '#3b82f6',
      svg: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#131a3d"/><circle cx="40" cy="35" r="22" fill="#60a5fa"/><circle cx="40" cy="37" r="15" fill="#fff1e6"/><path d="M23 30 Q36 16 58 34 L50 42 Q40 28 24 36 Z" fill="#3b82f6"/><circle cx="46" cy="38" r="2.6" fill="#1d4ed8"/><path d="M36 45 Q40 48 44 45" stroke="#be185d" stroke-width="2" fill="none"/><path d="M20 80 Q26 56 40 56 Q54 56 60 80 Z" fill="#111827"/><path d="M30 56 L40 66 L50 56" fill="#ffffff"/><rect x="26" y="13" width="28" height="6" rx="3" fill="#ffffff"/></svg>`
    },
    ram: {
      name: 'Ram',
      role: 'Pink-Haired Senior Maid',
      bio: 'Sharp-tongued, composed, and deeply unimpressed whenever Subaru forgets basic etiquette.',
      color: '#ec4899',
      svg: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#2b1332"/><circle cx="40" cy="35" r="22" fill="#f472b6"/><circle cx="40" cy="37" r="15" fill="#fff1e6"/><path d="M57 30 Q44 16 22 34 L30 42 Q40 28 56 36 Z" fill="#ec4899"/><circle cx="34" cy="38" r="2.6" fill="#be185d"/><path d="M36 45 L44 44" stroke="#9d174d" stroke-width="2"/><path d="M20 80 Q26 56 40 56 Q54 56 60 80 Z" fill="#111827"/><path d="M30 56 L40 66 L50 56" fill="#ffffff"/><rect x="26" y="13" width="28" height="6" rx="3" fill="#ffffff"/></svg>`
    },
    beatrice: {
      name: 'Beatrice',
      role: 'Keeper of the Forbidden Library',
      bio: 'Ancient spirit librarian with twin golden drills who ends sentences with "I suppose" or "in fact."',
      color: '#f5c542',
      svg: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#23183b"/><ellipse cx="20" cy="48" rx="9" ry="18" fill="#fde047"/><ellipse cx="60" cy="48" rx="9" ry="18" fill="#fde047"/><circle cx="40" cy="34" r="19" fill="#fef08a"/><circle cx="40" cy="37" r="14" fill="#fff1e6"/><circle cx="34" cy="38" r="2.6" fill="#2563eb"/><circle cx="46" cy="38" r="2.6" fill="#2563eb"/><path d="M37 45 Q40 43 43 45" stroke="#9f1239" stroke-width="2" fill="none"/><path d="M22 80 Q28 56 40 56 Q52 56 58 80 Z" fill="#9f1239"/><path d="M30 16 L40 22 L50 16" stroke="#f43f5e" stroke-width="4" fill="none"/></svg>`
    },
    roswaal: {
      name: 'Roswaal L. Mathers',
      role: 'Eccentric Margrave & Sponsor',
      bio: 'Theatrical nobleman who speaks in sing-song cadence and always seems to know more than he admits.',
      color: '#6366f1',
      svg: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#171436"/><path d="M18 42 Q22 10 40 12 Q58 10 62 42 L60 72 L20 72 Z" fill="#312e81"/><circle cx="40" cy="36" r="15" fill="#ffffff"/><circle cx="34" cy="36" r="2.6" fill="#eab308"/><circle cx="46" cy="36" r="2.6" fill="#3b82f6"/><path d="M34 45 Q40 50 46 45" stroke="#dc2626" stroke-width="2.2" fill="none"/><path d="M18 80 Q24 55 40 55 Q56 55 62 80 Z" fill="#4c1d95"/><path d="M33 56 L40 66 L47 56" fill="#f5c542"/></svg>`
    }
  };

  /* -------------------------------------------------------
     2. COLLECTIBLE MEMORY FRAGMENTS (8 Total)
     ------------------------------------------------------- */
  const MEMORY_FRAGMENTS = [
    { id: 'f1', icon: '🧾', title: 'Appa Receipt (8:00 AM)', chapter: 1, desc: 'Timestamped 8:00 AM Monday. Even when the fruit stand changes stock, the ink stays identical.' },
    { id: 'f2', icon: '🔔', title: 'Silver Bell Chime', chapter: 1, desc: 'The Capital Clocktower chimes 13 times instead of 8—proof of a temporal hiccup.' },
    { id: 'f3', icon: '📋', title: 'Twin Maids’ Schedule', chapter: 2, desc: 'Rem’s meticulous Monday ledger shows one missing hour between tea service and noon.' },
    { id: 'f4', icon: '🍵', title: 'Cracked Teacup Shard', chapter: 2, desc: 'A tiny gold-rimmed shard that magically reappears intact every time the loop resets.' },
    { id: 'f5', icon: '🔖', title: 'Beatrice’s Bookmark', chapter: 3, desc: 'Enchanted ribbon noting: "Only a heart anchored by Tuesday’s promise can turn the page."' },
    { id: 'f6', icon: '🗝️', title: 'Cipher of the 25th Hour', chapter: 3, desc: 'Decoded archive note revealing that the Clocktower Pendulum is stuck on an extra Monday hour.' },
    { id: 'f7', icon: '👑', title: 'Royal Crest Seal', chapter: 4, desc: 'A diplomatic token earned during the Grand Hall session—symbol of genuine alliance.' },
    { id: 'f8', icon: '💜', title: 'Trust of the Manor', chapter: 4, desc: 'Shared resolve from Emilia, Rem, Ram, Beatrice, and Roswaal to face Tuesday together.' }
  ];

  /* -------------------------------------------------------
     3. CHAPTERS & CHALLENGES DATA
     ------------------------------------------------------- */
  const CHAPTERS = [
    {
      id: 1,
      title: 'The Beginning of the Loop',
      subtitle: 'Capital Market Square',
      summary: 'Subaru notices Monday morning is repeating down to the exact falling appa. Investigate the square and master the Timeline Reset.',
      mechanics: ['Dialogue', '4 Trivia', 'Hidden Clues'],
      steps: [
        {
          id: 'c1_intro',
          type: 'story',
          speaker: 'subaru',
          title: 'Monday, 8:00 AM — Again?!',
          dialogue: 'Wait a second... didn’t that merchant just juggle three red appas, sneeze twice, and drop the exact same receipt five minutes ago?!',
          body: [
            'Welcome to Lugunica’s bustling Capital Square! You are <strong>Natsuki Subaru</strong>—an ordinary student who just realized today isn’t moving forward.',
            'Every time something goes sideways, time gently rewinds back to <strong>Monday, 8:00 AM</strong>. Nobody else remembers what happened, but <em>you</em> keep your memories and clues!',
            'Your mission: investigate the strange Monday anomalies, earn the trust of your friends, collect <strong>Memory Fragments</strong>, and figure out how to unlock Tuesday.'
          ]
        },
        {
          id: 'c1_dec1',
          type: 'dialogue_decision',
          speaker: 'emilia',
          title: 'Decision #1: First Impression in the Square',
          instructions: 'Choose how Subaru responds to Emilia. Your decisions shape Character Trust!',
          dialogue: 'Oh! Excuse me—you look like you’ve seen a ghost. Wait... have we met before? You knew my name before I even introduced myself!',
          hint: 'Emilia appreciates honesty and kindness over over-the-top bragging.',
          choices: [
            {
              text: 'Smile warmly and offer to help her look for her misplaced silver insignia first.',
              trust: { emilia: 15 },
              points: 60,
              feedback: 'Emilia beams! "That’s really kind of you, Subaru! Let’s check the market together." (+15 Emilia Trust)'
            },
            {
              text: 'Strike a dramatic anime pose and declare yourself "The Legendary Monday Time-Lord!"',
              trust: { emilia: 5, roswaal: 5 },
              points: 40,
              feedback: 'Emilia blinks in amused confusion. "A... Time-Lord? Well, you certainly have spirit!" (+5 Emilia, +5 Roswaal Trust)'
            },
            {
              text: 'Brush past her in a hurry to stare at the fruit cart instead.',
              trust: { emilia: -5 },
              points: 20,
              feedback: 'Emilia tilts her head, slightly disappointed. You’ll need allies to break this loop! (-5 Emilia Trust)'
            }
          ]
        },
        {
          id: 'c1_trivia',
          type: 'quiz',
          tag: 'TRIVIA • LOOP BASICS',
          speaker: 'subaru',
          title: 'Market Square Reality Check',
          instructions: 'Answer 4 quick trivia questions to confirm what’s normal—and what’s looping! Missing one triggers a harmless Timeline Reset with shuffled variations.',
          dialogue: 'Okay, let’s test my memory before the timeline pulls another prank on me!',
          rewardFragment: 'f1',
          questions: [
            {
              q: 'What is the signature apple-like fruit sold at the Lugunica market stall where Subaru’s loop begins?',
              altQ: 'Which famous crimson fruit keeps rolling across the cobblestones at 8:00 AM?',
              hint: 'It sounds almost like "apple," just with an "a" at the end!',
              options: ['Appa', 'Bananara', 'Lugunaberry', 'Chrono-Pear'],
              answer: 0
            },
            {
              q: 'When Subaru triggers a harmless Timeline Reset in this game, what does he always keep?',
              altQ: 'Which crucial advantage carries over whenever Monday restarts?',
              hint: 'Check your glowing purple HUD icon—these clues never vanish!',
              options: ['His Memory Fragments & knowledge', 'A brand-new tracksuit color', 'Infinite gold coins', 'A flying dragon'],
              answer: 0
            },
            {
              q: 'What day of the week is mysteriously refusing to end?',
              altQ: 'Look at the game title! Which weekday is repeating endlessly?',
              hint: 'Garfield hates it too.',
              options: ['Monday', 'Wednesday', 'Friday', 'Sunday'],
              answer: 0
            },
            {
              q: 'Which silver-haired royal candidate did Subaru just meet in the Capital Square?',
              altQ: 'Who is the kind-hearted silver-haired ally helping Subaru investigate the square?',
              hint: 'Her name starts with "E" and she’s in your Trust menu!',
              options: ['Emilia', 'Beatrice', 'Ram', 'Felt'],
              answer: 0
            }
          ]
        },
        {
          id: 'c1_hidden',
          type: 'hidden_clue',
          tag: 'HIDDEN CLUES #1',
          speaker: 'emilia',
          title: 'Anomalies in Capital Square',
          instructions: 'Inspect the 6 locations in the square and click the 3 Temporal Anomalies that prove time is glitching. Clicking 2 wrong decoys triggers a Timeline Reset!',
          dialogue: 'Look closely around the plaza, Subaru. Three things here are behaving completely out of sync with 8:00 AM!',
          hint: 'Look for items with impossible times, backwards motion, or repeating chimes.',
          rewardFragment: 'f2',
          variants: [
            [
              { icon: '🕰️', name: 'Clocktower Bell', desc: 'Chiming 13 times at 8:00 AM!', isClue: true },
              { icon: '🍎', name: 'Appa Stand', desc: 'Fresh crimson appas stacked neatly.', isClue: false },
              { icon: '⛲', name: 'Plaza Fountain', desc: 'Water droplets are floating upward!', isClue: true },
              { icon: '🪧', name: 'Bakery Sign', desc: 'Reads: "Warm Bread — Open Daily."', isClue: false },
              { icon: '🧭', name: 'Dropped Pocket Watch', desc: 'Hands spinning counterclockwise.', isClue: true },
              { icon: '🐈', name: 'Sleeping Cat', desc: 'Napping peacefully on a sunlit crate.', isClue: false }
            ],
            [
              { icon: '🕰️', name: 'Sundial Pillar', desc: 'Casting two shadows in opposite directions!', isClue: true },
              { icon: '🧺', name: 'Flower Basket', desc: 'Fresh morning lilies.', isClue: false },
              { icon: '📜', name: 'Town Bulletin', desc: 'Dated "Monday, Again" in glowing purple ink!', isClue: true },
              { icon: '🛒', name: 'Wooden Cart', desc: 'Loaded with hay bales.', isClue: false },
              { icon: '🔔', name: 'Merchant’s Bell', desc: 'Ringing silently with golden sparks!', isClue: true },
              { icon: '🕊️', name: 'Pigeon Pair', desc: 'Pecking breadcrumbs near the steps.', isClue: false }
            ]
          ]
        }
      ]
    },
    {
      id: 2,
      title: 'The Mysterious Mansion',
      subtitle: 'Roswaal’s Manor',
      summary: 'Explore the grand manor with Rem and Ram. Uncover hidden objects, spot timeline differences, recall tea orders, and solve manor riddles.',
      mechanics: ['Hidden Objects', 'Spot Differences', 'Memory Test', '3 Riddles'],
      steps: [
        {
          id: 'c2_intro',
          type: 'story',
          speaker: 'rem',
          title: 'Welcome to Roswaal’s Manor',
          dialogue: 'Good morning, Subaru-kun. Sister and I noticed you staring intensely at the hallway clock for ten minutes. Is everything alright?',
          body: [
            'Emilia invited you to <strong>Roswaal’s Mansion</strong>—a sprawling estate maintained by twin maids <strong>Rem</strong> (blue hair, super diligent) and <strong>Ram</strong> (pink hair, razor-sharp sarcasm).',
            'Even inside the mansion, Monday is glitching! Objects are shifting between rooms, and Ram insists you must prove your observation skills before inspecting the archive wing.'
          ]
        },
        {
          id: 'c2_hidden_obj',
          type: 'hidden_clue',
          tag: 'HIDDEN CLUES #2',
          speaker: 'ram',
          title: 'Misplaced Objects in the Grand Hall',
          instructions: 'Find the 3 items in the Mansion Hall that do NOT belong in a normal Monday morning. Avoid clicking normal manor decor!',
          dialogue: 'Honestly, Barusu. Even a half-asleep guest should spot three out-of-place curiosities in this hallway.',
          hint: 'Look for items connected to time loops, glowing runes, or impossible dates.',
          rewardFragment: 'f3',
          variants: [
            [
              { icon: '🕯️', name: 'Silver Candelabra', desc: 'Polished beeswax candles.', isClue: false },
              { icon: '📅', name: 'Wall Calendar', desc: 'Every single square says "MONDAY"!', isClue: true },
              { icon: '🖼️', name: 'Roswaal Portrait', desc: 'A very dramatic oil painting.', isClue: false },
              { icon: '🍵', name: 'Floating Teacup', desc: 'Hovering two inches above the tray!', isClue: true },
              { icon: '📚', name: 'Guest Ledger', desc: 'Signed by Subaru... tomorrow?!', isClue: true },
              { icon: '🪴', name: 'Potted Fern', desc: 'Freshly watered by Rem.', isClue: false }
            ],
            [
              { icon: '🪞', name: 'Hallway Mirror', desc: 'Reflects Tuesday’s sunset instead of morning!', isClue: true },
              { icon: '🛋️', name: 'Velvet Settee', desc: 'Neatly fluffed purple cushions.', isClue: false },
              { icon: '⏳', name: 'Frozen Hourglass', desc: 'Sand suspended mid-air!', isClue: true },
              { icon: '🧹', name: 'Feather Duster', desc: 'Leaning neatly by the door.', isClue: false },
              { icon: '🔑', name: 'Glowing Brass Key', desc: 'Humming with faint violet light!', isClue: true },
              { icon: '🏺', name: 'Porcelain Vase', desc: 'Filled with white roses.', isClue: false }
            ]
          ]
        },
        {
          id: 'c2_diff',
          type: 'spot_diff',
          tag: 'HIDDEN CLUES #3',
          speaker: 'rem',
          title: 'Spot the 3 Timeline Differences',
          instructions: 'Compare "Loop A (9:00 AM)" on the left with "Loop B (9:00 AM)" on the right. Click the 3 tiles on the RIGHT panel that changed!',
          dialogue: 'Wait... I arranged the parlor identically! Can you point out the three details that shifted between loops?',
          hint: 'Scan row by row: check the teacup, clock, book, ribbon, lamp, and snack.',
          variants: [
            {
              left: [
                { icon: '☕', label: 'Blue Teacup' },
                { icon: '🕘', label: 'Clock: 9:00' },
                { icon: '📕', label: 'Red Ledger' },
                { icon: '🎀', label: 'Pink Ribbon' },
                { icon: '🕯️', label: 'Gold Candle' },
                { icon: '🍪', label: '3 Biscuits' }
              ],
              right: [
                { icon: '🍵', label: 'Green Teacup', diff: true },
                { icon: '🕘', label: 'Clock: 9:00', diff: false },
                { icon: '📘', label: 'Blue Ledger', diff: true },
                { icon: '🎀', label: 'Pink Ribbon', diff: false },
                { icon: '🕯️', label: 'Gold Candle', diff: false },
                { icon: '🍪', label: '5 Biscuits', diff: true }
              ]
            },
            {
              left: [
                { icon: '🫖', label: 'Silver Teapot' },
                { icon: '🕙', label: 'Clock: 10:00' },
                { icon: '🌹', label: 'White Rose' },
                { icon: '🗝️', label: 'Brass Key' },
                { icon: '📜', label: 'Rolled Scroll' },
                { icon: '🧁', label: 'Berry Tart' }
              ],
              right: [
                { icon: '🫖', label: 'Silver Teapot', diff: false },
                { icon: '🕛', label: 'Clock: 12:00', diff: true },
                { icon: '🌷', label: 'Purple Tulip', diff: true },
                { icon: '🗝️', label: 'Brass Key', diff: false },
                { icon: '✉️', label: 'Sealed Letter', diff: true },
                { icon: '🧁', label: 'Berry Tart', diff: false }
              ]
            }
          ]
        },
        {
          id: 'c2_memory',
          type: 'memory_recall',
          tag: 'MEMORY CHALLENGE #1',
          speaker: 'rem',
          title: 'Rem’s Morning Tea Service',
          instructions: 'Memorize the 4 tea-service details below, then click "I’m Ready!" and answer the recall questions.',
          dialogue: 'If you really lived this morning twice, Subaru-kun, you should remember everyone’s tea preferences!',
          hint: 'Associate each guest’s name with a color or flavor.',
          variants: [
            {
              cards: [
                { emoji: '💜', title: 'Emilia', val: 'Lavender Tea' },
                { emoji: '🎀', title: 'Ram', val: 'Steamed Potato' },
                { emoji: '📖', title: 'Beatrice', val: 'Honey Chamomile' },
                { emoji: '🎭', title: 'Roswaal', val: 'Spiced Black Tea' }
              ],
              questions: [
                { q: 'What did Emilia order for morning tea?', options: ['Lavender Tea', 'Spiced Black Tea', 'Honey Chamomile', 'Green Matcha'], answer: 0 },
                { q: 'What snack was prepared for Ram?', options: ['Berry Tart', 'Steamed Potato', 'Appa Pie', 'Sugar Scone'], answer: 1 },
                { q: 'Which tea belongs to Beatrice?', options: ['Lavender Tea', 'Mint Tea', 'Honey Chamomile', 'Spiced Black Tea'], answer: 2 }
              ]
            },
            {
              cards: [
                { emoji: '💜', title: 'Emilia', val: 'Rosehip Tea' },
                { emoji: '🎀', title: 'Ram', val: 'Sweet Yam' },
                { emoji: '📖', title: 'Beatrice', val: 'Vanilla Milk Tea' },
                { emoji: '🎭', title: 'Roswaal', val: 'Earl Grey' }
              ],
              questions: [
                { q: 'What did Roswaal order?', options: ['Rosehip Tea', 'Earl Grey', 'Vanilla Milk Tea', 'Oolong'], answer: 1 },
                { q: 'Which drink was served to Beatrice?', options: ['Vanilla Milk Tea', 'Earl Grey', 'Rosehip Tea', 'Apple Cider'], answer: 0 },
                { q: 'What snack was prepared for Ram?', options: ['Sweet Yam', 'Chocolate Cake', 'Lemon Tart', 'Croissant'], answer: 0 }
              ]
            }
          ]
        },
        {
          id: 'c2_riddles',
          type: 'quiz',
          tag: 'RIDDLES (1–3 of 5)',
          speaker: 'roswaal',
          title: 'The Manor’s Three Riddles',
          instructions: 'Solve 3 clever riddles posed by Roswaal to unlock the corridor to the Forbidden Library.',
          dialogue: 'Hooow delightfully curious! Answer my three riddles, Subaru-kun, and the library’s secret door shall reveal itself~',
          rewardFragment: 'f4',
          questions: [
            {
              q: 'Riddle #1: I have hands that cannot clap, a face that never smiles, and I run all day without moving an inch. What am I?',
              altQ: 'Riddle #1: I strike the hour without ever getting angry, and my hands point to Monday forever. What am I?',
              hint: 'You check it whenever you’re late for class.',
              options: ['A Clock', 'A Mirror', 'A Portrait', 'A Teapot'],
              answer: 0
            },
            {
              q: 'Riddle #2: The more you take from me, the more you leave behind. What am I?',
              altQ: 'Riddle #2: Every step Subaru takes down the mansion hall creates more of me behind him. What am I?',
              hint: 'Think about walking across a dusty floor.',
              options: ['Footsteps', 'Memories', 'Candles', 'Shadows'],
              answer: 0
            },
            {
              q: 'Riddle #3: I speak without a mouth and hear without ears. I have no body, yet I come alive with wind. What am I?',
              altQ: 'Riddle #3: Shout into the mansion courtyard and I answer back with your own words. What am I?',
              hint: 'Hello... hello... hello...',
              options: ['An Echo', 'A Spirit', 'A Breeze', 'A Bell'],
              answer: 0
            }
          ]
        }
      ]
    },
    {
      id: 3,
      title: 'The Forbidden Library',
      subtitle: 'Beatrice’s Infinite Archive',
      summary: 'Step behind the hidden door into Beatrice’s library. Decode a shifted cipher, solve patterns & riddles, match clues, and repeat a runic sequence.',
      mechanics: ['Cipher Decoder', 'Patterns & 2 Riddles', 'Clue Matching', 'Runic Memory'],
      steps: [
        {
          id: 'c3_intro',
          type: 'story',
          speaker: 'beatrice',
          title: 'The Door Crossing',
          dialogue: 'Hmph! You barged into Betty’s library without knocking again, I suppose. If you want to fix your silly Monday, prove you can actually read, in fact!',
          body: [
            'Opening a random wooden door lands you inside an impossibly vast, candlelit archive overseen by <strong>Beatrice</strong>.',
            'Floating tomes contain records of a legendary phenomenon called <strong>The 25th Hour</strong>—an extra hour wedged between Monday and Tuesday. Decode the clues to learn how to break it!'
          ]
        },
        {
          id: 'c3_cipher',
          type: 'cipher',
          tag: 'SECRET MESSAGE DECODER',
          speaker: 'beatrice',
          title: 'Decode the Shifted Archive Note',
          instructions: 'Each letter in the glowing message was shifted FORWARD by +1 in the alphabet (e.g., B → A, C → B). Shift each letter BACK by 1 to reveal the secret word!',
          dialogue: 'A previous version of you scribbled this cipher on a bookmark, I suppose. Decode it properly!',
          hint: 'Move every letter one step backward in A–Z. For example, U→T, V→U, F→E...',
          rewardFragment: 'f5',
          variants: [
            { encoded: 'UVFTEBZ', answer: 'TUESDAY', clueText: 'Shift every letter back by 1 (A←B, T←U). It’s the day Subaru is trying to reach!' },
            { encoded: 'DMPDL', answer: 'CLOCK', clueText: 'Shift every letter back by 1 (C←D, L←M, O←P). What keeps time in the tower?' }
          ]
        },
        {
          id: 'c3_patterns_riddles',
          type: 'quiz',
          tag: 'PATTERNS & RIDDLES (4–5 of 5)',
          speaker: 'beatrice',
          title: 'Archive Patterns & Final Riddles',
          instructions: 'Solve 2 logic patterns and 2 ancient library riddles to unlock the 25th Hour Codex.',
          dialogue: 'Impressive enough, in fact. Now let’s see if your brain can handle patterns and riddles without rewinding!',
          rewardFragment: 'f6',
          questions: [
            {
              q: 'Number Pattern: The Clocktower chimes at 2, 4, 8, 16, ___ ... What number comes next?',
              altQ: 'Temporal Sequence: 3, 6, 12, 24, ___ ... What number comes next?',
              hint: 'Each number doubles the previous one!',
              options: ['32', '24', '20', '30'],
              altOptions: ['48', '36', '30', '42'],
              answer: 0
            },
            {
              q: 'Word Puzzle: Rearrange the letters "T E M I" to form what Subaru is trying to fix.',
              altQ: 'Word Puzzle: Fill in the missing middle letter of C L _ C K.',
              hint: 'Four letters: T-I-M-E (or O for CLOCK).',
              options: ['TIME', 'ITEM', 'MITE', 'EMIT'],
              altOptions: ['O', 'A', 'E', 'U'],
              answer: 0
            },
            {
              q: 'Riddle #4: I am full of keys, yet I cannot open a single door in this library. What am I?',
              altQ: 'Riddle #4: I have eighty-eight keys and make music instead of unlocking doors. What am I?',
              hint: 'A musical instrument!',
              options: ['A Piano', 'A Map', 'A Spellbook', 'A Librarian'],
              answer: 0
            },
            {
              q: 'Riddle #5: What is always coming, never arrives today, and is Subaru’s biggest goal right now?',
              altQ: 'Riddle #5: Yesterday is gone, today is stuck—what word means the day that always lies ahead?',
              hint: 'Think of the day after Monday!',
              options: ['Tomorrow', 'Midnight', 'Yesterday', 'A Comet'],
              answer: 0
            }
          ]
        },
        {
          id: 'c3_match',
          type: 'match_pairs',
          tag: 'CLUE MATCHING',
          speaker: 'subaru',
          title: 'Connect the Loop Evidence',
          instructions: 'Click one Clue on the left, then click its matching Explanation on the right. Match all 4 pairs!',
          dialogue: 'Everything is clicking together! Let’s match each weird Monday clue to what it actually means.',
          hint: 'Match the bell to the clocktower, the receipt to the appa stand, the bookmark to Beatrice, and the teacup to the manor.',
          pairs: [
            { id: 'p1', left: '🔔 13 Bell Chimes', right: 'Clocktower stuck in an extra hour' },
            { id: 'p2', left: '🧾 8:00 AM Receipt', right: 'Exact starting anchor of the loop' },
            { id: 'p3', left: '🔖 Enchanted Bookmark', right: 'Beatrice’s clue about Tuesday’s promise' },
            { id: 'p4', left: '🍵 Reappearing Teacup', right: 'Objects reset, but Subaru’s memories stay' }
          ]
        },
        {
          id: 'c3_runes',
          type: 'rune_memory',
          tag: 'MEMORY CHALLENGE #2',
          speaker: 'beatrice',
          title: 'Beatrice’s Runic Seal',
          instructions: 'Watch the 4 magical runes light up in sequence, then click them in the EXACT same order to seal the archive clue!',
          dialogue: 'Focus, Subaru! Memorize the glowing sequence of Betty’s four spirit runes, I suppose.',
          hint: 'Say the icons out loud as they glow (e.g., Moon → Star → Sun → Hourglass).',
          runes: [
            { id: 0, icon: '🌙', label: 'MOON' },
            { id: 1, icon: '⭐', label: 'STAR' },
            { id: 2, icon: '☀️', label: 'SUN' },
            { id: 3, icon: '⏳', label: 'TIME' }
          ]
        }
      ]
    },
    {
      id: 4,
      title: 'The Royal Selection',
      subtitle: 'The Grand Hall Strategy',
      summary: 'Win the trust of Emilia, Rem, Ram, Beatrice, and Roswaal through diplomatic decisions, character trivia, and a seating memory test.',
      mechanics: ['4 Dialogue Decisions', '6 Character Trivia', 'Memory Test'],
      steps: [
        {
          id: 'c4_intro',
          type: 'story',
          speaker: 'roswaal',
          title: 'Gathering of the Manor',
          dialogue: 'Ahaa! Before we march to the Clocktower at midnight, you must convince everyone here that your "Infinite Monday" isn’t just a clever excuse to skip chores~',
          body: [
            'The whole cast is gathered in the Grand Hall for a mock <strong>Royal Selection</strong> briefing.',
            'To unlock the <strong>True Ending</strong> in Chapter 5, you need your allies on your side! Make thoughtful dialogue choices and show how well you know each character.'
          ]
        },
        {
          id: 'c4_dec2',
          type: 'dialogue_decision',
          speaker: 'emilia',
          title: 'Decision #2: Emilia’s Speech Jitters',
          instructions: 'Emilia is nervous about addressing the Royal Selection council. How do you encourage her?',
          dialogue: 'Subaru, my notes got scrambled right before the council check-in... what if I stumble over my words?',
          hint: 'Remind her of her genuine kindness and offer practical help.',
          choices: [
            {
              text: '"Speak from the heart, Emilia! Let’s organize your three main points together right now."',
              trust: { emilia: 20, rem: 5 },
              points: 75,
              feedback: 'Emilia smiles with relief. "You always know how to calm my nerves, Subaru!" (+20 Emilia, +5 Rem Trust)'
            },
            {
              text: '"Just improvise a comedy routine! People love jokes about Mondays."',
              trust: { emilia: 5, roswaal: 10 },
              points: 45,
              feedback: 'Emilia giggles nervously while Roswaal applauds the showmanship. (+5 Emilia, +10 Roswaal Trust)'
            },
            {
              text: '"Don’t worry, if it goes badly I’ll just reset Monday again."',
              trust: { emilia: -5, beatrice: 5 },
              points: 30,
              feedback: 'Emilia looks puzzled, though Beatrice mutters, "At least he’s honest, in fact." (-5 Emilia, +5 Beatrice Trust)'
            }
          ]
        },
        {
          id: 'c4_dec3',
          type: 'dialogue_decision',
          speaker: 'rem',
          title: 'Decision #3: Rem’s Supply Mix-Up',
          instructions: 'The banquet tea delivery is late because of the loop glitch. What do you suggest to Rem?',
          dialogue: 'Subaru-kun, the afternoon tea shipment vanished! I take full responsibility—what should we do?',
          hint: 'Rem values teamwork and hates letting her sister or guests down.',
          choices: [
            {
              text: '"You don’t have to carry everything alone, Rem. Let’s brew a custom blend together!"',
              trust: { rem: 20, ram: 10 },
              points: 75,
              feedback: 'Rem’s eyes light up. "Together? That sounds wonderful, Subaru-kun!" (+20 Rem, +10 Ram Trust)'
            },
            {
              text: '"Tell everyone it’s a trendy invisible tea from my hometown."',
              trust: { rem: 5, ram: -5 },
              points: 35,
              feedback: 'Rem politely tries not to laugh; Ram shoots you an icy glare. (+5 Rem, -5 Ram Trust)'
            }
          ]
        },
        {
          id: 'c4_dec4',
          type: 'dialogue_decision',
          speaker: 'ram',
          title: 'Decision #4: Ram’s Sharp Banter',
          instructions: 'Ram challenges your claim that you can predict the next ten seconds. How do you respond?',
          dialogue: 'Hmph. If you truly remember past Mondays, Barusu, prove it without boring me.',
          hint: 'Ram respects witty confidence and genuine respect for her sister.',
          choices: [
            {
              text: '"In three seconds, you’ll ask for tea—and I already brought your favorite steamed potato."',
              trust: { ram: 20, rem: 10 },
              points: 75,
              feedback: 'Ram blinks, then smirks. "Hmph. Adequately prepared for once, Barusu." (+20 Ram, +10 Rem Trust)'
            },
            {
              text: '"I predict you’re going to insult my tracksuit in 3... 2... 1..."',
              trust: { ram: 10 },
              points: 55,
              feedback: 'Ram chuckles. "Your tracksuit insults itself, Barusu." (+10 Ram Trust)'
            }
          ]
        },
        {
          id: 'c4_dec5',
          type: 'dialogue_decision',
          speaker: 'beatrice',
          title: 'Decision #5: Convincing Beatrice & Roswaal',
          instructions: 'Present your Clocktower theory to Beatrice and Roswaal!',
          dialogue: 'Well? Explain why Betty should leave her cozy library at midnight, I suppose!',
          hint: 'Combine your archive findings with a heartfelt promise to include Beatrice.',
          rewardFragment: 'f7',
          choices: [
            {
              text: '"The 25th Hour is trapping all of us! Come with us, Beako—you shouldn’t be stuck alone in Monday either."',
              trust: { beatrice: 25, roswaal: 15, emilia: 10 },
              points: 90,
              feedback: 'Beatrice blushes and hugs her book. "F-fine! Betty will lend you her brilliance, in fact!" (+25 Beatrice, +15 Roswaal, +10 Emilia Trust)'
            },
            {
              text: '"Because the Clocktower has a puzzle only the smartest librarian in Lugunica can verify!"',
              trust: { beatrice: 15, roswaal: 10 },
              points: 65,
              feedback: 'Beatrice nods proudly. "Naturally, you need Betty’s expertise, I suppose." (+15 Beatrice, +10 Roswaal Trust)'
            }
          ]
        },
        {
          id: 'c4_trivia',
          type: 'quiz',
          tag: 'TRIVIA (5–10 of 10)',
          speaker: 'roswaal',
          title: 'The Grand Hall Character Trivia',
          instructions: 'Answer 6 fun character & story trivia questions! (Even Re:Zero newcomers can deduce them from the story so far.)',
          dialogue: 'Let us test how closely you’ve been paying attention to your companions, Subaru-kun~',
          questions: [
            {
              q: 'Which catchphrase does Beatrice famously use at the end of her sentences?',
              altQ: 'How does the keeper of the Forbidden Library usually end her remarks?',
              hint: 'Check her dialogue right above!',
              options: ['"I suppose" / "in fact"', '"Believe it!"', '"Yare yare"', '"Elementary!"'],
              answer: 0
            },
            {
              q: 'What color hair does Rem have?',
              altQ: 'How can you instantly tell Rem apart from her twin sister Ram?',
              hint: 'Rem is cool and calm like the ocean; Ram is fiery pink.',
              options: ['Blue', 'Pink', 'Silver', 'Gold'],
              answer: 0
            },
            {
              q: 'What nickname does Ram playfully (and sarcastically) call Subaru?',
              altQ: 'Whenever Ram teases Subaru, what shortened name does she use?',
              hint: 'Drop the "Su" from Subaru and swap the ending!',
              options: ['Barusu', 'Subby', 'Tracksuit-kun', 'Loop-Boy'],
              answer: 0
            },
            {
              q: 'Who is the eccentric nobleman who owns the mansion and sponsors Emilia?',
              altQ: 'Which theatrical Margrave posed the three riddles in Chapter 2?',
              hint: 'His mansion was the entire setting of Chapter 2!',
              options: ['Roswaal', 'Wilhelm', 'Reinhard', 'Otto'],
              answer: 0
            },
            {
              q: 'What is Subaru’s iconic everyday outfit?',
              altQ: 'What comfy black-and-orange outfit does Subaru wear through every loop?',
              hint: 'You can see it in his portrait!',
              options: ['A black-and-orange tracksuit', 'Shining silver armor', 'A wizard’s cloak', 'A royal tuxedo'],
              answer: 0
            },
            {
              q: 'What is the name of the mysterious extra hour discovered in Beatrice’s Forbidden Library?',
              altQ: 'Which impossible hour is wedged between Monday night and Tuesday morning?',
              hint: 'A normal day only has 24 hours...',
              options: ['The 25th Hour', 'The Zero Minute', 'The Purple Noon', 'The Silver Second'],
              answer: 0
            }
          ]
        },
        {
          id: 'c4_memory',
          type: 'memory_recall',
          tag: 'MEMORY CHALLENGE #3',
          speaker: 'emilia',
          title: 'Diplomatic Gift & Topic Recall',
          instructions: 'Memorize each character’s favorite Royal Selection topic in a few seconds, then match them accurately!',
          dialogue: 'Before we head to the Clocktower, let’s make sure we didn’t mix up anyone’s council notes!',
          hint: 'Link the emoji to each character’s personality.',
          rewardFragment: 'f8',
          variants: [
            {
              cards: [
                { emoji: '❄️', title: 'Emilia', val: 'Fairness & Peace' },
                { emoji: '📚', title: 'Beatrice', val: 'Archive Preservation' },
                { emoji: '🍵', title: 'Rem', val: 'Manor Logistics' },
                { emoji: '🎭', title: 'Roswaal', val: 'Grand Strategy' }
              ],
              questions: [
                { q: 'Which topic is Beatrice championing?', options: ['Archive Preservation', 'Manor Logistics', 'Grand Strategy', 'Appa Farming'], answer: 0 },
                { q: 'What is Emilia’s core Royal Selection focus?', options: ['Grand Strategy', 'Fairness & Peace', 'Archive Preservation', 'Tea Brewing'], answer: 1 },
                { q: 'Which topic belongs to Rem?', options: ['Manor Logistics', 'Fairness & Peace', 'Grand Strategy', 'Clock Repair'], answer: 0 }
              ]
            },
            {
              cards: [
                { emoji: '🤝', title: 'Emilia', val: 'Unity for All' },
                { emoji: '🔮', title: 'Beatrice', val: 'Spirit Lore' },
                { emoji: '🧹', title: 'Rem', val: 'Hospitality' },
                { emoji: '♟️', title: 'Roswaal', val: 'Long-Term Plans' }
              ],
              questions: [
                { q: 'What topic belongs to Roswaal?', options: ['Hospitality', 'Spirit Lore', 'Long-Term Plans', 'Unity for All'], answer: 2 },
                { q: 'What is Beatrice’s focus?', options: ['Spirit Lore', 'Hospitality', 'Unity for All', 'Cooking'], answer: 0 },
                { q: 'What is Emilia’s focus?', options: ['Long-Term Plans', 'Unity for All', 'Spirit Lore', 'Hospitality'], answer: 1 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 5,
      title: 'The Final Timeline',
      subtitle: 'Clocktower of Tuesday',
      summary: 'Combine your Memory Fragments, answer cross-chapter deductions, solve the Final Paradox Lock, and unlock one of three endings!',
      mechanics: ['Cross-Chapter Quiz', 'Final Mystery Lock', '3 Endings'],
      steps: [
        {
          id: 'c5_intro',
          type: 'story',
          speaker: 'subaru',
          title: 'Midnight at the Clocktower',
          dialogue: 'This is it, everyone! 11:59 PM on Monday. If we unlock the Chronos Pendulum using everything we’ve gathered, tomorrow morning will finally be Tuesday!',
          body: [
            'High above Capital Square, the giant golden gears of the <strong>Clocktower of Tuesday</strong> hum with violet light.',
            'An ancient Temporal Lock blocks the pendulum. Use your knowledge from Chapters 1–4 and combine the right <strong>Memory Fragments</strong> from your inventory to break the loop for good!'
          ]
        },
        {
          id: 'c5_recap',
          type: 'quiz',
          tag: 'CROSS-CHAPTER DEDUCTION',
          speaker: 'beatrice',
          title: 'Verify the Timeline Facts',
          instructions: 'Answer 3 deduction questions based on clues discovered across Chapters 1 through 4.',
          dialogue: 'One wrong calibration and we’ll be eating Monday breakfast again, I suppose! Recall everything you learned!',
          questions: [
            {
              q: 'In Chapter 1, how many times did the Capital Clocktower chime at 8:00 AM, proving the loop existed?',
              altQ: 'Remember Fragment #2 (Silver Bell Chime): what impossible number of chimes rang at 8:00 AM?',
              hint: 'Check your Fragments modal (🔮) for the Silver Bell Chime!',
              options: ['13 times', '8 times', '24 times', '3 times'],
              answer: 0
            },
            {
              q: 'In Chapter 3, what secret word did Subaru decode from the +1 shifted library cipher?',
              altQ: 'Which day of the week was hidden inside the Forbidden Library’s shifted cipher?',
              hint: 'It’s the day right after Monday!',
              options: ['TUESDAY', 'MONDAY', 'SUNDAY', 'FRIDAY'],
              answer: 0
            },
            {
              q: 'According to Beatrice’s Bookmark (Fragment #5), what is required to "turn the page" past Monday?',
              altQ: 'Check Fragment #5 in your inventory: what anchors a heart to break the loop?',
              hint: 'Open 🔮 Fragments in the top bar and read Beatrice’s Bookmark!',
              options: ['A heart anchored by Tuesday’s promise', 'A thousand red appas', 'Sleeping until noon', 'Hiding in the library forever'],
              answer: 0
            }
          ]
        },
        {
          id: 'c5_final_mystery',
          type: 'final_mystery',
          tag: 'THE FINAL MYSTERY CHALLENGE',
          speaker: 'emilia',
          title: 'The Paradox Synthesis Lock',
          instructions: 'Select the EXACT 3 Memory Fragments that represent (A) the Clocktower Anomaly, (B) the 25th Hour Secret, and (C) the Power of Alliance. Then click "Activate Clocktower Key"!',
          dialogue: 'Three sockets are glowing on the pendulum! Which three Memory Fragments from our journey fit them, Subaru?',
          hint: 'Look for: Silver Bell Chime (Clocktower), Cipher of the 25th Hour (Archive Secret), and Trust of the Manor (Alliance).',
          requiredIds: ['f2', 'f6', 'f8']
        },
        {
          id: 'c5_decision',
          type: 'final_decision',
          tag: 'FINAL DECISION',
          speaker: 'subaru',
          title: 'Break the Loop — Your Final Choice',
          instructions: 'The Chronos Pendulum is unlocked! Make your final decision to determine your Ending.',
          dialogue: 'The gears are moving! Before the clock strikes midnight, how should we step into Tuesday?',
          choices: [
            {
              id: 'ally',
              title: '🌅 Pull the Lever Together with Your Allies',
              desc: 'Share the credit and step into Tuesday hand-in-hand with Emilia, Rem, Ram, Beatrice, and Roswaal. (Unlocks True Ending if average Trust ≥ 65!)'
            },
            {
              id: 'solo',
              title: '⚡ Outsmart the Clocktower with a Dramatic Solo Flair',
              desc: 'Strike a legendary pose, flip the pendulum solo, and surprise everyone with a magical Tuesday sunrise!'
            },
            {
              id: 'monday',
              title: '☕ Hit Snooze for One More Cozy Monday',
              desc: 'You’ve mastered Monday so thoroughly—maybe one extra round of Rem’s tea and Ram’s banter wouldn’t hurt!'
            }
          ]
        }
      ]
    }
  ];

  /* -------------------------------------------------------
     4. GAME STATE & PERSISTENCE
     ------------------------------------------------------- */
  const defaultState = () => ({
    playerName: 'Subaru',
    score: 0,
    loops: 1,
    completedChallenges: 0,
    unlockedChapter: 1,
    completedChapters: [],
    currentChapter: 1,
    currentStepIndex: 0,
    fragments: [],
    trust: {
      emilia: 50,
      rem: 50,
      ram: 45,
      beatrice: 45,
      roswaal: 50
    },
    hintUsedOnCurrent: false,
    stepVariantIndex: 0,
    solvedStepIds: []
  });

  let state = defaultState();
  let stepRuntime = {};

  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('localStorage save unavailable:', e);
    }
  }

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function getLeaderboard() {
    try {
      const raw = localStorage.getItem(LEADERBOARD_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function addLeaderboardEntry(endingTitle) {
    const board = getLeaderboard();
    board.push({
      name: state.playerName,
      score: state.score,
      loops: state.loops,
      fragments: state.fragments.length,
      ending: endingTitle,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    board.sort((a, b) => b.score - a.score);
    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(board.slice(0, 12)));
    } catch (e) {
      console.warn('Leaderboard save failed:', e);
    }
  }

  /* -------------------------------------------------------
     5. UI HELPERS
     ------------------------------------------------------- */
  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const container = $('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.3s ease';
      setTimeout(() => el.remove(), 300);
    }, 2800);
  }

  function updateHUD() {
    $('hud-player-name').textContent = state.playerName;
    $('hud-chapter').textContent = `${state.currentChapter}/5`;
    $('hud-score').textContent = state.score;
    $('hud-completed').textContent = state.completedChallenges;
    $('hud-loops').textContent = state.loops;
    $('hud-fragments').textContent = `${state.fragments.length}/${MEMORY_FRAGMENTS.length}`;
  }

  function awardPoints(pts, reason) {
    state.score = Math.max(0, state.score + pts);
    updateHUD();
    saveState();
    if (reason) showToast(`${pts >= 0 ? '+' : ''}${pts} pts — ${reason}`);
  }

  function adjustTrust(trustChanges) {
    if (!trustChanges) return;
    Object.entries(trustChanges).forEach(([charKey, delta]) => {
      if (state.trust[charKey] !== undefined) {
        state.trust[charKey] = Math.max(0, Math.min(100, state.trust[charKey] + delta));
        const charName = CHARACTERS[charKey].name.split(' ')[0];
        showToast(`${delta >= 0 ? '💜 +' : '💢 '}${delta} ${charName} Trust`);
      }
    });
    saveState();
  }

  function unlockFragment(fragId) {
    if (!fragId || state.fragments.includes(fragId)) return;
    state.fragments.push(fragId);
    const frag = MEMORY_FRAGMENTS.find((f) => f.id === fragId);
    if (frag) showToast(`🔮 Fragment Unlocked: ${frag.title}!`);
    updateHUD();
    saveState();
  }

  function markStepCompleted(stepId, bonusPts = 0) {
    if (!state.solvedStepIds.includes(stepId)) {
      state.solvedStepIds.push(stepId);
      state.completedChallenges += 1;
      if (bonusPts > 0) awardPoints(bonusPts);
    }
    updateHUD();
    saveState();
  }

  function setFeedback(type, html) {
    const fb = $('feedback-banner');
    fb.className = `feedback-banner ${type}`;
    fb.innerHTML = html;
    fb.classList.remove('hidden');
  }

  function clearFeedback() {
    $('feedback-banner').classList.add('hidden');
    $('hint-display').classList.add('hidden');
  }

  function setFooterButtons(buttonsHtml) {
    $('challenge-footer').innerHTML = buttonsHtml;
  }

  /* -------------------------------------------------------
     6. NAVIGATION & CHAPTER SELECT
     ------------------------------------------------------- */
  function showScreen(screenName) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    $(`screen-${screenName}`).classList.add('active');

    if (screenName === 'title') {
      $('game-hud').classList.add('hidden');
      refreshContinueBox();
    } else {
      $('game-hud').classList.remove('hidden');
      updateHUD();
    }

    if (screenName === 'chapters') renderChapterSelect();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function refreshContinueBox() {
    const saved = loadSavedState();
    const box = $('continue-box');
    if (saved && saved.playerName) {
      $('saved-player-label').textContent = saved.playerName;
      $('saved-chapter-label').textContent = saved.currentChapter;
      box.classList.remove('hidden');
    } else {
      box.classList.add('hidden');
    }
  }

  function renderChapterSelect() {
    const grid = $('chapter-grid');
    grid.innerHTML = '';

    CHAPTERS.forEach((ch) => {
      const isDone = state.completedChapters.includes(ch.id);
      const isUnlocked = ch.id <= state.unlockedChapter || isDone;

      const card = document.createElement('div');
      card.className = `chapter-card glass-panel ${isUnlocked ? 'unlocked' : 'locked'}`;
      card.innerHTML = `
        <div>
          <div class="chapter-card-top">
            <span class="chapter-num">CHAPTER ${ch.id} • ${ch.subtitle.toUpperCase()}</span>
            <span class="chapter-status ${isDone ? 'done' : isUnlocked ? 'open' : ''}">
              ${isDone ? '✓ Cleared' : isUnlocked ? 'Available' : '🔒 Locked'}
            </span>
          </div>
          <h3>${ch.title}</h3>
          <p style="margin-top:8px;">${ch.summary}</p>
        </div>
        <div>
          <div class="chapter-mechanics" style="margin-bottom:14px;">
            ${ch.mechanics.map((m) => `<span class="mech-chip">${m}</span>`).join('')}
          </div>
          <button class="btn ${isDone ? 'btn-secondary' : 'btn-primary'}" style="width:100%;"
            ${isUnlocked ? '' : 'disabled'}
            onclick="Game.startChapter(${ch.id})">
            ${isDone ? '↺ Replay Chapter' : isUnlocked ? 'Enter Timeline ▶' : 'Complete Previous Chapter'}
          </button>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  /* -------------------------------------------------------
     7. TIMELINE RESET MECHANIC
     ------------------------------------------------------- */
  const REWIND_QUOTES = [
    'Monday 8:00 AM — Again! Your Memory Fragments stayed safe, and the puzzle shifted!',
    'Whoa, déjà vu! Let’s use what we learned from that last loop to ace this timeline!',
    'The pocket watch spun backward! Keep your clues—the challenge layout has changed!',
    'Another harmless Monday reset! Subaru’s brain just leveled up with fresh intel!'
  ];

  function triggerTimelineReset(reason = 'fail') {
    state.loops += 1;
    state.stepVariantIndex += 1;
    updateHUD();
    saveState();

    const overlay = $('overlay-rewind');
    $('rewind-loop-count').textContent = `LOOP #${state.loops}`;
    $('rewind-message').textContent =
      reason === 'manual'
        ? 'Manual Timeline Reset activated! Retaining Memory Fragments and shifting challenge variation...'
        : REWIND_QUOTES[state.loops % REWIND_QUOTES.length];

    overlay.classList.remove('hidden');

    setTimeout(() => {
      overlay.classList.add('hidden');
      renderCurrentStep();
      showToast(`⏳ Loop #${state.loops} started — puzzle variation updated!`);
    }, 1500);
  }

  /* -------------------------------------------------------
     8. GAMEPLAY STAGE RENDERER
     ------------------------------------------------------- */
  function getCurrentChapter() {
    return CHAPTERS.find((c) => c.id === state.currentChapter);
  }

  function getCurrentStep() {
    return getCurrentChapter().steps[state.currentStepIndex];
  }

  function startChapter(chapterId) {
    state.currentChapter = chapterId;
    state.currentStepIndex = 0;
    state.stepVariantIndex = 0;
    state.hintUsedOnCurrent = false;
    saveState();
    showScreen('game');
    renderCurrentStep();
  }

  function nextStep() {
    const ch = getCurrentChapter();
    state.hintUsedOnCurrent = false;
    state.stepVariantIndex = 0;

    if (state.currentStepIndex + 1 < ch.steps.length) {
      state.currentStepIndex += 1;
      saveState();
      renderCurrentStep();
    } else {
      if (!state.completedChapters.includes(ch.id)) {
        state.completedChapters.push(ch.id);
        awardPoints(200, `Chapter ${ch.id} Cleared!`);
      }
      if (ch.id < 5 && state.unlockedChapter < ch.id + 1) {
        state.unlockedChapter = ch.id + 1;
      }
      saveState();
      showToast(`🎉 Chapter ${ch.id} Complete!`);
      showScreen('chapters');
    }
  }

  function renderCurrentStep() {
    const ch = getCurrentChapter();
    const step = getCurrentStep();
    stepRuntime = {};

    $('stage-chapter-badge').textContent = `CHAPTER ${ch.id}`;
    $('stage-chapter-title').textContent = ch.title;
    $('stage-step-text').textContent = `Scene ${state.currentStepIndex + 1} of ${ch.steps.length}`;
    $('stage-progress-fill').style.width = `${Math.round(((state.currentStepIndex + 1) / ch.steps.length) * 100)}%`;

    const char = CHARACTERS[step.speaker] || CHARACTERS.subaru;
    $('dialogue-avatar').innerHTML = char.svg;
    $('dialogue-speaker').textContent = char.name;
    $('dialogue-role').textContent = char.role;
    $('dialogue-text').textContent = `"${step.dialogue}"`;

    $('challenge-type-tag').textContent = step.tag || step.type.replace('_', ' ').toUpperCase();
    $('challenge-title').textContent = step.title;

    const instEl = $('challenge-instructions');
    if (step.instructions) {
      instEl.textContent = `📌 ${step.instructions}`;
      instEl.classList.remove('hidden');
    } else {
      instEl.classList.add('hidden');
    }

    const hasHint = Boolean(step.hint || (step.questions && step.questions.some((q) => q.hint)));
    $('btn-hint').classList.toggle('hidden', !hasHint);
    $('btn-hint').disabled = false;
    $('btn-manual-rewind').classList.toggle('hidden', step.type === 'story' || step.type === 'final_decision');

    clearFeedback();
    $('challenge-body').innerHTML = '';
    setFooterButtons('');

    switch (step.type) {
      case 'story': renderStory(step); break;
      case 'dialogue_decision': renderDialogueDecision(step); break;
      case 'quiz': renderQuiz(step); break;
      case 'hidden_clue': renderHiddenClue(step); break;
      case 'spot_diff': renderSpotDiff(step); break;
      case 'memory_recall': renderMemoryRecall(step); break;
      case 'cipher': renderCipher(step); break;
      case 'match_pairs': renderMatchPairs(step); break;
      case 'rune_memory': renderRuneMemory(step); break;
      case 'final_mystery': renderFinalMystery(step); break;
      case 'final_decision': renderFinalDecision(step); break;
    }
  }

  /* --- CHALLENGE ENGINES --- */
  function renderStory(step) {
    $('challenge-body').innerHTML = `<div class="story-panel">${step.body.map((p) => `<p>${p}</p>`).join('')}</div>`;
    setFooterButtons(`<button class="btn btn-primary" onclick="Game.nextStep()">Continue ▶</button>`);
  }

  function renderDialogueDecision(step) {
    $('challenge-body').innerHTML = `
      <div class="choices-grid">
        ${step.choices.map((c, i) => `
          <button class="choice-btn" id="dec-btn-${i}" onclick="Game.pickDecision(${i})">
            <span class="choice-letter">${String.fromCharCode(65 + i)}</span>
            <span>${c.text}</span>
          </button>`).join('')}
      </div>
    `;
  }

  function pickDecision(idx) {
    const step = getCurrentStep();
    const choice = step.choices[idx];
    document.querySelectorAll('.choice-btn').forEach((b, i) => {
      b.disabled = true;
      if (i === idx) b.classList.add('correct');
    });
    adjustTrust(choice.trust);
    markStepCompleted(step.id, choice.points);
    if (step.rewardFragment) unlockFragment(step.rewardFragment);
    setFeedback('success', `✨ ${choice.feedback}`);
    setFooterButtons(`<button class="btn btn-primary" onclick="Game.nextStep()">Continue ▶</button>`);
  }

  function renderQuiz(step) {
    const useAlt = state.stepVariantIndex > 0;
    const order = step.questions.map((q, idx) => ({ ...q, _origIdx: idx }));
    if (useAlt && order.length > 1) order.push(order.shift());
    stepRuntime = { questions: order, qIndex: 0, useAlt };
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const step = getCurrentStep();
    const qObj = stepRuntime.questions[stepRuntime.qIndex];
    const total = stepRuntime.questions.length;
    const qText = stepRuntime.useAlt && qObj.altQ ? qObj.altQ : qObj.q;
    const rawOptions = stepRuntime.useAlt && qObj.altOptions ? qObj.altOptions : qObj.options;

    const mapped = rawOptions.map((text, idx) => ({ text, isCorrect: idx === qObj.answer }));
    for (let i = mapped.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mapped[i], mapped[j]] = [mapped[j], mapped[i]];
    }
    stepRuntime.currentOptions = mapped;
    stepRuntime.currentHint = qObj.hint || step.hint;
    state.hintUsedOnCurrent = false;
    $('hint-display').classList.add('hidden');
    $('feedback-banner').classList.add('hidden');
    setFooterButtons('');

    $('challenge-body').innerHTML = `
      <div class="sub-progress">Question ${stepRuntime.qIndex + 1} of ${total} ${stepRuntime.useAlt ? '• Timeline Variation Active' : ''}</div>
      <div class="question-prompt">${qText}</div>
      <div class="choices-grid">
        ${mapped.map((opt, idx) => `
          <button class="choice-btn" id="q-opt-${idx}" onclick="Game.answerQuiz(${idx})">
            <span class="choice-letter">${String.fromCharCode(65 + idx)}</span>
            <span>${opt.text}</span>
          </button>`).join('')}
      </div>
    `;
  }

  function answerQuiz(idx) {
    const step = getCurrentStep();
    const picked = stepRuntime.currentOptions[idx];
    document.querySelectorAll('.choice-btn').forEach((b) => (b.disabled = true));

    if (picked.isCorrect) {
      $(`q-opt-${idx}`).classList.add('correct');
      awardPoints(50, 'Correct Answer!');

      if (stepRuntime.qIndex + 1 < stepRuntime.questions.length) {
        setFeedback('success', '✅ Spot on! Your loop memory is razor-sharp.');
        setFooterButtons(`<button class="btn btn-primary" onclick="Game.nextQuizQuestion()">Next Question ▶</button>`);
      } else {
        markStepCompleted(step.id, 60);
        if (step.rewardFragment) unlockFragment(step.rewardFragment);
        setFeedback('success', '🎉 All questions cleared! Timeline stabilized.');
        setFooterButtons(`<button class="btn btn-gold" onclick="Game.nextStep()">Proceed ▶</button>`);
      }
    } else {
      $(`q-opt-${idx}`).classList.add('wrong');
      setFeedback('error', '⏳ Oops! That answer caused a temporal hiccup. Trigger a harmless Timeline Reset to retry with a fresh variation!');
      setFooterButtons(`<button class="btn btn-rewind" onclick="Game.triggerTimelineReset('fail')">⏳ Trigger Timeline Reset</button>`);
    }
  }

  function nextQuizQuestion() {
    stepRuntime.qIndex += 1;
    renderQuizQuestion();
  }

  function renderHiddenClue(step) {
    const variant = step.variants[state.stepVariantIndex % step.variants.length];
    const items = [...variant].sort(() => Math.random() - 0.5);
    stepRuntime = {
      items,
      foundCount: 0,
      targetCount: items.filter((i) => i.isClue).length,
      mistakes: 0,
      maxMistakes: 2
    };

    $('challenge-body').innerHTML = `
      <div class="scene-board">
        <div class="scene-status-bar">
          <span id="hc-found">Anomalies Found: 0 / ${stepRuntime.targetCount}</span>
          <span id="hc-mistakes">Mistakes Allowed: ${stepRuntime.maxMistakes}</span>
        </div>
        <div class="hotspot-grid">
          ${items.map((item, idx) => `
            <div class="hotspot-card" id="hc-item-${idx}" onclick="Game.inspectHotspot(${idx})">
              <div class="hotspot-icon">${item.icon}</div>
              <div class="hotspot-name">${item.name}</div>
              <div class="hotspot-desc">${item.desc}</div>
            </div>`).join('')}
        </div>
      </div>
    `;
  }

  function inspectHotspot(idx) {
    const step = getCurrentStep();
    const card = $(`hc-item-${idx}`);
    if (card.classList.contains('checked') || stepRuntime.done) return;
    card.classList.add('checked');

    const item = stepRuntime.items[idx];
    if (item.isClue) {
      card.classList.add('found-clue');
      stepRuntime.foundCount += 1;
      awardPoints(40, `Clue Found: ${item.name}`);
      $('hc-found').textContent = `Anomalies Found: ${stepRuntime.foundCount} / ${stepRuntime.targetCount}`;

      if (stepRuntime.foundCount >= stepRuntime.targetCount) {
        stepRuntime.done = true;
        markStepCompleted(step.id, 60);
        if (step.rewardFragment) unlockFragment(step.rewardFragment);
        setFeedback('success', '🔍 Brilliant detective work! You spotted all 3 temporal anomalies!');
        setFooterButtons(`<button class="btn btn-gold" onclick="Game.nextStep()">Continue ▶</button>`);
      }
    } else {
      card.classList.add('decoy');
      stepRuntime.mistakes += 1;
      $('hc-mistakes').textContent = `Mistakes Allowed: ${Math.max(0, stepRuntime.maxMistakes - stepRuntime.mistakes)}`;

      if (stepRuntime.mistakes >= stepRuntime.maxMistakes) {
        stepRuntime.done = true;
        setFeedback('error', '⏳ Too many false leads! Let’s rewind Monday and inspect a fresh timeline.');
        setFooterButtons(`<button class="btn btn-rewind" onclick="Game.triggerTimelineReset('fail')">⏳ Trigger Timeline Reset</button>`);
      } else {
        setFeedback('info', `🧐 "${item.name}" looks completely normal for a Monday. Keep looking!`);
      }
    }
  }

  function renderSpotDiff(step) {
    const variant = step.variants[state.stepVariantIndex % step.variants.length];
    stepRuntime = { variant, found: 0, mistakes: 0, maxMistakes: 2, done: false };

    $('challenge-body').innerHTML = `
      <div class="scene-status-bar">
        <span id="diff-found">Differences Found: 0 / 3</span>
        <span id="diff-mistakes">Mistakes Allowed: 2</span>
      </div>
      <div class="diff-wrapper">
        <div class="diff-panel">
          <h4>Loop A — 9:00 AM (Original)</h4>
          <div class="diff-grid">
            ${variant.left.map((item) => `<div class="diff-item"><div style="font-size:1.5rem">${item.icon}</div><div>${item.label}</div></div>`).join('')}
          </div>
        </div>
        <div class="diff-panel">
          <h4>Loop B — 9:00 AM (Click 3 Changes!)</h4>
          <div class="diff-grid">
            ${variant.right.map((item, idx) => `
              <div class="diff-item clickable" id="diff-r-${idx}" onclick="Game.pickDiff(${idx})">
                <div style="font-size:1.5rem">${item.icon}</div>
                <div>${item.label}</div>
              </div>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function pickDiff(idx) {
    const step = getCurrentStep();
    const el = $(`diff-r-${idx}`);
    if (el.classList.contains('found') || stepRuntime.done) return;

    const item = stepRuntime.variant.right[idx];
    if (item.diff) {
      el.classList.add('found');
      stepRuntime.found += 1;
      awardPoints(45, 'Timeline Difference Spotted!');
      $('diff-found').textContent = `Differences Found: ${stepRuntime.found} / 3`;

      if (stepRuntime.found >= 3) {
        stepRuntime.done = true;
        markStepCompleted(step.id, 60);
        setFeedback('success', '👀 Eagle eyes! Rem is genuinely impressed by your loop memory.');
        setFooterButtons(`<button class="btn btn-gold" onclick="Game.nextStep()">Continue ▶</button>`);
      }
    } else {
      el.classList.add('wrong-pick');
      setTimeout(() => el.classList.remove('wrong-pick'), 350);
      stepRuntime.mistakes += 1;
      $('diff-mistakes').textContent = `Mistakes Allowed: ${Math.max(0, stepRuntime.maxMistakes - stepRuntime.mistakes)}`;

      if (stepRuntime.mistakes >= stepRuntime.maxMistakes) {
        stepRuntime.done = true;
        setFeedback('error', '⏳ That matched Loop A! Rewind the parlor to inspect a fresh variation.');
        setFooterButtons(`<button class="btn btn-rewind" onclick="Game.triggerTimelineReset('fail')">⏳ Trigger Timeline Reset</button>`);
      } else {
        setFeedback('info', 'That item is identical in both loops—compare carefully!');
      }
    }
  }

  function renderMemoryRecall(step) {
    const variant = step.variants[state.stepVariantIndex % step.variants.length];
    stepRuntime = { variant, qIndex: 0, phase: 'memorize' };

    $('challenge-body').innerHTML = `
      <div class="sub-progress">PHASE 1: MEMORIZE THESE 4 DETAILS</div>
      <div class="memory-cards-grid">
        ${variant.cards.map((c) => `
          <div class="mem-card">
            <div class="mem-emoji">${c.emoji}</div>
            <div class="mem-title">${c.title}</div>
            <div class="mem-val">${c.val}</div>
          </div>`).join('')}
      </div>
      <p style="text-align:center;color:var(--text-muted);font-size:0.9rem;">Take a few seconds to lock these into Subaru’s memory, then start the recall test!</p>
    `;
    setFooterButtons(`<button class="btn btn-gold" onclick="Game.startMemoryQuiz()">I’m Ready — Hide Cards &amp; Test Me ▶</button>`);
  }

  function startMemoryQuiz() {
    stepRuntime.phase = 'quiz';
    stepRuntime.questions = stepRuntime.variant.questions;
    stepRuntime.qIndex = 0;
    stepRuntime.useAlt = false;
    renderQuizQuestion();
  }

  function renderCipher(step) {
    const variant = step.variants[state.stepVariantIndex % step.variants.length];
    stepRuntime = { variant };

    $('challenge-body').innerHTML = `
      <div class="cipher-box">
        <div class="sub-progress">SHIFTED MESSAGE (+1 CAESAR CIPHER)</div>
        <div class="cipher-code">${variant.encoded}</div>
        <p style="font-size:0.88rem;color:var(--text-muted);">${variant.clueText}</p>
        <div class="cipher-input-row">
          <input type="text" id="cipher-input" placeholder="Type decoded word..." autocomplete="off"
            onkeydown="if(event.key==='Enter') Game.submitCipher()" />
          <button class="btn btn-primary" onclick="Game.submitCipher()">Decode</button>
        </div>
      </div>
    `;
    setTimeout(() => $('cipher-input')?.focus(), 50);
  }

  function submitCipher() {
    const step = getCurrentStep();
    const val = ($('cipher-input').value || '').trim().toUpperCase();
    if (!val) return;

    if (val === stepRuntime.variant.answer) {
      $('cipher-input').disabled = true;
      markStepCompleted(step.id, 120);
      if (step.rewardFragment) unlockFragment(step.rewardFragment);
      setFeedback('success', `🔓 Decoded "${stepRuntime.variant.answer}"! Beatrice nods reluctantly: "Not terrible, I suppose."`);
      setFooterButtons(`<button class="btn btn-gold" onclick="Game.nextStep()">Continue ▶</button>`);
    } else {
      setFeedback('error', `⏳ "${val}" isn’t quite right. Remember: shift each letter BACK 1 step (e.g., B→A, U→T). Try again or Reset Loop for another cipher!`);
    }
  }

  function renderMatchPairs(step) {
    const lefts = [...step.pairs].sort(() => Math.random() - 0.5);
    const rights = [...step.pairs].sort(() => Math.random() - 0.5);
    stepRuntime = { selectedLeft: null, matchedIds: [], total: step.pairs.length };

    $('challenge-body').innerHTML = `
      <div class="match-board">
        <div class="match-col">
          <h4>1. Select a Clue</h4>
          ${lefts.map((p) => `<button class="match-item" id="ml-${p.id}" onclick="Game.selectMatchLeft('${p.id}')">${p.left}</button>`).join('')}
        </div>
        <div class="match-col">
          <h4>2. Match Its Meaning</h4>
          ${rights.map((p) => `<button class="match-item" id="mr-${p.id}" onclick="Game.selectMatchRight('${p.id}')">${p.right}</button>`).join('')}
        </div>
      </div>
    `;
  }

  function selectMatchLeft(id) {
    if (stepRuntime.matchedIds.includes(id)) return;
    document.querySelectorAll('[id^="ml-"]').forEach((el) => el.classList.remove('selected'));
    $(`ml-${id}`).classList.add('selected');
    stepRuntime.selectedLeft = id;
  }

  function selectMatchRight(id) {
    const step = getCurrentStep();
    if (!stepRuntime.selectedLeft || stepRuntime.matchedIds.includes(id)) return;

    if (stepRuntime.selectedLeft === id) {
      stepRuntime.matchedIds.push(id);
      $(`ml-${id}`).classList.remove('selected');
      $(`ml-${id}`).classList.add('matched');
      $(`mr-${id}`).classList.add('matched');
      stepRuntime.selectedLeft = null;
      awardPoints(35, 'Clue Matched!');

      if (stepRuntime.matchedIds.length === stepRuntime.total) {
        markStepCompleted(step.id, 70);
        setFeedback('success', '🧩 All 4 clues linked! The mystery of the 25th Hour is crystal clear.');
        setFooterButtons(`<button class="btn btn-gold" onclick="Game.nextStep()">Continue ▶</button>`);
      }
    } else {
      setFeedback('error', 'Those two clues don’t quite connect—try matching another pair!');
      document.querySelectorAll('[id^="ml-"]').forEach((el) => el.classList.remove('selected'));
      stepRuntime.selectedLeft = null;
    }
  }

  function renderRuneMemory(step) {
    const seq = Array.from({ length: 4 }, () => Math.floor(Math.random() * 4));
    stepRuntime = { seq, input: [], playing: false, ready: false };

    $('challenge-body').innerHTML = `
      <div style="text-align:center;margin-bottom:10px;">
        <button id="btn-play-runes" class="btn btn-gold" onclick="Game.playRuneSequence()">✨ Watch Runic Sequence</button>
      </div>
      <div class="rune-pad">
        ${step.runes.map((r) => `
          <button class="rune-btn" id="rune-${r.id}" onclick="Game.pressRune(${r.id})">
            <div>${r.icon}</div>
            <span>${r.label}</span>
          </button>`).join('')}
      </div>
      <p id="rune-status" style="text-align:center;color:var(--text-muted);font-size:0.9rem;">Click "Watch Runic Sequence" to begin!</p>
    `;
  }

  function playRuneSequence() {
    if (stepRuntime.playing) return;
    stepRuntime.playing = true;
    stepRuntime.ready = false;
    stepRuntime.input = [];
    $('btn-play-runes').disabled = true;
    $('rune-status').textContent = '👀 Watch closely...';

    stepRuntime.seq.forEach((runeId, i) => {
      setTimeout(() => {
        const btn = $(`rune-${runeId}`);
        if (btn) {
          btn.classList.add('lit');
          setTimeout(() => btn.classList.remove('lit'), 480);
        }
      }, i * 700 + 300);
    });

    setTimeout(() => {
      stepRuntime.playing = false;
      stepRuntime.ready = true;
      $('btn-play-runes').disabled = false;
      $('btn-play-runes').textContent = '↺ Replay Sequence';
      $('rune-status').textContent = '✨ Your turn! Click the 4 runes in the exact order they glowed.';
    }, stepRuntime.seq.length * 700 + 350);
  }

  function pressRune(id) {
    const step = getCurrentStep();
    if (!stepRuntime.ready || stepRuntime.playing) return;

    const btn = $(`rune-${id}`);
    btn.classList.add('lit');
    setTimeout(() => btn.classList.remove('lit'), 250);

    if (id === stepRuntime.seq[stepRuntime.input.length]) {
      stepRuntime.input.push(id);
      $('rune-status').textContent = `✅ Progress: ${stepRuntime.input.length} / ${stepRuntime.seq.length}`;

      if (stepRuntime.input.length === stepRuntime.seq.length) {
        stepRuntime.ready = false;
        markStepCompleted(step.id, 120);
        setFeedback('success', '✨ The Runic Seal resonates with golden light! Beatrice grins: "Adequate memory, in fact."');
        setFooterButtons(`<button class="btn btn-gold" onclick="Game.nextStep()">Proceed to Chapter 4 ▶</button>`);
      }
    } else {
      stepRuntime.ready = false;
      setFeedback('error', '⏳ The runes fizzled out! Trigger a harmless Timeline Reset for a fresh sequence.');
      setFooterButtons(`<button class="btn btn-rewind" onclick="Game.triggerTimelineReset('fail')">⏳ Trigger Timeline Reset</button>`);
    }
  }

  function renderFinalMystery(step) {
    stepRuntime = { selected: [] };

    $('challenge-body').innerHTML = `
      <div class="sub-progress" id="fm-count">Selected Fragments: 0 / 3</div>
      <div class="fragment-select-grid">
        ${MEMORY_FRAGMENTS.map((f) => `
          <button class="frag-pick" id="fmp-${f.id}" onclick="Game.toggleFinalFragment('${f.id}')">
            <div style="font-size:1.5rem;margin-bottom:4px;">${f.icon}</div>
            <div style="font-weight:700;color:var(--gold-400);font-size:0.9rem;">${f.title}</div>
            <div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px;">${f.desc}</div>
          </button>`).join('')}
      </div>
    `;
    setFooterButtons(`<button class="btn btn-gold" onclick="Game.checkFinalMystery()">🗝️ Activate Clocktower Key</button>`);
  }

  function toggleFinalFragment(id) {
    const idx = stepRuntime.selected.indexOf(id);
    if (idx > -1) {
      stepRuntime.selected.splice(idx, 1);
      $(`fmp-${id}`).classList.remove('selected');
    } else {
      if (stepRuntime.selected.length >= 3) {
        showToast('Deselect one fragment first (choose exactly 3).');
        return;
      }
      stepRuntime.selected.push(id);
      $(`fmp-${id}`).classList.add('selected');
    }
    $('fm-count').textContent = `Selected Fragments: ${stepRuntime.selected.length} / 3`;
  }

  function checkFinalMystery() {
    const step = getCurrentStep();
    if (stepRuntime.selected.length !== 3) {
      setFeedback('info', 'Select exactly 3 Memory Fragments to fit the three Clocktower sockets!');
      return;
    }

    if (step.requiredIds.every((id) => stepRuntime.selected.includes(id))) {
      markStepCompleted(step.id, 200);
      setFeedback('success', '⚡ BINGO! The Silver Bell Chime, Cipher of the 25th Hour, and Trust of the Manor fuse into a radiant golden key! The Chronos Pendulum is unlocked!');
      setFooterButtons(`<button class="btn btn-gold" onclick="Game.nextStep()">Make Your Final Decision ▶</button>`);
    } else {
      setFeedback('error', '⏳ The sockets sparked—not quite the right trio! Re-read the 3 clues needed: (A) Clocktower Anomaly, (B) 25th Hour Secret, and (C) Alliance.');
    }
  }

  function renderFinalDecision(step) {
    $('challenge-body').innerHTML = `
      <div class="choices-grid" style="grid-template-columns:1fr;">
        ${step.choices.map((c) => `
          <button class="choice-btn" style="flex-direction:column;gap:6px;" onclick="Game.finishGame('${c.id}')">
            <strong style="color:var(--gold-400);font-size:1.05rem;">${c.title}</strong>
            <span style="color:var(--text-muted);font-size:0.9rem;">${c.desc}</span>
          </button>`).join('')}
      </div>
    `;
  }

  function finishGame(choiceId) {
    if (!state.completedChapters.includes(5)) {
      state.completedChapters.push(5);
      awardPoints(250, 'Final Timeline Completed!');
    }

    const trustVals = Object.values(state.trust);
    const avgTrust = Math.round(trustVals.reduce((a, b) => a + b, 0) / trustVals.length);

    let ending;
    if (choiceId === 'monday') {
      ending = {
        emblem: '☕',
        tag: 'SECRET COMEDY ENDING',
        title: 'The Cozy Infinite Monday',
        desc: 'Subaru hits the cosmic snooze button! With complete mastery over every puzzle, tea order, and sarcastic Ram remark, you turn Monday into the ultimate chill hangout—at least until Rem politely reminds you that Tuesday has pancakes.'
      };
    } else if (choiceId === 'ally' && avgTrust >= 65) {
      ending = {
        emblem: '🌅',
        tag: 'TRUE ENDING UNLOCKED',
        title: 'Dawn of the Golden Tuesday',
        desc: `With an average Trust of ${avgTrust}%, Emilia, Rem, Ram, Beatrice, and Roswaal pull the Chronos Lever alongside you! The 25th Hour dissolves into golden sunrise, the bells chime 8:00 AM on TUESDAY, and the entire manor celebrates your legendary detective work!`
      };
    } else {
      ending = {
        emblem: '⚡',
        tag: 'GOOD ENDING UNLOCKED',
        title: 'The Clever Loopmaster',
        desc: `With dazzling timing and sharp puzzle-solving, Subaru snaps the pendulum past midnight! Tuesday finally arrives in Lugunica—and while everyone is baffled how you pulled it off, you’ve officially earned the title of Campus Loopmaster! (Tip: Reach 65%+ average Trust & choose Allies for the True Ending!)`
      };
    }

    addLeaderboardEntry(ending.title);
    saveState();

    $('ending-emblem').textContent = ending.emblem;
    $('ending-tag').textContent = ending.tag;
    $('ending-title').textContent = ending.title;
    $('ending-description').textContent = ending.desc;
    $('end-score').textContent = state.score;
    $('end-completed').textContent = state.completedChallenges;
    $('end-loops').textContent = state.loops;
    $('end-fragments').textContent = `${state.fragments.length}/${MEMORY_FRAGMENTS.length}`;

    $('ending-trust-grid').innerHTML = Object.entries(state.trust)
      .map(([k, v]) => `
        <div class="end-stat" style="padding:12px;">
          <span>${CHARACTERS[k].name.split(' ')[0]}</span>
          <strong style="font-size:1.2rem;">${v}%</strong>
        </div>`).join('');

    showScreen('ending');
  }

  /* -------------------------------------------------------
     9. HINT SYSTEM & MODALS
     ------------------------------------------------------- */
  function useHint() {
    const step = getCurrentStep();
    const hintText = stepRuntime.currentHint || step.hint;
    if (!hintText) return;

    const box = $('hint-display');
    box.innerHTML = `💡 <strong>Hint:</strong> ${hintText}`;
    box.classList.remove('hidden');

    if (!state.hintUsedOnCurrent) {
      state.hintUsedOnCurrent = true;
      awardPoints(-15, 'Hint Used');
    }
    $('btn-hint').disabled = true;
  }

  function openModal(name) {
    closeModals();
    if (name === 'inventory') renderInventoryModal();
    if (name === 'trust') renderTrustModal();
    if (name === 'leaderboard') renderLeaderboardModal();
    $(`modal-${name}`).classList.remove('hidden');
  }

  function closeModals() {
    document.querySelectorAll('.modal').forEach((m) => m.classList.add('hidden'));
  }

  function renderInventoryModal() {
    $('inventory-grid').innerHTML = MEMORY_FRAGMENTS.map((f) => {
      const unlocked = state.fragments.includes(f.id);
      return `
        <div class="inv-card ${unlocked ? '' : 'locked'}">
          <div style="font-size:1.7rem;">${unlocked ? f.icon : '❓'}</div>
          <h4>${unlocked ? f.title : `Locked Fragment (Ch. ${f.chapter})`}</h4>
          <p>${unlocked ? f.desc : 'Complete challenges in Chapter ' + f.chapter + ' to recover this memory.'}</p>
        </div>`;
    }).join('');
  }

  function getTrustLabel(val) {
    if (val >= 80) return 'Unbreakable Bond';
    if (val >= 65) return 'Trusted Ally';
    if (val >= 50) return 'Friendly';
    if (val >= 35) return 'Cautious';
    return 'Skeptical';
  }

  function renderTrustModal() {
    $('trust-list').innerHTML = Object.entries(state.trust)
      .map(([key, val]) => {
        const ch = CHARACTERS[key];
        return `
          <div class="trust-row">
            <div class="trust-avatar">${ch.svg}</div>
            <div class="trust-info">
              <div class="trust-top">
                <span class="trust-name">${ch.name}</span>
                <span class="trust-status">${val}% • ${getTrustLabel(val)}</span>
              </div>
              <div class="trust-bio">${ch.bio}</div>
              <div class="trust-bar"><div class="trust-bar-fill" style="width:${val}%"></div></div>
            </div>
          </div>`;
      }).join('');
  }

  function renderLeaderboardModal() {
    const wrap = $('leaderboard-table-wrap');
    const board = getLeaderboard();
    if (!board.length) {
      wrap.innerHTML = `<p style="text-align:center;color:var(--text-dim);padding:24px;">No completed runs yet! Finish Chapter 5 to claim the #1 spot on campus.</p>`;
      return;
    }

    wrap.innerHTML = `
      <table class="lb-table">
        <thead>
          <tr><th>#</th><th>Challenger</th><th>Score</th><th>Loops</th><th>Ending</th></tr>
        </thead>
        <tbody>
          ${board.map((row, i) => `
            <tr class="${i === 0 ? 'lb-rank-1' : ''}">
              <td>${i === 0 ? '👑 1' : i + 1}</td>
              <td>${escapeHtml(row.name)}</td>
              <td><strong>${row.score}</strong></td>
              <td>${row.loops}</td>
              <td>${escapeHtml(row.ending)}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    `;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  /* -------------------------------------------------------
     10. PUBLIC GAME API
     ------------------------------------------------------- */
  window.Game = {
    startNewGame() {
      const input = $('player-name-input').value.trim();
      state = defaultState();
      state.playerName = input || 'Natsuki Subaru';
      saveState();
      updateHUD();
      showToast(`⏳ Welcome, ${state.playerName}! Monday 8:00 AM begins!`);
      showScreen('chapters');
    },
    continueGame() {
      const saved = loadSavedState();
      if (saved) {
        state = { ...defaultState(), ...saved };
        updateHUD();
        showScreen('chapters');
      }
    },
    nextPlayer() {
      $('player-name-input').value = '';
      showScreen('title');
      $('player-name-input').focus();
    },
    confirmRestart() {
      if (confirm('Return to Main Menu? (Your current progress is automatically saved, or you can start a fresh player!)')) {
        showScreen('title');
      }
    },
    clearLeaderboard() {
      if (confirm('Clear all Campus Scoreboard entries?')) {
        localStorage.removeItem(LEADERBOARD_KEY);
        renderLeaderboardModal();
      }
    },
    showScreen,
    startChapter,
    nextStep,
    triggerTimelineReset,
    useHint,
    openModal,
    closeModals,
    pickDecision,
    answerQuiz,
    nextQuizQuestion,
    inspectHotspot,
    pickDiff,
    startMemoryQuiz,
    submitCipher,
    selectMatchLeft,
    selectMatchRight,
    playRuneSequence,
    pressRune,
    toggleFinalFragment,
    checkFinalMystery,
    finishGame
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModals();
  });
  document.querySelectorAll('.modal').forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) closeModals();
    });
  });

  refreshContinueBox();
})();