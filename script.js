let currentLanguage = "en";


const languageSwitch = document.getElementById("languageSwitch");
const homeScreen = document.getElementById("homeScreen");
const sectionScreen = document.getElementById("sectionScreen");
const sectionTitle = document.getElementById("sectionTitle");
const backHome = document.getElementById("backHome");

const portals = document.querySelectorAll(".portal");
const followedAccounts = new Set();

document.addEventListener("click", event => {
    const followButton = event.target.closest("[data-follow]");
    if (!followButton) return;

    const account = followButton.dataset.follow;
    if (!account) return;

    if (followedAccounts.has(account)) {
        followedAccounts.delete(account);
    } else {
        followedAccounts.add(account);
    }

    const isFollowing = followedAccounts.has(account);

    document.querySelectorAll(`[data-follow="${account}"]`)
        .forEach(button => {
            button.textContent = isFollowing ? "Following" : "Follow";
            button.classList.toggle("is-following", isFollowing);
        });
});
const socialScene = document.getElementById("socialScene");
const socialSceneOne = document.getElementById("socialSceneOne");
const socialSceneTwo = document.getElementById("socialSceneTwo");
const socialSceneThree = document.getElementById("socialSceneThree");

const lookAround = document.getElementById("lookAround");
const socialBackOne = document.getElementById("socialBackOne");
const socialReveal = document.getElementById("socialReveal");
const socialFinish = document.getElementById("socialFinish");

const socialPopup = document.getElementById("socialPopup");
const socialPopupTitle = document.getElementById("socialPopupTitle");
const socialPopupText = document.getElementById("socialPopupText");
const closeSocialPopup = document.getElementById("closeSocialPopup");

let activeSection = null;
// PHONE
const phoneOverlay = document.getElementById("phoneOverlay");
const closePhone = document.getElementById("closePhone");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

let phoneChatStarted = false;
let sarahReplyIndex = 0;
let chatHistory = [];

const phoneChat = {
    en: {
        date: "TODAY",
        placeholder: "Message...",
        status: "online",
        initial: [
            ["Sarah", "Hey Mary, where are you?"],
            ["Mary", "I'm sitting near the kitchen."],
            ["Sarah", "Oh! Come join us!"],
            ["Mary", "You all seem pretty busy."],
            ["Sarah", "We're just talking. Come on 💗"]
        ],
        replies: [
            "Of course we're not ignoring you!",
            "Come sit with us, seriously.",
            "Wait, did something happen?",
            "I'll come find you in a minute."
        ]
    },
    ru: {
        date: "СЕГОДНЯ",
        placeholder: "Сообщение...",
        status: "в сети",
        initial: [
            ["Sarah", "Мэри, ты где?"],
            ["Mary", "Сижу возле кухни."],
            ["Sarah", "О! Иди к нам!"],
            ["Mary", "Вы все, кажется, очень заняты."],
            ["Sarah", "Мы просто разговариваем. Ну же 💗"]
        ],
        replies: [
            "Конечно, мы тебя не игнорируем!",
            "Иди к нам, правда.",
            "Подожди, что-то случилось?",
            "Я сейчас подойду к тебе."
        ]
    }
};

function getPhoneLanguage() {
    return currentLanguage === "ru" ? "ru" : "en";
}

function addChatMessage(sender, text, timestamp = Date.now()) {
    const message = document.createElement("div");

    message.className = "message " +
        (sender === "Mary" ? "sent" : "received");

    const content = document.createElement("span");
    content.textContent = text;

    const time = document.createElement("span");
    time.className = "message-time";
    time.textContent = new Date(timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    message.appendChild(content);
    message.appendChild(time);
    chatMessages.appendChild(message);
}

function renderChatHistory() {
    const chat = phoneChat[getPhoneLanguage()];

    chatMessages.innerHTML = "";

    document.getElementById("chatDate").textContent = chat.date;
    chatInput.placeholder = chat.placeholder;
    document.getElementById("sarahStatus").textContent = chat.status;

    chatHistory.forEach(message => {
        let text = message.text;

        if (message.type === "initial") {
            text = chat.initial[message.index][1];
        }

        if (message.type === "reply") {
            text = chat.replies[message.index];
        }

        addChatMessage(message.sender, text, message.timestamp);
    })
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function startPhoneChat() {
    const initialMessages = phoneChat.en.initial;

    chatHistory = initialMessages.map((item, index) => ({
        sender: item[0],
        type: "initial",
        index: index,
        timestamp: Date.now() + index
    }));

    phoneChatStarted = true;
    renderChatHistory();
}

// LANGUAGE
function updateLanguage() {
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });

    languageSwitch.textContent =
        currentLanguage === "en" ? "RU" : "EN";

    if (activeSection) {
        sectionTitle.textContent =
            translations[currentLanguage][activeSection];
    }
}

