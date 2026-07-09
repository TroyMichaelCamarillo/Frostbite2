console.log("The Birthday Gazette - Birthday Comfort System");

const HER_NAME = "Frostbite";

const ACCESS_CODES = [
  "bread",
  "sunflower",
  "icey",
  "071007",
  "leche",
  "bangko"
];

const STORAGE_KEYS = {
  missions: "birthdayGazetteMissions",
  achievements: "birthdayGazetteAchievements"
};

const app = document.getElementById("app");
const comfortBtn = document.getElementById("comfortBtn");
const musicBtn = document.getElementById("musicBtn");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const modalCloseBtn = document.getElementById("modalCloseBtn");

let currentPage = "access";
let missionsCompleted = new Set();
let achievementsUnlocked = new Set();
let runawayAttempts = 0;
let missionsSweetRewardShown = false;
let comfortMessageIndex = 0;
let homeConfettiShown = false;

const SONG_PATHS = [
  "music/song1.mp3",
  "music/song2.mp3",
  "music/song3.mp3",
  "music/song4.mp3",
  "music/song5.mp3",
  "music/song6.mp3",
  "music/song7.mp3",
  "music/song8.mp3",
  "music/song9.mp3",
  "music/song10.mp3",
];

const birthdayAudio = new Audio();
const cakeAudio = new Audio("music/happy-birthday.mp3");

let currentSongIndex = 0;
let musicStarted = false;
let cakeSongStarted = false;
let cakeCandlesOut = new Set();

birthdayAudio.volume = 0.35;
cakeAudio.volume = 0.55;

const TOTAL_CANDLES = 7;

const pageReminders = {
  home: {
    title: "Welcome, birthday girl.",
    message: "You are loved today. No arguing with the system."
  },
  proud: {
    title: "Proud file opened.",
    message: "I’m proud of you, even for the things no one else sees."
  },
  missions: {
    title: "Mission board loaded.",
    message: "You deserve to be taken care of too."
  },
  memories: {
    title: "Memory file opened.",
    message: "You became part of so many small things in my life without even trying."
  },
  letters: {
    title: "Comfort letters unlocked.",
    message: "You don’t have to explain everything to be cared for."
  },
  finalLetter: {
    title: "Final birthday file unlocked.",
    message: "You matter more than this website can properly explain."
  },
  last: {
    title: "Final reminder loaded.",
    message: "You are loved more than this website can properly explain."
  }
};

const emergencyComfortMessages = [
  {
    title: "Emergency comfort activated.",
    message: "Breathe muna.\nYou’re okay.\nYou’re loved.\nYou don’t have to reply or explain anything right now.\nJust exist for now."
  },
  {
    title: "Soft reminder.",
    message: "You don’t have to be okay agad.\nBad days do not make you hard to love.\nThey just mean you need gentleness too."
  },
  {
    title: "Low battery mode detected.",
    message: "Rest is allowed.\nBeing quiet is allowed.\nYou don’t have to force energy you don’t have.\nRecharge ka muna."
  },
  {
    title: "Birthday girl reminder.",
    message: "Today is still yours.\nEven if it becomes messy, slow, tiring, or not perfect, you are still worth celebrating."
  },
  {
    title: "No explanation needed.",
    message: "You can be cared for without giving a full report.\nYou can be loved even when you don’t know what to say."
  },
  {
    title: "Tiny comfort delivery.",
    message: "Imagine matcha, fries, cookies and cream, a safe movie, and zero pressure.\nThat is the vibe this button is trying to give you."
  },
  {
    title: "Missing you notice.",
    message: "Someone named Bread probably misses you right now.\nThis is not an emergency, but it is definitely true."
  },
  {
    title: "System correction.",
    message: "Negative thoughts detected.\nCorrection applied:\nYou matter.\nYou are loved.\nYou are not a burden."
  },
  {
    title: "Gentle checkpoint.",
    message: "Did you drink water?\nDid you eat something kahit small lang?\nNo pressure, just a tiny check from someone who cares."
  },
  {
    title: "Comfort file opened.",
    message: "You are doing better than you think.\nEven surviving quietly counts.\nEven trying a little counts.\nEven resting counts."
  }
];

const achievementBadges = [
  {
    id: "stillHere",
    icon: "❄",
    title: "Still Here",
    message: "You earned this badge for continuing, even when things were not easy. I’m proud of you for making it this far."
  },
  {
    id: "smallEffort",
    icon: "🧊",
    title: "Small Effort",
    message: "You earned this badge because even your quiet efforts count. Even the things nobody else noticed still matter."
  },
  {
    id: "restingCounts",
    icon: "☁️",
    title: "Resting Counts Too",
    message: "You earned this badge because rest is not laziness. You deserve softness without having to earn it."
  },
  {
    id: "kindHeart",
    icon: "🤍",
    title: "Kind Heart",
    message: "You earned this badge because the way you care, even in small ways, is something worth appreciating."
  },
  {
    id: "existenceBonus",
    icon: "✨",
    title: "Existence Bonus",
    message: "You earned this badge for simply existing. You do not have to do something grand to be worth celebrating."
  }
];

const missions = [
  {
    id: "birthdayMessage",
    text: "Open your birthday message.",
    popup: "Mission complete:\nSweet reward: one message from the heart."
  },
  {
    id: "birthdaySelfie",
    text: "Take one birthday selfie.",
    popup: "Mission complete:\nSweet reward: proof that today was yours."
  },
  {
    id: "eatSomethingLike",
    text: "Eat something you actually like.",
    popup: "Mission complete:\nSweet reward: a meal that makes sense for you."
  },
  {
    id: "sweetTreat",
    text: "Get yourself a sweet treat.",
    popup: "Mission complete:\nSweet reward: dessert absolutely counts."
  },
  {
    id: "matcha",
    text: "Drink your matcha today.",
    popup: "Mission complete:\nSweet reward: calm unlocked."
  },
  {
    id: "happySong",
    text: "Listen to one song that makes you happy.",
    popup: "Mission complete:\nSweet reward: the mood gets lighter."
  },
  {
    id: "acceptGreetings",
    text: "Accept every birthday greeting without denying it.",
    popup: "Mission complete:\nSweet reward: no downplaying today."
  },
  {
    id: "feelSpecial",
    text: "Let yourself feel special today.",
    popup: "Mission complete:\nSweet reward: because you are."
  },
  {
    id: "doWhatYouWant",
    text: "Do one thing you want, not what others expect.",
    popup: "Mission complete:\nSweet reward: one choice that is fully yours."
  },
  {
    id: "comfortShow",
    text: "Watch a comfort movie or show.",
    popup: "Mission complete:\nSweet reward: cozy hours activated."
  },
  {
    id: "birthdayFries",
    text: "Eat fries because birthday fries are valid.",
    popup: "Mission complete:\nSweet reward: fries win again."
  },
  {
    id: "saveMemory",
    text: "Save one birthday memory from today.",
    popup: "Mission complete:\nSweet reward: a keepsake from the day."
  },
  {
    id: "prettyPhoto",
    text: "Take a photo of something pretty.",
    popup: "Mission complete:\nSweet reward: you noticed the beauty."
  },
  {
    id: "smile",
    text: "Smile at least once because you deserve a good day.",
    popup: "Mission complete:\nSweet reward: a real birthday smile."
  },
  {
    id: "smallWish",
    text: "Make one small wish.",
    popup: "Mission complete:\nSweet reward: wishes count."
  },
  {
    id: "todayIsAboutYou",
    text: "Remember that today is about you.",
    popup: "Mission complete:\nSweet reward: you stay the main character."
  }
];

