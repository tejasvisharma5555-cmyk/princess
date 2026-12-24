/* =====================================================================
   CHRISTMAS TOWN: every piece of text lives here. Edit freely.
   ===================================================================== */
window.XMAS = {
  title: "Christmas with Pingu, Motu & Tiddu",

  /* Photos she hangs on the tree (paths are relative to this folder) */
  tree: [
    { src: "../assets/photos/birthday.jpg",     label: "8 December" },
    { src: "../assets/photos/first-flower.jpg", label: "22 May 2026 · First Coffee" },
    { src: "../assets/photos/moment-2.jpg",     label: "" },
    { src: "../assets/photos/moment-4.jpg",     label: "" },
    { src: "../assets/photos/portrait-2.jpg",   label: "" },
    { src: "../assets/photos/portrait-3.jpg",   label: "" },
    { src: "../assets/photos/moment-5.jpg",     label: "" },
    { src: "../assets/photos/moment-8.jpg",     label: "" }
  ],

  /* 8 December */
  birthday: {
    tag: "8 December",
    photo: "../assets/photos/birthday.jpg",
    caption: "8 December · Motu's birthday",
    tiddu: "Tiddu 🐾"
  },

  /* Snow basketball: one message per basket (same ones as the museum court) */
  court: {
    messages: [
      "Swish! Just like the day I asked you to play basketball. Best shot I ever took. 🏀",
      "Nothing but net. Just like how nothing but you is on my mind.",
      "You score every time. Especially in arguments. 😌",
      "That one went straight into my heart, Motu.",
      "The hostel-days champion is back! 🏆",
      "Okay, show-off. Still not as impressive as your laugh.",
      "Three points for you, unlimited cuddles for me? Deal.",
      "Even the hoop can't resist you. Same, honestly."
    ],
    misses: ["So close! Again 😄", "The rim got shy. Try again!", "That was a warm-up, right?", "Still amazing 🫶"]
  },

  /* THE FINAL MESSAGE: Pingu writes this one himself.
     Put each paragraph on its own line inside the quotes, separated by \n\n */
  message: "I know I overthink. I know I annoy you. I know I ask a lot of questions.\n\nBut one thing is true: whenever the time comes, I want to take my last breath in your lap.",
  signature: "Your Pingu",

  /* The ending film (growing old together): Pingu's lines, one at a time */
  forever: {
    lines: [
      "I know I overthink.",
      "I know I annoy you.",
      "I know I ask a lot of questions.",
      "But one thing is true…",
      "Whenever the time comes, I want to take my last breath in your lap."
    ]
  },

  music: "../assets/khat.mp3"
};