languageSwitch.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "ru" : "en";
    updateLanguage();

    if (phoneChatStarted) {
        renderChatHistory();
    }
    if (!talkScene.hidden) {
      renderTalkDialogue();
  }
});

// SOCIAL SCENES
function showSocialScene(sceneNumber) {
    socialSceneOne.hidden = sceneNumber !== 1;
    socialSceneTwo.hidden = sceneNumber !== 2;
    socialSceneThree.hidden = sceneNumber !== 3;
}

function closePopup() {
    socialPopup.hidden = true;
}

function openHotspot(type) {
    const content = translations[currentLanguage].hotspots[type];

    if (!content) return;

    socialPopupTitle.textContent = content.title;
    socialPopupText.textContent = content.text;
    socialPopup.hidden = false;
}

// PORTALS
const portalFlight = document.getElementById("portalFlight");
const digitalScene = document.getElementById("digitalScene");
const choicesScene = document.getElementById("choicesScene");
const sectionContent = document.querySelector("#sectionScreen .section-content");

portals.forEach(portal => {
    portal.addEventListener("click", () => {

        // FIRST CLICK — OPEN THE DOORS
        if (!portal.classList.contains("opened")) {
            activeSection = portal.dataset.section;

            portals.forEach(item => {
                item.classList.remove("opened", "opening", "active");
            });

            portal.classList.add("opened");
            return;
        }

        // SECOND CLICK — FLY INSIDE
        if (portal.classList.contains("opening")) return;

        activeSection = portal.dataset.section;

        const rect = portal.getBoundingClientRect();

        portalFlight.style.setProperty(
            "--portal-x",
            `${rect.left + rect.width / 2}px`
        );

        portalFlight.style.setProperty(
            "--portal-y",
            `${rect.top + rect.height / 2}px`
        );

        portals.forEach(item => item.classList.remove("active"));

        portal.classList.add("active", "opening");
        homeScreen.classList.remove("portal-transition");

        portalFlight.hidden = false;
        portalFlight.classList.remove("active");

        void portalFlight.offsetWidth;
        portalFlight.classList.add("active");

        setTimeout(() => {
            homeScreen.hidden = true;
            sectionScreen.hidden = false;

            sectionTitle.textContent =
                translations[currentLanguage][activeSection];

            socialScene.hidden = activeSection !== "social";
            digitalScene.hidden = activeSection !== "digital";
            choicesScene.hidden = activeSection !== "choices";

            sectionContent.hidden =
                activeSection === "digital" ||
                activeSection === "choices";

            if (activeSection === "social") {
                showSocialScene(1);
            }
            if (activeSection === "choices") {
              resetChoices();
          }

            portal.classList.remove("opening", "active", "opened");
            portalFlight.classList.remove("active");
            portalFlight.hidden = true;

        }, 1500);
    });
});

backHome.addEventListener("click", () => {
  sectionScreen.hidden = true;
  homeScreen.hidden = false;

  homeScreen.classList.remove("portal-transition");
  homeScreen.style.opacity = "";
  homeScreen.style.filter = "";
  homeScreen.style.transform = "";

  socialScene.hidden = true;
  socialPopup.hidden = true;

  activeSection = null;

  portals.forEach(portal => {
      portal.classList.remove("opening", "active");
  });
});

lookAround.addEventListener("click", () => {
    showSocialScene(2);
});


socialBackOne.addEventListener("click", () => {
    showSocialScene(1);
    closePopup();
});

