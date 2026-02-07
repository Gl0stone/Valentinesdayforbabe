const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("close");

let yesScale = 1;

/* NO click */
noBtn.addEventListener("click", () => {
  popup.classList.remove("hidden");
  yesScale += 0.12;
  yesBtn.style.transform = `scale(${yesScale})`;
});

/* Close popup */
closeBtn.addEventListener("click", () => {
  popup.classList.add("hidden");
});

function generateReasons() {
  const reasons = [
    "the way you smile at me.",
    "how safe i feel with you.",
    "your laugh.",
    "the way you say my name.",
    "how you understand me without words.",
    "how you make bad days feel smaller.",
    "because you’re my person.",
    "because loving you feels easy.",
    "because you’re my home.",
    "because you choose me too.",
    "because you’re the best part of my day.",
    "because you make me want to be a better person.",
    "because you’re my favourite hello and hardest goodbye.",
    "because you’re the one i want to share all my moments with.",
    "because you’re the one i want to grow old with.",
    "tui amar baby, cutie, amar chai queen",
    "because you’re the one i want to make memories with.",
    "because you’re the one i want to laugh with.",
    "because you’re the one i want to cry with.",
    "because you’re the one i want to be vulnerable with.",
    "because you’re the one i want to be strong with.",
    "because you’re the one i want to be myself with.",
    "the way youre stunning",
    "i love ur waist yumyum",
    "HMMM HOURGLASSSSS YESSS I LOVE THAT YUMMY",
    "wendy's lover",
    "VERY FUNNY TUI HAHAHHAHAHHA",
    "hmmmm that mole on your face is so cute",
    "arm grabs are the best",
    "OUR HUGSSSS",
    "way you comfort me when i’m sad",
    "way u make me better person",
    "hmmm body is tea",
    "EYES ARE SO PRETTY",
    "I LOVE IT WHEN YOU WEAR A BINDI",
    "AND A SARREE OMGGG",
    "A KURTI HAHAHAHHA",
    "IDK WHAT ELSE BUT EVERYTHING ABOUT YOU IS AMAZING",
    "BECAUSE YOU’RE YOU AND I LOVE YOU FOR THAT.",
    "did i mention ur waist is yummy",
    "hmmm u knock some sense into me and i love it",
    "so smart tui awhhh",
   "i love how you always know what to say to make me feel better",
    "i love how you always listen to me, even when i ramble on about nothing",
    "support korish amake",
    "u just did not buy me my redbull",
    "YOURE MY DAY 1",
    "MY FITNESS CHECK AHHAHAHHAHHA",
    "I LOVE HOW YOU MAKE ME FEEL SAFE AND LOVED",
    "I LOVE HOW YOU MAKE ME LAUGH UNTIL MY STOMACH HURTS",
    "I LITERALLY ROLL AT UR JOKES",
    "u dance so gooodoodododod",
    "you play so good basketballll, that is so hotttttt",
    "cuddle kokhun korbo ughhh",
    "we should lowkey move in together so i can see you every day",
    "im toh mango lassi prince ",
    "hi guchroo",
    "hmmmmm when are we gonna meet again i miss you",
    "OOH WE SHOULD GO ON A ROADTRIP TOGETHER",
    "OR LIKE SLEEPOVERSSSSS",
    "i cant wait for boards to bend ugh",
    "ill eat you",
    "HMMMMM OKAY SO UR VERY PRETTY AWHH",
    "u make me feel lucky hahahaha",
    "im somewhat of a winner when im with you",
    "and ur sososoosososo smashhhhh like ugh open up im coming over",




  ];

  // auto-fill till 66 so you don't HAVE to write all
  while (reasons.length < 66) {
    reasons.push("because of something only we understand.");
  }

  reasons.push("because even after 67 reasons, i still choose you.");

  return reasons
    .map((reason, index) => `<p>${index + 1}. ${reason}</p>`)
    .join("");
}

/* YES click */
yesBtn.addEventListener("click", () => {
    document.body.style.overflow = "auto";

  document.title = "67 reasons why I love you 💗";

  document.body.innerHTML = `
    <main class="card" style="max-width:680px;">
      <h1 class="title">hey my baby 💗</h1>

      <p class="handwritten">
       YAYYYYYY YOU ARE MY VALENTINE!!! 
       HAHAHHAHHA I HAVE THE BEST VALENTINE EVER AND IT’S YOUUUUUU. <br><br>
       boards ache nahole date e jetam dw <br><br>
      I love you so muchhhhhchhchchhc cutie.<br><br>
        amar, awhhh i love youuu.<br><br>
        here are just a few of the many reasons
        why i choose you every single day ↓
      </p>

      <div class="reasons-box handwritten">
        ${generateReasons()}
      </div>

      <p style="margin-top:20px; font-size:13px; opacity:0.4;">
        67 will always be my favourite number.
      </p>
    </main>
  `;
});