const memories = [
  {
    title: "Sunflowers",
    short: "Your favorite flower, and honestly, I understand why.",
    more: "Sunflowers feel like you in a way — warm, bright, and impossible not to notice. They have that natural kind of beauty that does not need to try too hard, and that is what makes them special."
  },
  {
    title: "Matcha",
    short: "Your comfort drink, no questions asked.",
    more: "It reminds me of you because it is calming in a way that sneaks up on people. At first it feels simple, but the more you get used to it, the more comforting it becomes."
  },
  {
    title: "Cookies and Cream",
    short: "Your favorite ice cream flavor, and one that feels very you.",
    more: "It is sweet, familiar, and easy to love. There is something comforting about it, something reliable and enjoyable every time."
  },
  {
    title: "Mobile Legends",
    short: "Because you made me download it, got me addicted, and now you owe me games.",
    more: "It started because of you, and now it became one of those things that I automatically connect to you."
  },
  {
    title: "A Random Big Rock",
    short: "Because of that story about your classmate putting a giant rock in your bag.",
    more: "It is such a random memory, but that is exactly why it stayed. It is funny, weird, and so oddly specific that it became unforgettable."
  },
  {
    title: "Enchanted Kingdom",
    short: "Because you promised me we would go there in four years.",
    more: "That place became more than just a place because of that promise. It reminds me of something to look forward to."
  },
  {
    title: "McDo",
    short: "Because that was where we first met up and actually saw each other.",
    more: "So now it is not just McDo. It is a memory. An ordinary place became important because you were there."
  },
  {
    title: "Brown",
    short: "Your favorite and unique choice of color.",
    more: "At first it was just brown, but while making this, I started understanding it more because of you. There are so many warm and soft shades of it."
  },
  {
    title: "Sunsets",
    short: "Because they feel like the kind of calm you leave behind.",
    more: "Sunsets are soft, quiet, and comforting. They are never loud, but they still manage to stay with you."
  },
  {
    title: "Jaydi",
    short: "Your name deserves a place here too.",
    more: "Even your name feels soft in a way that suits you. It becomes more special because it belongs to you."
  },
  {
    title: "Movies",
    short: "You watch almost anything except horror.",
    more: "Scary faces stay in your head for days, so safe movie choices are comedy, romance, feel-good films, and comfort movies."
  },
  {
    title: "Food",
    short: "One thing about you is that you can eat almost anything.",
    more: "Rice, bread, noodles, pasta — go ka diyan sa lahat. The only real exception is vegetables."
  },
  {
    title: "Fries",
    short: "One of your safest food picks.",
    more: "Simple, reliable, and always a good choice. Birthday fries are absolutely valid."
  },
  {
    title: "Low Battery Mode",
    short: "When you are tired or drained, you get quieter.",
    more: "People might think you are annoyed, but most of the time you are just low battery. That is something worth understanding."
  },
  {
    title: "Staying In",
    short: "Because this feels the most you.",
    more: "You do not need grand plans all the time. Just sitting around and talking already sounds like a good time."
  },
  {
    title: "Talking With You",
    short: "Because even just chitchat feels enough with you.",
    more: "You do not need something extravagant to make time feel nice. Sometimes talking already makes a moment feel full."
  },
  {
    title: "Roblox",
    short: "Another one of the games that reminds me of you.",
    more: "Even if you do not play as much these days, it still feels connected to your interests."
  },
  {
    title: "Comfort",
    short: "You have your comfort picks for a reason.",
    more: "Matcha, cookies and cream, fries, safe movies, staying inside — all of them say something about the peace you naturally lean toward."
  }
];

const letters = [
  {
    title: "Open when you feel sad",
    message: "I know I can’t magically fix everything, but I hope this reminds you that you don’t have to carry everything alone. You are allowed to feel things. You are allowed to have bad days. And even then, you are still loved."
  },
  {
    title: "Open when you feel tired",
    message: "Rest. Please. You don’t have to keep proving that you’re strong. I already know you are."
  },
  {
    title: "Open when you miss me",
    message: "Same. That’s the whole message. I probably miss you too, but I’m trying to act normal about it."
  },
  {
    title: "Open when you feel alone",
    message: "You are not alone. Even from far away, I care. Even when I’m not beside you, I’m still rooting for you."
  },
  {
    title: "Open when you need a laugh",
    message: "This is your reminder that I am probably somewhere being stupid, and somehow you still tolerate me. That alone makes you strong."
  },
  {
    title: "Open when you forget you’re loved",
    message: "Then remember this: I made a whole website just to remind you. That should count as evidence."
  }
];

const pages = {
  access: renderAccessPage,
  cake: renderCakePage,
  home: renderHomePage,
  proud: renderProudPage,
  missions: renderMissionsPage,
  memories: renderMemoriesPage,
  letters: renderLettersPage,
  finalLetter: renderFinalLetterPage,
  last: renderLastPage
};