socialReveal.addEventListener("click", () => {
  const photo = document.querySelector(
      "#socialSceneTwo .social-photo img"
  );

  if (!photo || !photo.complete) {
      showSocialScene(3);
      closePopup();
      return;
  }

  const overlay = document.createElement("div");
  overlay.id = "glassTransition";

  const flash = document.createElement("div");
  flash.className = "glass-flash";
  overlay.appendChild(flash);

  const width = window.innerWidth;
  const height = window.innerHeight;

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");

  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("preserveAspectRatio", "none");

  const defs = document.createElementNS(ns, "defs");

  defs.innerHTML = `
      <linearGradient id="crystalA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity=".62"/>
          <stop offset="35%" stop-color="#d8c5ff" stop-opacity=".20"/>
          <stop offset="70%" stop-color="#91a8ff" stop-opacity=".12"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity=".48"/>
      </linearGradient>

      <linearGradient id="crystalB" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity=".55"/>
          <stop offset="50%" stop-color="#c5a6ff" stop-opacity=".12"/>
          <stop offset="100%" stop-color="#e9f4ff" stop-opacity=".42"/>
      </linearGradient>

      <filter id="crystalGlow">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
          </feMerge>
      </filter>

      <pattern id="crystalImage" patternUnits="userSpaceOnUse"
          width="${width}" height="${height}">
          <image href="${photo.src}"
              width="${width}" height="${height}"
              preserveAspectRatio="xMidYMid slice"
              opacity=".28"/>
      </pattern>
  `;

  svg.appendChild(defs);

  // Неровная сетка точек для крупных осколков
  const points = [];

  const cols = 5;
  const rows = 4;

  for (let y = 0; y <= rows; y++) {
      for (let x = 0; x <= cols; x++) {
          points.push({
              x: x * width / cols + (x === 0 || x === cols ? 0 : (Math.random() - .5) * 65),
              y: y * height / rows + (y === 0 || y === rows ? 0 : (Math.random() - .5) * 65)
          });
      }
  }

  // Каждый участок разбивается на четыре кристаллических фрагмента
  for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
          const a = points[y * (cols + 1) + x];
          const b = points[y * (cols + 1) + x + 1];
          const c = points[(y + 1) * (cols + 1) + x + 1];
          const d = points[(y + 1) * (cols + 1) + x];

          const center = {
              x: (a.x + b.x + c.x + d.x) / 4 + (Math.random() - .5) * 35,
              y: (a.y + b.y + c.y + d.y) / 4 + (Math.random() - .5) * 35
          };

          const triangles = [
              [a, b, center],
              [b, c, center],
              [c, d, center],
              [d, a, center]
          ];

          triangles.forEach((triangle, index) => {
              const shard = document.createElementNS(ns, "polygon");

              shard.setAttribute(
                  "points",
                  triangle.map(p => `${p.x},${p.y}`).join(" ")
              );

              shard.setAttribute(
                  "fill",
                  index % 2 === 0 ? "url(#crystalA)" : "url(#crystalB)"
              );

              shard.setAttribute("stroke", "#ffffff");
              shard.setAttribute("stroke-width", "1.5");
              shard.setAttribute("stroke-opacity", ".85");
              shard.setAttribute("filter", "url(#crystalGlow)");
              shard.classList.add("glass-shard");

              shard.style.setProperty("--fly-x",
              `${(Math.random() - .5) * width * 1.7}px`
          );

          shard.style.setProperty(
              "--fly-y",
              `${(Math.random() - .5) * height * 1.7}px`
          );

          shard.style.setProperty(
              "--fly-r",
              `${(Math.random() - .5) * 220}deg`
          );

          shard.style.animationDelay =
              `${Math.random() * .22}s`;

          svg.appendChild(shard);
      });
  }
}

// Тонкие линии трещин поверх стекла
const crack = document.createElementNS(ns, "path");
const cx = width / 2;
const cy = height / 2;

let crackPath = "";

for (let i = 0; i < 16; i++) {
  const angle = Math.PI * 2 * i / 16;
  const length = Math.max(width, height) * .75;
  const endX = cx + Math.cos(angle) * length;
  const endY = cy + Math.sin(angle) * length;

  crackPath += `M ${cx} ${cy} L ${endX} ${endY} `;
}

crack.setAttribute("d", crackPath);
crack.setAttribute("fill", "none");
crack.setAttribute("stroke", "#ffffff");
crack.setAttribute("stroke-width", "1.1");
crack.setAttribute("stroke-opacity", ".85");
crack.setAttribute("filter", "url(#crystalGlow)");

crack.setAttribute("stroke-dasharray", "1800");
crack.setAttribute("stroke-dashoffset", "1800");
crack.style.animation = "drawCracks .35s ease-out forwards";

svg.appendChild(crack);
overlay.appendChild(svg);

document.body.appendChild(overlay);

// Третья сцена раскрывается за стеклом
setTimeout(() => {
  showSocialScene(3);
  closePopup();
}, 250);

setTimeout(() => {
  overlay.remove();
}, 1650);
});
socialFinish.addEventListener("click", () => {
  sectionScreen.hidden = true;
  document.getElementById("endingScreen").hidden = false;
});

socialFinish.addEventListener("click", () => {
    socialScene.hidden = true;

    sectionTitle.textContent =
        currentLanguage === "en" ? "SOCIAL" : "СОЦИАЛЬНАЯ ЖИЗНЬ";

    sectionScreen.querySelector(".section-content").hidden = false;

    sectionScreen.querySelector(".section-note").textContent =
        currentLanguage === "en"
            ? "Sometimes the picture is not the whole story."
            : "Иногда фотография — это ещё не вся история.";
});

// HOTSPOTS
document.querySelectorAll(
  ".social-hotspot:not(.hotspot-phone):not(.hotspot-talk)"
).forEach(button => {
  button.addEventListener("click", () => {
      openHotspot(button.dataset.type);
  });
});

closeSocialPopup.addEventListener("click", closePopup);

socialPopup.addEventListener("click", event => {
    if (event.target === socialPopup) {
        closePopup();
    }
});

// PHONE OPEN
document.querySelector(".hotspot-phone").addEventListener("click", event => {
    event.preventDefault();

    phoneOverlay.classList.add("active");

    if (!phoneChatStarted) {
        startPhoneChat();
    }
});

// PHONE CLOSE
closePhone.addEventListener("click", () => {
  phoneOverlay.classList.remove("active");
});

// SEND MESSAGE
chatForm.addEventListener("submit", event => {
  event.preventDefault();

  const text = chatInput.value.trim();
  if (!text) return;

  chatHistory.push({
      sender: "Mary",
      type: "custom",
      text: text,
      timestamp: Date.now()
  });

  chatInput.value = "";
  renderChatHistory();

  const replyIndex = sarahReplyIndex % phoneChat.en.replies.length;
  sarahReplyIndex++;

  setTimeout(() => {
      if (phoneOverlay.classList.contains("active")) {
          chatHistory.push({
              sender: "Sarah",
              type: "reply",
              index: replyIndex,
              timestamp: Date.now()
          });

          renderChatHistory();
      }
  }, 1000);
});
document.addEventListener("click", event => {
  const button = event.target.closest("[data-open-amelia-message]");
  if (!button) return;

  const content = document.getElementById("igPostContent");

  content.innerHTML = `
      <div class="ig-reality-scene amelia-message-screen">
          <img src="images/DIGITAL_AM/A-wedding.jpg" alt="">

          <div class="ig-reality-overlay">
              <div class="ig-phone">
                  <strong>Unknown number</strong>
                  <p>When are you breaking up with her?</p>
              </div>
          </div>
      </div>
  `;
});
updateLanguage();;
console.log("Phone overlay:", phoneOverlay.className);
// WINDOW CONVERSATION

const talkScene = document.getElementById("talkScene");
const talkSpeaker = document.getElementById("talkSpeaker");
const talkText = document.getElementById("talkText");
const talkNext = document.getElementById("talkNext");
const talkBack = document.getElementById("talkBack");
const talkDialogueBox = document.querySelector(".talk-dialogue");

let talkIndex = 0;

const talkDialogue = {
  en: [
      ["Anya", "Why does she even come to these parties?"],
      ["Elise", "I know. She always looks so desperate to fit in."],
      ["Anya", "It's honestly embarrassing."],
      ["Elise", "Don't let her ruin the mood."]
  ],
  ru: [
      ["Аня", "Зачем она вообще приходит на такие вечеринки?"],
      ["Элиз", "Вот именно. Она вечно так отчаянно пытается вписаться."],
      ["Аня", "Это очень нелепо."],
      ["Элиз", "Ладно, не будем портить настроение из-за неё."]
  ]
};

function renderTalkDialogue() {
    const dialogue = talkDialogue[currentLanguage];
    const currentLine = dialogue[talkIndex];

    talkSpeaker.textContent = currentLine[0];
    talkText.textContent = currentLine[1];

    talkDialogueBox.classList.remove("from-left", "from-right");
    talkDialogueBox.classList.add(
        talkIndex % 2 === 0 ? "from-left" : "from-right"
    );

    talkNext.textContent =
        talkIndex === dialogue.length - 1
            ? (currentLanguage === "en" ? "BACK TO SCENE" : "ВЕРНУТЬСЯ")
            : (currentLanguage === "en" ? "NEXT →" : "ДАЛЕЕ →");
}

function openTalkScene() {
    talkIndex = 0;
    renderTalkDialogue();
    talkScene.hidden = false;
}

talkNext.addEventListener("click", () => {
    if (talkIndex < talkDialogue[currentLanguage].length - 1) {
        talkIndex++;
        renderTalkDialogue();
    } else {
        talkScene.hidden = true;
    }
});

talkBack.addEventListener("click", () => {
    talkScene.hidden = true;
});