function loadSet(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function saveSet(key, setValue) {
  localStorage.setItem(key, JSON.stringify([...setValue]));
}

function loadSavedProgress() {
  const validMissionIds = new Set(missions.map(mission => mission.id));
  const validAchievementIds = new Set(achievementBadges.map(badge => badge.id));

  missionsCompleted = new Set(
    [...loadSet(STORAGE_KEYS.missions)].filter(id => validMissionIds.has(id))
  );

  achievementsUnlocked = new Set(
    [...loadSet(STORAGE_KEYS.achievements)].filter(id => validAchievementIds.has(id))
  );

  missionsSweetRewardShown = missionsCompleted.size === missions.length;
}

function renderPage(pageName, showReminder = true) {
  currentPage = pages[pageName] ? pageName : "access";
  app.innerHTML = pages[currentPage]();
  setUpPageEvents();

  if (currentPage === "access" || currentPage === "cake") {
    comfortBtn.classList.add("hidden");
    musicBtn.classList.add("hidden");
  } else {
    comfortBtn.classList.remove("hidden");
    musicBtn.classList.remove("hidden");
    updateMusicButtonText();

    if (showReminder && pageReminders[currentPage]) {
      showToast(pageReminders[currentPage].title, pageReminders[currentPage].message);
    }

    if (currentPage === "home" && !homeConfettiShown) {
      homeConfettiShown = true;

      setTimeout(() => {
        launchBirthdayConfetti();
      }, 450);
    }
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function getNav() {
  return `
    <div class="nav-bar">
      <div class="brand">Frostbite.exe</div>

      <div class="nav-links">
        <button type="button" data-page="home">Home</button>
        <button type="button" data-page="proud">Proud</button>
        <button type="button" data-page="missions">Missions</button>
        <button type="button" data-page="memories">Memories</button>
        <button type="button" data-page="letters">Open When</button>
        <button type="button" data-page="finalLetter">Final Letter</button>
        <button type="button" data-page="last">Last Page</button>
      </div>
    </div>
  `;
}

function renderAccessPage() {
  return `
    <div class="center-page">
      <div class="glass-card access-box">
        <h1>Frostbite</h1>

        <p class="subtitle">
          A birthday gazette comfort system made only for you.
        </p>

        <div class="status-box">
          <p><strong>User:</strong> ${HER_NAME}</p>
          <p><strong>Status:</strong> Birthday Girl</p>
          <p><strong>Security Level:</strong> Extremely Loved</p>
        </div>

        <label class="access-label" for="accessInput">Enter Access Code:</label>

        <input id="accessInput" type="password" placeholder="Enter code here" autocomplete="off" />

        <button id="unlockBtn" type="button">Unlock</button>

        <p id="accessMessage" class="small" style="margin-top: 18px;"></p>
      </div>
    </div>
  `;
}

function renderCakePage() {
  cakeCandlesOut = new Set();
  cakeSongStarted = false;

  const candles = Array.from({ length: TOTAL_CANDLES }, (_, index) => `
    <button
      type="button"
      class="candle"
      data-candle-id="${index}"
      aria-label="Blow out candle ${index + 1}"
    >
      <span class="flame"></span>
      <span class="wick"></span>
      <span class="candle-stick"></span>
    </button>
  `).join("");

  return `
    <div class="center-page cake-center-page">
      <section class="glass-card cake-card">
        <p class="vault-label">Birthday Ceremony</p>

        <h1>Make a Wish</h1>

        <p class="subtitle">
          Before the Birthday Gazette opens, blow out the candles first.
          Tap every flame to continue.
        </p>

        <div class="cake-stage" id="cakeStage">
          <div class="birthday-cake">
            <div class="candle-row">${candles}</div>

            <div class="cake-top">
              <div class="icing-drip drip-one"></div>
              <div class="icing-drip drip-two"></div>
              <div class="icing-drip drip-three"></div>
            </div>

            <div class="cake-layer cake-layer-one"><span></span><span></span><span></span></div>
            <div class="cake-layer cake-layer-two"><span></span><span></span><span></span></div>
            <div class="cake-layer cake-layer-three"><span></span><span></span><span></span></div>

            <div class="cake-plate"></div>
          </div>
        </div>

        <p class="cake-status" id="cakeStatus">0 / ${TOTAL_CANDLES} candles blown out</p>

        <p class="small cake-hint">
          The birthday song starts here. If the browser blocks it, tap a candle.
        </p>
      </section>
    </div>
  `;
}

function renderHomePage() {
  return `
    <main class="page newspaper-home-page">
      ${getNav()}

      <section class="newspaper-front-page glass-card">
        <div class="newspaper-topline">
          <span>This vintage edition was made for one birthday girl only</span>
          <span>Special Birthday Issue</span>
        </div>

        <header class="newspaper-main-header">
          <div class="newspaper-title-line"></div>
          <h1>The Birthday Gazette</h1>
          <div class="newspaper-title-line"></div>
        </header>

        <div class="newspaper-subheadline">
          <span></span>
          <h2>World News: Frostbite Edition</h2>
          <span></span>
        </div>

        <section class="newspaper-columns">
          <div class="paper-column">
            <article class="newspaper-story story-profile">
              <img src="img/img1.jpg" alt="Her portfolio feature">

              <button type="button" class="story-title" data-page="memories">
                Her Personal Portfolio
              </button>

              <h3>The Things That Feel Like Her</h3>

              <p>
                A feature collection of sunflowers, matcha, fries, sunsets, memories,
                and all the little details that somehow became connected to her.
              </p>

              <p>
                Readers are advised to click the headline above to open the full archive
                of things that remind the author of Frostbite.
              </p>

              <div class="mini-ad-card">
                <p class="mini-ad-label">Society Notice</p>
                <h4>Bread is Missing You</h4>
                <p>
                  Authorities confirm that someone is currently missing you badly and
                  recommends immediate affection.
                </p>
              </div>
            </article>

            <article class="newspaper-story story-proud">
              <img src="img/img3.jpg" alt="Achievement archive feature">

              <button type="button" class="story-title" data-page="proud">
                Proud Archive Opens
              </button>

              <h3>Badges Found Inside Birthday File</h3>

              <p>
                Several hidden badges have been discovered, each one honoring quiet effort,
                kindness, rest, survival, and simply existing.
              </p>

              <p>
                Experts state that these recognitions are not for grand performance alone,
                but for the smaller victories that usually pass unnoticed.
              </p>
            </article>

            <article class="newspaper-story story-missions">
              <img src="img/img4.jpg" alt="Birthday missions feature">

              <button type="button" class="story-title" data-page="missions">
                Birthday Missions Announced
              </button>

              <h3>Happiness Meter Begins Counting</h3>

              <p>
                A gentle mission board has officially opened. Tasks include eating something nice,
                accepting greetings, making a wish, and letting the day be about her.
              </p>

              <div class="mini-ad-card">
                <p class="mini-ad-label">Birthday Tip</p>
                <h4>Fries Recommended</h4>
                <p>
                  Culinary experts continue to strongly recommend fries as one of the
                  safest and most effective happiness boosters available.
                </p>
              </div>
            </article>
          </div>

          <div class="paper-column center-column">
            <article class="newspaper-story story-main">
              <img src="img/img2.jpg" alt="Final birthday letter feature">

              <p class="story-kicker">Front Page Report</p>

              <button type="button" class="story-title main-story-title" data-page="finalLetter">
                Final Birthday Letter Released Today
              </button>

              <p>
                In a heartfelt special edition, the author releases the most sincere article
                of the entire Birthday Gazette. Sources confirm that the letter contains
                appreciation, pride, comfort, and several emotional statements that may be
                dangerous to read without preparing feelings first.
              </p>

              <p>
                Early readers report that the article was written with unusual levels of care,
                softness, and honesty. It gathers the kind of words that are usually difficult
                to say directly, placing them carefully into one final birthday message meant
                to remind the birthday girl that she is loved, seen, and deeply appreciated.
              </p>

              <p>
                The letter also includes reports of quiet pride — not only for major achievements,
                but for the smaller battles, the tired days, the effort no one noticed,
                and the simple fact that she continued to exist through everything.
              </p>

              <p>
                This article is recommended near the end of the visit, when the reader is ready
                for the most emotional section of the issue. However, the headline remains open
                for any brave reader willing to proceed early and face the full sincerity
                of the Birthday Gazette.
              </p>

              <div class="story-ad-grid">
                <div class="story-ad-box">
                  <p class="ad-kicker">Personal Ad</p>
                  <h4>Certified Birthday Girl</h4>
                  <p>
                    Official records show that today belongs to Frostbite and that she is
                    entitled to softness, attention, and at least one sweet treat.
                  </p>
                </div>

                <div class="story-ad-box">
                  <p class="ad-kicker">Public Advisory</p>
                  <h4>Handle With Care</h4>
                  <p>
                    Readers are advised to approach the birthday girl with kindness, patience,
                    and preferably snacks.
                  </p>
                </div>

                <div class="story-ad-box">
                  <p class="ad-kicker">Special Bulletin</p>
                  <h4>Missing You Hours</h4>
                  <p>
                    Bread has reportedly entered another period of missing you and asks the public
                    to remain understanding during this emotional development.
                  </p>
                </div>

                <div class="story-ad-box">
                  <p class="ad-kicker">Fine Print</p>
                  <h4>Emotional Risk Ahead</h4>
                  <p>
                    Proceeding to the final letter may result in smiling, blushing,
                    or being reminded that you are very loved.
                  </p>
                </div>
              </div>
            </article>

            <article class="newspaper-story story-letters">
              <img src="img/img5.jpg" alt="Open when letters feature">

              <button type="button" class="story-title" data-page="letters">
                Comfort Notes Found in Jar
              </button>

              <h3>Open When Letters Available</h3>

              <p>
                A jar of letters has been recovered for sad days, tired moments, loneliness,
                missing someone, needing a laugh, and forgetting she is loved.
              </p>

              <p>
                Investigators say the collection appears designed specifically for soft reminders,
                comfort, reassurance, and moments when the reader simply needs something gentle.
              </p>

              <div class="mini-ad-card">
                <p class="mini-ad-label">Comfort Listing</p>
                <h4>Softness for Sale</h4>
                <p>
                  Includes matcha, quiet company, reassuring words, and zero pressure to explain.
                </p>
              </div>
            </article>
          </div>

          <div class="paper-column">
            <article class="newspaper-story story-dark">
              <p class="story-kicker light">Breaking</p>

              <button type="button" class="story-title dark-title" data-page="last">
                Final Question Shocks Website
              </button>

              <img src="img/img6.jpg" alt="Final question feature" class="dark-story-img">

              <p>
                A final test has appeared inside the system, and reports say it may be the most
                serious investigation in the entire Birthday Gazette.
              </p>

              <p>
                According to system records, the birthday girl is loved, appreciated, and very much
                worth celebrating. Any attempt to deny this information will be treated as suspicious
                behavior by the website.
              </p>

              <p>
                The “No” button is reportedly unstable and may run away from the reader.
                Experts believe this is not a glitch, but an intentional security feature.
              </p>

              <p>
                Visitors are advised to proceed carefully, answer honestly, and accept the evidence:
                she is loved more than she probably realizes.
              </p>

              <div class="dark-mini-stack">
                <div class="dark-mini-ad">
                  <p class="ad-kicker light">Urgent Notice</p>
                  <h4>Truth Required</h4>
                  <p>False claims about being unloved will not be accepted by the system.</p>
                </div>

                <div class="dark-mini-ad">
                  <p class="ad-kicker light">Late Edition</p>
                  <h4>Bread’s Report</h4>
                  <p>Sources confirm that Bread still misses you and shows no signs of recovery.</p>
                </div>

                <div class="dark-mini-ad">
                  <p class="ad-kicker light">Reader Warning</p>
                  <h4>No Button Unstable</h4>
                  <p>The negative response option may attempt to flee when approached.</p>
                </div>
              </div>
            </article>
          </div>
        </section>
      </section>
    </main>
  `;
}

function renderProudPage() {
  const unlockedCount = achievementsUnlocked.size;
  const totalBadges = achievementBadges.length;
  const isComplete = unlockedCount === totalBadges;

  return `
    <main class="page">
      ${getNav()}

      <section class="glass-card hero">
        <h1>Achievement File</h1>
        <p class="subtitle">
          These are not tasks you still need to earn. These are proof of things you already did.
          Tap each badge to unlock it.
        </p>
      </section>

      <section class="glass-card achievement-vault">
        <div class="vault-header">
          <div>
            <p class="vault-label">Frost Archive</p>
            <h2>Things I’m Proud of You For</h2>
            <p class="vault-subtext">
              Progress:
              <strong id="achievementProgress">${unlockedCount} / ${totalBadges} badges unlocked</strong>
            </p>
          </div>

          <div class="vault-status ${isComplete ? "complete" : ""}" id="achievementStatus">
            ${isComplete ? "Complete" : "Locked Files"}
          </div>
        </div>

        <div class="achievement-progress-shell">
          <div
            class="achievement-progress-fill"
            id="achievementProgressFill"
            style="width: ${(unlockedCount / totalBadges) * 100}%;">
          </div>
        </div>

        <div class="badge-grid">
          ${achievementBadges.map(badge => {
            const unlocked = achievementsUnlocked.has(badge.id);

            return `
              <button
                type="button"
                class="frost-badge ${unlocked ? "unlocked" : ""}"
                data-achievement-id="${badge.id}"
              >
                <div class="badge-medal">
                  <span>${unlocked ? badge.icon : "🔒"}</span>
                </div>

                <p class="badge-mini">${unlocked ? "Unlocked" : "Locked"}</p>
                <h3>${badge.title}</h3>
                <p class="badge-desc">${unlocked ? "Tap again to reread" : "Tap to unlock this badge"}</p>
              </button>
            `;
          }).join("")}
        </div>

        <div
          class="final-achievement-box"
          id="finalAchievement"
          style="display: ${isComplete ? "block" : "none"};"
        >
          <div class="final-trophy">🏆</div>
          <p class="vault-label">Final Badge</p>
          <h2>One Very Proud Me</h2>
          <p>
            You collected every badge. Final result: I’m proud of you.
            Not just for the big things, but for the quiet things too.
          </p>
        </div>
      </section>
    </main>
  `;
}

function renderMissionsPage() {
  const completedCount = missionsCompleted.size;
  const totalMissions = missions.length;
  const percentComplete = Math.round((completedCount / totalMissions) * 100);
  const isComplete = completedCount === totalMissions;

  return `
    <main class="page">
      ${getNav()}

      <section class="glass-card hero">
        <p class="vault-label">Happiness Board</p>
        <h1>Birthday Missions</h1>
        <p class="subtitle">Small birthday actions, a brighter meter, and one sweet reward at the end.</p>
      </section>

      <section class="mission-workspace">
        <div class="mission-list-panel glass-card">
          <p class="vault-label">Today’s Tasks</p>
          <h2>Do these gently, one by one</h2>

          <div class="mission-list">
            ${missions.map(mission => `
              <div class="mission-item ${missionsCompleted.has(mission.id) ? "done" : ""}">
                <input
                  type="checkbox"
                  id="${mission.id}"
                  data-mission-id="${mission.id}"
                  ${missionsCompleted.has(mission.id) ? "checked" : ""}
                />

                <label for="${mission.id}">${mission.text}</label>
              </div>
            `).join("")}
          </div>
        </div>

        <aside class="happiness-panel glass-card">
          <p class="vault-label">Happiness Meter</p>
          <h2>Birthday Glow</h2>

          <p class="happiness-value" id="missionHappinessValue">${percentComplete}% happy</p>

          <div class="happiness-meter-shell" aria-hidden="true">
            <div
              class="happiness-meter-fill"
              id="missionHappinessFill"
              style="height: ${percentComplete}%;">
            </div>
          </div>

          <p class="happiness-caption" id="missionHappinessCaption">
            ${completedCount} of ${totalMissions} missions completed.
          </p>

          <div class="sweet-reward-box ${isComplete ? "show" : ""}" id="missionSweetRewardBox">
            <p class="vault-label">Sweet Reward</p>
            <h3>Birthday dessert break unlocked</h3>
            <p>
              You finished everything. The sweet part is simple: you are allowed to rest,
              enjoy something nice, and let today be about you without guilt.
            </p>
          </div>
        </aside>
      </section>
    </main>
  `;
}

function renderMemoriesPage() {
  return `
    <main class="page">
      ${getNav()}

      <section class="glass-card hero">
        <p class="vault-label">Personal Portfolio</p>
        <h1>Her Portfolio</h1>
        <p class="subtitle">
          A small collection of the things she likes, the details that feel like her,
          and the little reminders that make her easy to remember.
        </p>
      </section>

      <section class="memory-grid">
        ${memories.map(memory => `
          <div class="memory-card">
            <h3>${memory.title}</h3>
            <p>${memory.short}</p>
            <p class="more-text">${memory.more}</p>
          </div>
        `).join("")}
      </section>
    </main>
  `;
}

function renderLettersPage() {
  return `
    <main class="page">
      ${getNav()}

      <section class="glass-card hero">
        <h1>Open When You Need This</h1>
        <p class="subtitle">A little jar of notes for the moments when you need something soft.</p>
      </section>

      <section class="glass-card jar-page">
        <h2>The Note Jar</h2>
        <p class="subtitle jar-intro">Tap a button and a note will come out of the jar.</p>

        <div class="jar-area">
          <div class="jar-wrapper">
            <div class="jar-note-paper" id="jarNotePaper">
              <div class="jar-note-header">
                <span id="jarNoteTitle">Open when...</span>
                <button type="button" class="jar-close-btn" id="jarCloseBtn">×</button>
              </div>

              <p id="jarNoteText"></p>
            </div>

            <div class="jar">
              <div class="jar-lid"></div>
              <div class="jar-neck"></div>

              <div class="jar-body">
                <div class="paper paper1"></div>
                <div class="paper paper2"></div>
                <div class="paper paper3"></div>
                <div class="paper paper4"></div>
                <div class="paper paper5"></div>
                <div class="paper paper6"></div>
              </div>
            </div>
          </div>

          <div class="jar-buttons">
            ${letters.map((letter, index) => `
              <button type="button" class="jar-note-btn" data-letter-index="${index}">
                ${letter.title}
              </button>
            `).join("")}
          </div>
        </div>
      </section>
    </main>
  `;
}

function renderFinalLetterPage() {
  return `
    <main class="page">
      ${getNav()}

      <section class="glass-card hero news-masthead">
        <div class="breaking-banner">Breaking News</div>
        <p class="newspaper-edition">Birthday Gazette Special Edition</p>
        <h1>Final Birthday File</h1>
        <p class="subtitle">Front page report: read this last.</p>
      </section>

      <section class="glass-card news-article">
        <div class="news-meta">
          <span>By: Someone who cares too much</span>
          <span>Dateline: Today</span>
          <span>Section: Personal</span>
        </div>

        <p class="final-letter">Happy birthday, Frostbite, my mowm, my safe place kahit online lang.

I hope you enjoyed exploring the website na ginawa ko para sayo. Alam kong hindi siya perfect, alam kong may mga parts na pwede pang ayusin, and maybe compared sa ibang gifts, simple lang siya. Pero I hope habang tinitignan mo siya, naramdaman mo kahit papaano kung gaano ko siya pinag-isipan. Every page, every detail, every little thing I added there was my way of saying na I appreciate you. Hindi lang siya basta website. Para sakin, it was a way to put my feelings somewhere, lalo na kasi minsan hirap ako sabihin lahat nang diretso.

I know I’m not always the best with words. May moments naman ako na bigla akong nagiging sweet or poetic, sure, pero kapag yung totoong heartfelt messages na talaga, I get unsure. Iniisip ko kung tama ba yung pagkakasabi ko, kung too much ba, kung kulang ba, kung gets mo ba yung gusto kong iparating. Pero for your birthday, I want to try my best. Kasi you deserve words that feel warm. You deserve a message that reminds you how much you matter, not just today, but every day.

I want you to know na you are very, very special to me.

I have friends. I have people I trust. I have my ride-or-die people, yung mga nandyan na sa buhay ko for a long time. Pero iba ka. Hindi ko alam paano siya ie-explain nang maayos, pero iba yung place mo sa buhay ko. We literally met on TikTok, of all places, and somehow, because of random circumstances, random conversations, late-night talks, rants, jokes, and small moments na hindi naman natin alam magiging important pala, naging close tayo.

Ang funny isipin minsan kasi ang random ng simula. Like, sa dami ng tao online, sa dami ng pwedeng madaanan, ikaw pa yung naging ganito kaimportante sakin. You were just someone I met online at first, pero ngayon, you became one of the people I genuinely look for. You became my comfort person online. Yung tao na gusto kong kausapin kapag ang dami kong iniisip. Yung tao na gusto kong pagkwentuhan kahit nonsense lang. Yung tao na I can spend time with kahit technically wala naman tayong ginagawa.

And honestly, that means more to me than I can properly say.

You met me in one of my most real versions. Hindi yung version na kailangan laging composed, seryoso, matino, or responsible. Hindi yung version na maraming expectations sa sarili. Hindi yung version na parang laging kailangan kayanin lahat. You met the version of me na mas magulo, mas carefree, mas stupid, mas clingy, mas madaldal, mas dramatic, and honestly, mas ako.

And not a lot of people get to see that version.

Kasi sa totoo lang, I know I can be rigid. I know I have a lot of expectations for myself. I know na minsan parang ang layo ko na sa version ng sarili ko na nakilala mo noon. Life does that. Responsibilities, pressure, problems, and everything else can make a person change. Minsan I feel like ibang tao na ako compared sa kung paano mo ako unang nakilala. Mas guarded, mas pagod, mas cautious, mas sanay magdala ng bigat mag-isa.

Pero with you, somehow, hindi ko kailangan laging maging ganun.

With you, I can just be.

I can be random. I can be sabog. I can be OA. I can rant about something small like it’s the end of the world. I can talk and talk hanggang sa hindi ko na namamalayan na ang haba na pala. I can joke, be dramatic, be soft, be stupid, and still feel like you understand me. Hindi ko kailangan i-explain lahat perfectly. Hindi ko kailangan laging ayusin sarili ko bago ako lumapit sayo. You made me feel na okay lang ako as I am.

And that’s something I really treasure.

You gave me a space where I don’t feel like I have to perform. I don’t have to act like I’m always okay. I don’t have to pretend na hindi ako affected, or na hindi ako tired, or na kaya ko lahat mag-isa. With you, I feel like I can breathe a little easier. Kahit online lang, kahit through chats lang, kahit minsan magkaiba tayo ng ginagawa, your presence is comforting.

You became my person when I want to rant. You became the person I want to update kahit wala namang big thing na nangyari. You became someone I can spend hours with, kahit sometimes we’re just doing our own things. Yung tipong kahit may ginagawa tayo separately, okay lang, kasi comforting na alam kong nandyan ka. That kind of presence is rare. Yung hindi kailangan pilitin, hindi kailangan laging may ganap, pero warm pa rin.

I also want to thank you for helping me sa mga bagay na nahihirapan ako. And I don’t mean help na kailangan laging big or obvious. Sometimes, emotional help is already everything. Sometimes, having someone listen to you, understand you, and stay while you’re struggling is more than enough. You did that for me so many times, probably more than you realize.

You listened when I had so much to say. You stayed when I was frustrated. You comforted me when I didn’t know how to comfort myself. You gave me words when I needed them. You made me feel like my feelings weren’t too much, like I wasn’t being dramatic for feeling things deeply. And for someone like me, that matters a lot.

And the fact na you were willing to pick a fight just to defend me? You have no idea kung gaano ako natouch nun. Maybe for you, normal lang yun. Maybe it was just instinct because you care. Pero sakin, it meant so much. It reminded me na may tao pala talaga sa corner ko. May taong willing magsalita for me. May taong hindi lang basta nagsasabing nandyan sila, but actually proves it when it matters.

That stayed with me.

You understand me better than most people do. Not perfectly, syempre, kasi no one can understand someone completely all the time. Pero you understand a lot. You understand the way I talk, the way I overthink, the way I care, the way I hide things behind jokes, the way I get dramatic kapag attached ako, and the way I sometimes say things in a stupid way kahit ang sincere naman talaga ng meaning. You understand parts of me na hindi ko lagi kayang ipaliwanag properly.

Kaya maybe that’s why you became so comforting to me.

You always thank me for giving you comforting words, pero I hope you know na I’m grateful for your words too. I’m grateful for the way you comfort me. I’m grateful sa patience mo sakin. I’m grateful sa pakikinig mo, sa pag-intindi mo, sa pag-stay mo, sa pagbigay mo ng warmth kahit online lang. I’m grateful for the late-night talks na minsan umaabot na hanggang umaga. I’m grateful for the random kwentos, the rants, the jokes, the quiet moments, and even the moments na wala naman masyadong nangyayari pero somehow masaya pa rin.

I’m grateful that I met you.

You are not just someone I met on TikTok. You are not just an online friend. You became someone I genuinely care about. Someone whose presence makes things feel lighter. Someone whose happiness matters to me. Someone I want to protect in the ways I can. Someone I want to remind over and over again na she is loved, appreciated, and never as ordinary as she thinks she is.

So on your birthday, I hope you know how proud I am of you. Proud ako sa kung sino ka. Proud ako sa way mo mag-care. Proud ako sa way mo magpatuloy kahit may days na mabigat. Proud ako sa softness mo, sa humor mo, sa effort mo, and sa heart mo. You deserve to be celebrated not just because it’s your birthday, but because you are you.

I hope this year gives you more gentle days. Yung days na hindi mo kailangan maging strong all the time. Yung days na may peace, comfort, and reasons to smile. I hope you get the same warmth that you give to other people. I hope you get reminded na hindi ka hard to love. Hindi ka too much. Hindi ka burden. You are someone worth choosing, worth staying for, worth appreciating, and worth loving properly.

Thank you for being my Frostbite. Thank you for being my mowm. Thank you for being my safe place kahit online lang. Thank you for being my late-night rant buddy, my comfort person, my kausap sa mga random na bagay, and one of the people who make life feel less heavy. Thank you for letting me be myself around you. Thank you for knowing this weird, chaotic, soft version of me and still staying.

I’m really, really glad I met you.

Happy birthday, Frostbite. I hope today reminds you how loved you are. I hope the website made you smile, even just a little. I hope this message reaches you the way I mean it, even if my words still don’t feel enough.

You mean a lot to me.

I appreciate you so much, and I love you lots.</p>

        <div class="center-actions">
          <button type="button" class="secondary-btn" data-page="last">
            Continue to Final Test
          </button>
        </div>
      </section>
    </main>
  `;
}

function renderLastPage() {
  runawayAttempts = 0;

  return `
    <main class="page">
      ${getNav()}

      <section class="glass-card last-page-box" id="lastPageBox">
        <h1>One Last Thing Before You Go</h1>

        <p class="subtitle">
          Before you leave, the system has one final question.
        </p>

        <div class="last-question">
          Do you accept that you are loved?
        </div>

        <div class="last-buttons" id="lastButtons">
          <button type="button" id="acceptLoveBtn">
            Yes, I accept
          </button>

          <button type="button" id="runawayBtn" class="secondary-btn">
            No, I am not loved
          </button>
        </div>
      </section>
    </main>
  `;
}

function setUpPageEvents() {
  document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => {
      renderPage(button.dataset.page);
    });
  });

  const unlockBtn = document.getElementById("unlockBtn");

  if (unlockBtn) {
    unlockBtn.addEventListener("click", checkAccess);
  }

  document.querySelectorAll(".candle").forEach(candle => {
    candle.addEventListener("click", event => {
      blowOutCandle(candle, event);
    });
  });

  document.querySelectorAll(".frost-badge").forEach(button => {
    button.addEventListener("click", event => {
      unlockAchievement(button, event);
    });
  });

  document.querySelectorAll(".memory-card").forEach(card => {
    card.addEventListener("click", event => {
      card.classList.toggle("open");
      createFloatingText(event, "+1 love point");
    });
  });

  document.querySelectorAll(".mission-item input").forEach(checkbox => {
    checkbox.addEventListener("change", event => {
      toggleMission(checkbox, event);
    });
  });

  document.querySelectorAll(".jar-note-btn").forEach(button => {
    button.addEventListener("click", event => {
      const index = Number(button.dataset.letterIndex);
      openJarNote(index, event);
    });
  });

  const jarCloseBtn = document.getElementById("jarCloseBtn");

  if (jarCloseBtn) {
    jarCloseBtn.addEventListener("click", closeJarNote);
  }

  const acceptLoveBtn = document.getElementById("acceptLoveBtn");

  if (acceptLoveBtn) {
    acceptLoveBtn.addEventListener("click", acceptLove);
  }

  const runawayBtn = document.getElementById("runawayBtn");

  if (runawayBtn) {
    runawayBtn.addEventListener("pointerenter", moveRunawayButton);

    runawayBtn.addEventListener("pointerdown", event => {
      event.preventDefault();
      moveRunawayButton(event);
    });

    runawayBtn.addEventListener("click", event => {
      event.preventDefault();

      showModal(
        "ERROR 404",
        "Proof that you are unloved was not found.\n\nSystem correction:\nYou are loved. Very much."
      );

      createFloatingText(event, "+1 love point");
    });
  }

  updateMissionProgress();
  updateAchievementProgress();
}