document.querySelector(".hotspot-talk").addEventListener("click", event => {
    event.preventDefault();
    openTalkScene();
});
document.getElementById("backToReality").addEventListener("click", () => {
  document.getElementById("endingScreen").hidden = true;
  homeScreen.hidden = false;
});
const digitalEnding = document.getElementById("digitalEnding");
const digitalNotification = document.getElementById("digitalNotification");
const digitalMessage = document.getElementById("digitalMessage");

digitalNotification.addEventListener("click", () => {
    digitalNotification.hidden = true;
    digitalMessage.hidden = false;
});

document.getElementById("digitalFinish").addEventListener("click", () => {
    digitalEnding.hidden = true;
    sectionScreen.hidden = true;
    document.getElementById("endingScreen").hidden = false;
});
/* DIGITAL INSTAGRAM INTERACTIONS */

(() => {
 
    const scene = document.getElementById("digitalScene");
    scene.addEventListener("click", () => {
      console.log("SCENE CLICKED");
  });
  console.log("SCENE ELEMENT:", scene);
console.log("SCENE RECT:", scene.getBoundingClientRect());
console.log("PHOTO ELEMENT:", document.querySelector(".photo-luba"));
console.log("PHOTO RECT:", document.querySelector(".photo-luba")?.getBoundingClientRect());
    console.log("Scene:", scene);
console.log("Photo inside scene:", scene.contains(
    document.querySelector(".photo-luba")
));
  const storyViewer = document.getElementById("igStoryViewer");
  const storyContent = document.getElementById("igStoryContent");
  const postViewer = document.getElementById("igPostViewer");
  const postContent = document.getElementById("igPostContent");
  const storyClose = document.getElementById("igStoryClose");
  const postClose = document.getElementById("igPostClose");

  if (!scene || scene.dataset.ready === "true") return;
  scene.dataset.ready = "true";

  const stories = {
    luba: {
        name: "lubochka_bulochka_",
        key: "luba",
        text: "A perfect evening with my favourite people ✨",
        image: "images/DIGITAL_LV/L-restaurant.jpg"
    },
    amelia: {
        name: "amelykinie",
        key: "amelia",
        text: "Collecting little moments of happiness 🤍",
        image: "images/DIGITAL_AM/A-wedding.jpg"
    },
    sarah: {
        name: "sarah.jane",
        key: "sarah",
        text: "Another day, another achievement 🏆",
        image: "images/DIGITAL_S/S-medal.jpg"
    }
};
const behindScenes = {
  luba: {
      image: "images/DIGITAL_LV/L-restaurant-reality.jpg",
      type: "chat"
  },
  amelia: {
      image: "images/DIGITAL_AM/A-wedding-reality.jpg",
      type: "notification"
  },
  sarah: {
      image: "images/DIGITAL_S/S-medal-reality.jpg",
      type: "chat"
  }
};

function openBehindScene(account) {
  const viewer = document.getElementById("igPostViewer");
  const content = document.getElementById("igPostContent");

  if (!viewer || !content) return;
  const t = translations[currentLanguage];
  console.log("LANG:", currentLanguage, "MESSAGES:", t?.digitalMessages);
  if (account === "amelia") {
    
      content.innerHTML = `
          <div class="ig-reality-scene">
              <img src="images/DIGITAL_AM/A-wedding.jpg" alt="">

              <div class="ig-reality-overlay">
                  <div class="amelia-notification">
                      <div class="notification-top">
                      <span>${t.digitalMessages.messages.toUpperCase()}</span>
                      <span>${t.digitalMessages.now}</span>
                          
                      </div>

                      <strong>${t.digitalMessages.unknown}</strong>
<p>${t.digitalMessages.amelia1}</p>

                      <button data-open-amelia-message>
                      ${t.digitalMessages.open}
                      </button>
                  </div>
              </div>
          </div>
      `;
  } else {
      const scenes = {
        luba: {
          image: "images/DIGITAL_LV/L-restaurant-reality.jpg",
          title: t.digitalMessages.messages,
          messages: [
              t.digitalMessages.luba1,
              t.digitalMessages.luba2,
              t.digitalMessages.luba3
          ]
      },
      sarah: {
          image: "images/DIGITAL_S/S-medal.jpg",
          title: t.digitalMessages.mum,
          messages: [
              t.digitalMessages.sarah1,
              t.digitalMessages.sarah2
          ]
      }
      };

      const item = scenes[account];
      if (!item) return;

      content.innerHTML = `
          <div class="ig-reality-scene">
              <img src="${item.image}" alt="">
              <div class="ig-reality-overlay">
                  <div class="ig-phone">
                      <strong>${item.title}</strong>
                      ${item.messages.map(message =>
                          `<p>${message}</p>`
                      ).join("")}
                  </div>
              </div>
          </div>
      `;
  }

  viewer.hidden = false;
}
// STORIES
storyContent.addEventListener("click", () => {
  if (!activeStory || storyViewer.hidden) return;

  const account = activeStory;
  storyViewer.hidden = true;
  openBehindScene(account);
});
scene.addEventListener("click", event => {
    // Повторное нажатие на открытую историю
    if (storyViewer && !storyViewer.hidden &&
      event.target.closest(".ig-story-photo")) {
      if (activeStory) openBehindScene(activeStory);
      return;
  }
  
    const button = event.target.closest("[data-story]");
    if (!button) return;

    activeStory = button.dataset.story;

    const story = stories[activeStory];
    if (!story) return;

    storyContent.innerHTML = `
        <div class="ig-story-photo">
            <img src="${story.image}" alt="">
            <div class="ig-story-caption">
            <p>${translations[currentLanguage]?.digitalStories?.[story.key] || story.text || ""}</p>
            </div>
        </div>
    `;

    storyViewer.hidden = false;
});

storyClose?.addEventListener("click", () => {
    storyViewer.hidden = true;
    activeStory = null;
});

// PROFILE PHOTOS
document.addEventListener("click", event => {
  const photo = event.target.closest("[data-profile-photo]");
    if (!photo) return;

    // Первая фотография профиля открывает обратную сторону
    const profile = document.getElementById("igProfileViewer");
const account = profile.dataset.account;

profile.hidden = true;
openBehindScene(account);
return;

return;
    const image = photo.dataset.profilePhoto;

    const viewer = document.getElementById("igPostViewer");
    const content = document.getElementById("igPostContent");

    content.innerHTML = "";

    const img = document.createElement("img");
    img.src = image;
    img.style.width = "100%";
    img.style.height = "auto";
    img.style.display = "block";

    content.appendChild(img);
    viewer.hidden = false;
});

  // CLOSE STORY BY TAPPING OUTSIDE CONTENT
  storyViewer?.addEventListener("click", event => {
      if (event.target === storyViewer) {
          storyViewer.hidden = true;
      }
  });

  // CLOSE STORY BY SWIPING DOWN
  let touchStartY = 0;

  storyViewer?.addEventListener("touchstart", event => {
      touchStartY = event.touches[0].clientY;
  }, { passive: true });

  storyViewer?.addEventListener("touchend", event => {
      const touchEndY = event.changedTouches[0].clientY;

      if (touchEndY - touchStartY > 80) {
          storyViewer.hidden = true;
      }
  }, { passive: true });

  // LIKES
  document.addEventListener("click", event => {
      const button = event.target.closest("[data-like]");
      if (!button) return;

      const account = button.dataset.like;
      const liked = button.classList.toggle("liked");
      button.textContent = liked ? "♥" : "♡";

      document.querySelectorAll(`[data-likes="${account}"]`)
          .forEach(counter => {
              counter.textContent =
                  Number(counter.textContent) + (liked ? 1 : -1);
          });
  });

  document.addEventListener("click", event => {
    const button = event.target.closest(".ig-photo[data-open-post]");
    if (!button || postViewer.contains(button)) return;

    openBehindScene(button.dataset.openPost);
    console.log("ACCOUNT:", button.dataset.openPost);
});

  // OPEN POST
  document.addEventListener("click", event => {
    const photo = event.target.closest(
      ".ig-photo[data-open-post], .ig-profile-photo[data-open-post]"
  );
  if (!photo) return;
    const account = photo.dataset.openPost;
    const viewer = document.getElementById("igPostViewer");
    const content = document.getElementById("igPostContent");

    const scenes = {
        luba: {
            image: "images/DIGITAL_LV/L-restaurant-reality.jpg",
            title: "Messages",
            messages: [
                "Friend: I'm sorry, I can't make it tonight.",
                "You: But we planned this...",
                "Friend: Maybe another time 💗"
            ]
        },
        amelia: {
          image: "images/DIGITAL_AM/A-wedding.jpg",
          notification: true
      },
        sarah: {
            image: "images/DIGITAL_S/S-medal.jpg",
            title: "Messages — Mum",
            messages: [
              "I did well, but I could have done better.",
              "Well, what's your next achievement?"
              
            ]
        }
    };

    const item = scenes[account];
    if (!item || !viewer || !content) return;

    if (account === "amelia") {
      content.innerHTML = `
          <div class="ig-reality-scene">
              <img src="${item.image}" alt="">
              <div class="ig-reality-overlay">
                  <div class="amelia-notification">
                      <div class="notification-top">
                          <span>MESSAGES</span>
                          <span>now</span>
                      </div>
                      <strong>Unknown number</strong>
                      <p>New message</p>
                      <button data-open-amelia-message>Open</button>
                  </div>
              </div>
          </div>
      `;
  } else {
      content.innerHTML = `
          <div class="ig-reality-scene">
              <img src="${item.image}" alt="">
              <div class="ig-reality-overlay">
                  <div class="ig-phone">
                      <strong>${item.title}</strong>
                      ${item.messages.map(message => `<p>${message}</p>`).join("")}
                  </div>
              </div>
          </div>
      `;
  }

    viewer.hidden = false;
});

  // CLOSE POST
  postClose?.addEventListener("click", () => {
      postViewer.hidden = true;
      postContent.replaceChildren();
  });

  // CLOSE POST BY TAPPING OUTSIDE
  postViewer?.addEventListener("click", event => {
      if (event.target === postViewer) {
          postViewer.hidden = true;
          postContent.replaceChildren();
      }
  });

  // FOCUS COMMENT INPUT
  document.addEventListener("click", event => {
      const button = event.target.closest("[data-comment-focus]");
      if (!button) return;

      const account = button.dataset.commentFocus;
      const post = button.closest(".ig-post") ||
          scene.querySelector(`.ig-post[data-account="${account}"]`);

          post?.querySelector(".ig-comment-form input")?.focus();
      });
  
      // PUBLISH COMMENTS
      document.addEventListener("submit", event => {
          const form = event.target.closest(".ig-comment-form");
          if (!form) return;
  
          event.preventDefault();
  
          const input = form.querySelector("input");
          const comment = input.value.trim();
  
          if (!comment) return;
  
          const post = form.closest(".ig-post");
          const preview = post?.querySelector(".ig-comment-preview");
  
          if (!preview) return;
  
          const line = document.createElement("p");
          const username = document.createElement("strong");
          username.textContent = "you ";
  
          line.append(username, document.createTextNode(comment));
          preview.appendChild(line);
  
          input.value = "";
      });
      const profiles = {
        luba: {
            username: "lubochka_bulochka_",
            name: "LV😎",
            bio: "ur fav teacher💗",
            followers: "1M",
            photos: [
                "images/DIGITAL_LV/L-restaurant.jpg",
                "images/DIGITAL_LV/L-concert.jpg",
                "images/DIGITAL_LV/L-sea.jpg"
            ]
        },
        amelia: {
            username: "ameliekinie",
            name: "Amelie",
            bio: "little moments, big memories 🤍",
            followers: "45k",
            photos: [
                "images/DIGITAL_AM/A-wedding.jpg",
                "images/DIGITAL_AM/A-date-1.jpg",
                "images/DIGITAL_AM/A-date-2.jpg"
            ]
        },
        sarah: {
            username: "sarah.jane",
            name: "Sarah",
            bio: "working for my future 🏆",
            followers: "56k",
            photos: [
                "images/DIGITAL_S/S-medal.jpg",
                "images/DIGITAL_S/S-university.jpg",
                "images/DIGITAL_S/S-diplomas.jpg",
                
            ]
        }
    };
    // OPEN PROFILE
const profileViewer = document.getElementById("igProfileViewer");
const profileBack = document.getElementById("igProfileBack");

document.addEventListener("click", event => {
  const button = event.target.closest("[data-profile]");
    if (!button) return;

    const account = profiles[button.dataset.profile];
    document.getElementById("igProfileViewer").dataset.account =
    button.dataset.profile;
    if (!account) return;

    document.getElementById("igProfileUsername").textContent =
        account.username;
        const profileAvatar = document.querySelector(".ig-profile-avatar");

profileAvatar.src =
    button.dataset.profile === "luba"
        ? "images/DIGITAL_LV/L-avatar.jpg"
        : button.dataset.profile === "sarah"
        ? "images/DIGITAL_S/S-avatar.jpg"
        : "images/DIGITAL_AM/A-avatar.jpg";
        document.getElementById("igProfileFollowers").textContent =
    account.followers;

    document.querySelector(".ig-profile-bio").innerHTML =
        `<strong>${account.name}</strong><p>${account.bio}</p>`;

    const grid = document.querySelector(".ig-profile-grid");
    grid.replaceChildren();

    account.photos.forEach((photo, index) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "ig-profile-photo";
      tile.style.backgroundImage = `url("${photo}")`;
      tile.dataset.profilePhoto = photo;
  
      if (index === 0) {
          tile.dataset.openPost = button.dataset.profile;
      }
  
      grid.appendChild(tile);
  });
  const profileFollowButton = document.getElementById("igProfileFollow");

profileFollowButton.dataset.follow = button.dataset.profile;
profileFollowButton.textContent =
    followedAccounts.has(button.dataset.profile)
        ? "Following"
        : "Follow";
    profileViewer.hidden = false;
});

profileBack.addEventListener("click", () => {
    profileViewer.hidden = true;
});


    }) ();
    document.addEventListener("click", event => {
      const button = event.target.closest("[data-open-amelia-message]");
      if (!button) return;
  
      event.preventDefault();
      event.stopPropagation();
  
      const content = document.getElementById("igPostContent");
  
      content.innerHTML = `
          <div class="ig-reality-scene">
              <img src="images/DIGITAL_AM/A-wedding.jpg" alt="">
              <div class="ig-reality-overlay">
                  <div class="ig-phone">
                      <strong>Unknown girl</strong>
                      <p>When are you breaking up with her?</p>
                  </div>
              </div>
          </div>
      `;
  });
  document.getElementById("digitalExit").addEventListener("click", () => {
    const digitalScene = document.getElementById("digitalScene");
    const endingScreen = document.getElementById("endingScreen");

    digitalScene.classList.add("shattering");

    setTimeout(() => {
        digitalScene.hidden = true;
        digitalScene.classList.remove("shattering");
        endingScreen.hidden = false;
        window.scrollTo(0, 0);
    }, 800);
});
/* CHOICES — COMPLETE INTERACTIONS */