function checkAccess(event) {
  const input = document.getElementById("accessInput");
  const message = document.getElementById("accessMessage");

  if (!input || !message) return;

  const value = input.value.trim().toLowerCase();

  if (ACCESS_CODES.includes(value)) {
    message.innerText = "ACCESS GRANTED. Preparing birthday cake...";
    createFloatingText(event, "+1 access granted");

    setTimeout(() => {
      renderPage("cake", false);
      startCakeSong();
    }, 700);
  } else {
    message.innerText = "ACCESS DENIED. Hint: It’s something only you would know.";
  }
}

function startCakeSong() {
  birthdayAudio.pause();

  if (cakeSongStarted && !cakeAudio.paused) return;

  cakeSongStarted = true;
  cakeAudio.currentTime = 0;

  cakeAudio.play().catch(error => {
    console.log("Cake song could not start yet:", error);
    cakeSongStarted = false;
  });
}

function blowOutCandle(candle, event) {
  if (!candle || candle.classList.contains("out")) return;

  startCakeSong();

  const candleId = candle.dataset.candleId;

  candle.classList.add("out");
  cakeCandlesOut.add(candleId);

  createFloatingText(event, "wish sent");

  updateCakeProgress();

  if (cakeCandlesOut.size === TOTAL_CANDLES) {
    setTimeout(() => {
      finishCakeCeremony();
    }, 1200);
  }
}

function updateCakeProgress() {
  const cakeStatus = document.getElementById("cakeStatus");

  if (!cakeStatus) return;

  cakeStatus.innerText = `${cakeCandlesOut.size} / ${TOTAL_CANDLES} candles blown out`;

  if (cakeCandlesOut.size === TOTAL_CANDLES) {
    cakeStatus.innerText = "All candles are out. Loading the Birthday Gazette...";
  }
}

function finishCakeCeremony() {
  cakeAudio.pause();
  cakeAudio.currentTime = 0;
  cakeSongStarted = false;

  startBirthdayMusic();
  renderPage("home", true);
}

function unlockAchievement(button, event) {
  const badgeId = button.dataset.achievementId;
  const badge = achievementBadges.find(item => item.id === badgeId);

  if (!badge) return;

  const wasAlreadyUnlocked = achievementsUnlocked.has(badgeId);

  achievementsUnlocked.add(badgeId);
  saveSet(STORAGE_KEYS.achievements, achievementsUnlocked);

  button.classList.add("unlocked");

  const medal = button.querySelector(".badge-medal span");
  const mini = button.querySelector(".badge-mini");
  const desc = button.querySelector(".badge-desc");

  if (medal) medal.innerText = badge.icon;
  if (mini) mini.innerText = "Unlocked";
  if (desc) desc.innerText = "Tap again to reread";

  showModal(`Achievement Unlocked: ${badge.title}`, badge.message);
  createFloatingText(event, "+1 proud badge");
  updateAchievementProgress();

  if (!wasAlreadyUnlocked && achievementsUnlocked.size === achievementBadges.length) {
    setTimeout(() => {
      showModal(
        "Final Achievement Unlocked",
        "One Very Proud Me.\n\nYou collected every badge. I’m proud of you, not just for the big things, but for the quiet things too."
      );
    }, 500);
  }
}