const choicesDream = document.getElementById("choicesDream");
const choicesEmail = document.getElementById("choicesEmail");
const choicesResult = document.getElementById("choicesResult");
const choicesLives = document.getElementById("choicesLives");

const notebookWindow = document.getElementById("notebookWindow");
const openNotebook = document.getElementById("openNotebook");
const closeNotebook = document.getElementById("closeNotebook");
const submitApplication = document.getElementById("submitApplication");

const lifeAbroadScene = document.getElementById("lifeAbroadScene");
const lifeHomeScene = document.getElementById("lifeHomeScene");
const lifeObjectPopup = document.getElementById("lifeObjectPopup");

const applicationChecks = document.querySelectorAll(".application-check");

// DREAM → WORLD
document.getElementById("dreamContinue").addEventListener("click", () => {
    choicesDream.hidden = true;
    choicesEmail.hidden = false;
});

// OPEN NOTEBOOK
openNotebook.addEventListener("click", () => {
    notebookWindow.hidden = false;
});

// CLOSE NOTEBOOK
closeNotebook.addEventListener("click", () => {
    notebookWindow.hidden = true;
});

// APPLICATION CHECKLIST
function updateApplicationButton() {
    const allChecked = [...applicationChecks].every(check => check.checked);
    submitApplication.disabled = !allChecked;
}