function updateAchievementProgress() {
  const progress = document.getElementById("achievementProgress");
  const progressFill = document.getElementById("achievementProgressFill");
  const finalAchievement = document.getElementById("finalAchievement");
  const achievementStatus = document.getElementById("achievementStatus");

  const unlockedCount = achievementsUnlocked.size;
  const totalBadges = achievementBadges.length;
  const percent = totalBadges > 0 ? (unlockedCount / totalBadges) * 100 : 0;
  const isComplete = unlockedCount === totalBadges;

  if (progress) {
    progress.innerText = `${unlockedCount} / ${totalBadges} badges unlocked`;
  }

  if (progressFill) {
    progressFill.style.width = `${percent}%`;
  }

  if (achievementStatus) {
    achievementStatus.innerText = isComplete ? "Complete" : "Locked Files";
    achievementStatus.classList.toggle("complete", isComplete);
  }

  if (finalAchievement) {
    finalAchievement.style.display = isComplete ? "block" : "none";
  }
}

function toggleMission(checkbox, event) {
  const missionId = checkbox.dataset.missionId;
  const mission = missions.find(item => item.id === missionId);
  const parent = checkbox.closest(".mission-item");

  if (!mission) return;

  if (checkbox.checked) {
    missionsCompleted.add(missionId);

    if (parent) {
      parent.classList.add("done");
    }

    showModal("Mission Complete", mission.popup);
    createFloatingText(event, "+1 birthday happiness");
  } else {
    missionsCompleted.delete(missionId);

    if (parent) {
      parent.classList.remove("done");
    }
  }

  saveSet(STORAGE_KEYS.missions, missionsCompleted);
  updateMissionProgress(event);
}