applicationChecks.forEach(check => {
    check.addEventListener("change", updateApplicationButton);
});

updateApplicationButton();

// SUBMIT → EMAIL
submitApplication.addEventListener("click", () => {
  const allChecked = [...applicationChecks].every(check => check.checked);
  if (!allChecked) return;

  notebookWindow.hidden = true;
  choicesEmail.hidden = true;
  choicesResult.hidden = false;

  document.getElementById("applicationResult").textContent =
      "University Admissions";

  document.getElementById("applicationMessage").textContent =
      "Congratulations! We are pleased to offer you admission. Your new chapter abroad is about to begin.";
});

// EMAIL → CHOOSE A LIFE
document.getElementById("chooseLife").addEventListener("click", () => {
    choicesResult.hidden = true;
    choicesLives.hidden = false;
});

// CHOOSE ABROAD
document.getElementById("lifeAbroad").addEventListener("click", () => {
    choicesLives.hidden = true;
    lifeAbroadScene.hidden = false;
});

// CHOOSE HOME
document.getElementById("lifeHome").addEventListener("click", () => {
    choicesLives.hidden = true;
    lifeHomeScene.hidden = false;
});

// BACK TO LIFE CHOICE
document.getElementById("lifeHome").addEventListener("click", () => {
  choicesLives.hidden = true;
  lifeHomeScene.hidden = false;
});

document.querySelectorAll(".life-back").forEach(button => {
  button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();

      lifeAbroadScene.hidden = true;
      lifeHomeScene.hidden = true;
      choicesLives.hidden = false;
  });
});