function updateMissionProgress(event) {
  const happinessValue = document.getElementById("missionHappinessValue");
  const happinessFill = document.getElementById("missionHappinessFill");
  const happinessCaption = document.getElementById("missionHappinessCaption");
  const sweetRewardBox = document.getElementById("missionSweetRewardBox");

  const completedCount = missionsCompleted.size;
  const totalMissions = missions.length;
  const percentComplete = totalMissions > 0
    ? Math.round((completedCount / totalMissions) * 100)
    : 0;

  const isComplete = completedCount === totalMissions;

  if (happinessValue) {
    happinessValue.innerText = `${percentComplete}% happy`;
  }

  if (happinessFill) {
    happinessFill.style.height = `${percentComplete}%`;
  }

  if (happinessCaption) {
    happinessCaption.innerText = `${completedCount} of ${totalMissions} missions completed.`;
  }

  if (sweetRewardBox) {
    sweetRewardBox.classList.toggle("show", isComplete);
  }

  if (currentPage === "missions" && event && isComplete && !missionsSweetRewardShown) {
    missionsSweetRewardShown = true;

    setTimeout(() => {
      showModal(
        "Sweet Reward Unlocked",
        "You finished every mission.\n\nSweet thing unlocked: a birthday dessert break, zero guilt, and permission to enjoy the rest of today like it belongs to you."
      );
    }, 300);
  }

  if (!isComplete) {
    missionsSweetRewardShown = false;
  }
}

function openJarNote(index, event) {
  const letter = letters[index];
  const notePaper = document.getElementById("jarNotePaper");
  const noteTitle = document.getElementById("jarNoteTitle");
  const noteText = document.getElementById("jarNoteText");

  if (!letter || !notePaper || !noteTitle || !noteText) return;

  noteTitle.innerText = letter.title;
  noteText.innerText = letter.message;
  notePaper.classList.add("show");

  createFloatingText(event, "+1 comfort point");
}

function closeJarNote() {
  const notePaper = document.getElementById("jarNotePaper");

  if (!notePaper) return;

  notePaper.classList.remove("show");
}

function startBirthdayMusic() {
  if (musicStarted) return;

  musicStarted = true;
  currentSongIndex = 0;
  birthdayAudio.src = SONG_PATHS[currentSongIndex];

  birthdayAudio.play()
    .then(updateMusicButtonText)
    .catch(error => {
      console.log("Music could not start yet:", error);
      musicStarted = false;
      updateMusicButtonText();
    });
}

function toggleMusic() {
  if (!musicStarted) {
    musicStarted = true;
    birthdayAudio.src = SONG_PATHS[currentSongIndex];
  }

  if (birthdayAudio.paused) {
    birthdayAudio.play()
      .then(updateMusicButtonText)
      .catch(error => {
        console.log("Music play blocked:", error);
        showToast("Music blocked", "Tap the music button again if the browser blocked autoplay.");
        updateMusicButtonText();
      });
  } else {
    birthdayAudio.pause();
    updateMusicButtonText();
  }
}

function updateMusicButtonText() {
  if (!musicBtn) return;

  musicBtn.innerText = birthdayAudio.paused ? "Play Music" : "Pause Music";
}

birthdayAudio.addEventListener("ended", () => {
  currentSongIndex++;

  if (currentSongIndex >= SONG_PATHS.length) {
    currentSongIndex = 0;
  }

  birthdayAudio.src = SONG_PATHS[currentSongIndex];

  birthdayAudio.play()
    .then(updateMusicButtonText)
    .catch(error => {
      console.log("Next song could not play:", error);
      updateMusicButtonText();
    });
});

function showToast(title, message) {
  const toastContainer = document.getElementById("toastContainer");

  if (!toastContainer) return;

  const toast = document.createElement("div");
  toast.className = "toast";

  toast.innerHTML = `
    <strong>${title}</strong>
    <p>${message}</p>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-20px)";
    toast.style.transition = "0.23s ease-in-out";

    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 5000);
}

function showModal(title, message) {
  modalTitle.innerText = title;
  modalMessage.innerText = message;
  modalBackdrop.classList.add("show");
}

function closeModal() {
  modalBackdrop.classList.remove("show");
}

function emergencyComfort(event) {
  const comfort = emergencyComfortMessages[
    comfortMessageIndex % emergencyComfortMessages.length
  ];

  comfortMessageIndex++;

  showModal(comfort.title, comfort.message);
  createFloatingText(event, "+1 comfort point");
}

function launchBirthdayConfetti() {
  const burst = document.createElement("div");
  const colors = ["#fff8df", "#f7ecd4", "#d8bd87", "#c29b58", "#b28755", "#8d3527"];

  burst.className = "confetti-burst";

  for (let index = 0; index < 90; index++) {
    const piece = document.createElement("span");

    piece.className = "confetti-piece";
    piece.style.setProperty("--x", `${Math.random() * 100}vw`);
    piece.style.setProperty("--drift", `${Math.random() * 260 - 130}px`);
    piece.style.setProperty("--duration", `${2.4 + Math.random() * 1.8}s`);
    piece.style.setProperty("--delay", `${Math.random() * 0.35}s`);
    piece.style.setProperty("--rotation", `${Math.random() * 360}deg`);
    piece.style.setProperty("--spin", `${720 + Math.random() * 720}deg`);
    piece.style.setProperty("--scale", `${0.7 + Math.random() * 0.8}`);
    piece.style.setProperty("--confetti-color", colors[Math.floor(Math.random() * colors.length)]);

    if (index % 4 === 0) {
      piece.classList.add("round-confetti");
    }

    burst.appendChild(piece);
  }

  document.body.appendChild(burst);

  setTimeout(() => {
    burst.remove();
  }, 5200);
}

function createFloatingText(event, text) {
  const floating = document.createElement("div");

  floating.className = "floating-heart";
  floating.innerText = text || "+1 love point";

  const x = event && event.clientX ? event.clientX : window.innerWidth / 2;
  const y = event && event.clientY ? event.clientY : window.innerHeight / 2;

  floating.style.left = `${x}px`;
  floating.style.top = `${y}px`;

  document.body.appendChild(floating);

  setTimeout(() => {
    floating.remove();
  }, 1300);
}

function acceptLove(event) {
  showModal(
    "Acceptance confirmed.",
    "You are loved.\nYou are appreciated.\nI’m proud of you.\nAnd I’m really glad you exist.\n\nBirthday file complete.\n\nLove status: Active.\nProud status: Very active.\nComfort status: Always available."
  );

  createFloatingText(event, "+1 love accepted");
}

function moveRunawayButton(event) {
  if (currentPage !== "last") return;

  const runawayBtn = document.getElementById("runawayBtn");
  const container = document.getElementById("lastButtons");

  if (!runawayBtn || !container) return;

  runawayBtn.classList.add("runaway-active");

  const containerRect = container.getBoundingClientRect();
  const buttonRect = runawayBtn.getBoundingClientRect();

  const maxX = Math.max(10, containerRect.width - buttonRect.width - 10);
  const maxY = Math.max(10, containerRect.height - buttonRect.height - 10);

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  runawayBtn.style.left = `${randomX}px`;
  runawayBtn.style.top = `${randomY}px`;

  runawayAttempts++;

  if (runawayAttempts === 5) {
    showModal(
      "The system refuses to accept this answer.",
      "You are loved. Please stop trying to lie to the website."
    );
  }

  if (runawayAttempts === 10) {
    showModal(
      "Still denied.",
      "You are loved. This is not up for debate."
    );
  }

  if (event) {
    createFloatingText(event, "Denied");
  }
}

function watchRunawayDistance(event) {
  if (currentPage !== "last") return;

  const runawayBtn = document.getElementById("runawayBtn");

  if (!runawayBtn) return;

  const rect = runawayBtn.getBoundingClientRect();

  const buttonCenterX = rect.left + rect.width / 2;
  const buttonCenterY = rect.top + rect.height / 2;

  const distance = Math.hypot(
    event.clientX - buttonCenterX,
    event.clientY - buttonCenterY
  );

  if (distance < 85) {
    moveRunawayButton(event);
  }
}

comfortBtn.addEventListener("click", emergencyComfort);
musicBtn.addEventListener("click", toggleMusic);

modalCloseBtn.addEventListener("click", closeModal);

modalBackdrop.addEventListener("click", event => {
  if (event.target === modalBackdrop) {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (currentPage === "access" && event.key === "Enter") {
    checkAccess(event);
  }

  if (event.key === "Escape") {
    closeModal();
  }
});

document.addEventListener("pointermove", watchRunawayDistance);

loadSavedProgress();
renderPage("access", false);