const links = {
  youtubeChannel: "#",
  youtubeVideo: "#",
  youtubeShorts: "#",
  instagramAccount: "#",
  instagramReel: "#",
  xAccount: "#",
  xPost: "#",
  websiteShareLink: "https://example.com",
  participationForm:
    "https://docs.google.com/forms/d/e/1FAIpQLSeOO7--MVrbQj1BJOckBQ5mJ0I2A7T9zXftC_97YkF68-EMug/viewform?usp=dialog",
  donationLink: "https://rzp.io/rzp/techtreasuredonate",
};

const manualStats = {
  youtubeSubscribers: 0,
  instagramFollowers: 0,
  xFollowers: 0,
};

// Later, replace manualStats with secure backend API responses.
// Do not put YouTube, Instagram, or X API keys directly in frontend JavaScript.
// A backend/serverless function can safely call platform APIs and return public counts.

const challengeDates = {
  start: new Date("2026-07-10T00:00:00+05:30"),
  end: new Date("2026-08-15T23:59:59+05:30"),
};

const goal = 100000;
const actionWords = ["subscribed", "followed", "shared", "commented", "liked", "viewed"];
const contentWords = ["Channel", "Video", "Reel", "Shorts", "Post", "Account"];

const actionWord = document.getElementById("action-word");
const contentWord = document.getElementById("content-word");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const shareButton = document.getElementById("share-button");
const heroShareButton = document.getElementById("hero-share-button");
const shareStatus = document.getElementById("share-status");
const heroShareStatus = document.getElementById("hero-share-status");

const linkMap = {
  "youtube-channel-link": links.youtubeChannel,
  "youtube-video-link": links.youtubeVideo,
  "youtube-shorts-link": links.youtubeShorts,
  "instagram-account-link": links.instagramAccount,
  "instagram-reel-link": links.instagramReel,
  "x-account-link": links.xAccount,
  "x-post-link": links.xPost,
  "participation-form-link": links.participationForm,
  "donation-link": links.donationLink,
};

Object.entries(linkMap).forEach(([id, href]) => {
  const element = document.getElementById(id);

  if (element) {
    element.href = href;
  }
});

function rotateText(element, words, index) {
  if (!element) {
    return;
  }

  element.classList.add("is-changing");

  window.setTimeout(() => {
    element.textContent = words[index];
    element.classList.remove("is-changing");
  }, 180);
}

let wordIndex = 0;

window.setInterval(() => {
  wordIndex = (wordIndex + 1) % actionWords.length;
  rotateText(actionWord, actionWords, wordIndex);
  rotateText(contentWord, contentWords, wordIndex);
}, 2200);

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const now = new Date();
  const status = document.getElementById("challenge-status");
  const daysElement = document.getElementById("countdown-days");
  const hoursElement = document.getElementById("countdown-hours");
  const minutesElement = document.getElementById("countdown-minutes");
  const secondsElement = document.getElementById("countdown-seconds");

  if (!status || !daysElement || !hoursElement || !minutesElement || !secondsElement) {
    return;
  }

  let targetDate = challengeDates.start;
  status.textContent = "Challenge starts soon";

  if (now >= challengeDates.start && now <= challengeDates.end) {
    targetDate = challengeDates.end;
    status.textContent = "Challenge is live";
  }

  if (now > challengeDates.end) {
    status.textContent = "Challenge completed";
    daysElement.textContent = "00";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";
    return;
  }

  const remaining = Math.max(targetDate.getTime() - now.getTime(), 0);
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysElement.textContent = pad(days);
  hoursElement.textContent = pad(hours);
  minutesElement.textContent = pad(minutes);
  secondsElement.textContent = pad(seconds);
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-IN").format(value);
}

function renderStats() {
  const statsGrid = document.getElementById("stats-grid");

  if (!statsGrid) {
    return;
  }

  const stats = [
    {
      label: "YouTube Subscribers",
      current: manualStats.youtubeSubscribers,
      goal,
    },
    {
      label: "Instagram Followers",
      current: manualStats.instagramFollowers,
      goal,
    },
    {
      label: "X Followers",
      current: manualStats.xFollowers,
      goal,
    },
  ];

  statsGrid.innerHTML = stats
    .map((item) => {
      const safeCurrent = Math.max(0, Number(item.current) || 0);
      const percent = Math.min((safeCurrent / item.goal) * 100, 100);

      return `
        <article class="stat-card">
          <span class="stat-label">${item.label}</span>
          <h3>Current Count</h3>
          <div class="stat-value-row">
            <span class="stat-value">${formatNumber(safeCurrent)}</span>
            <span class="stat-goal">Goal: ${formatNumber(item.goal)}</span>
          </div>
          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" style="width: ${percent}%"></div>
          </div>
          <p class="stat-percent">${percent.toFixed(1)}% completed</p>
        </article>
      `;
    })
    .join("");
}

async function shareWebsite(statusElement) {
  const shareData = {
    title: "Follow Us - Creator Support",
    text: "Support the campaign by following, liking, commenting, and sharing.",
    url: links.websiteShareLink,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      if (statusElement) {
        statusElement.textContent = "Thanks for sharing!";
      }
      return;
    }

    await navigator.clipboard.writeText(shareData.url);
    if (statusElement) {
      statusElement.textContent = "Website link copied!";
    }
  } catch (error) {
    if (statusElement) {
      statusElement.textContent = "Share cancelled.";
    }
  }
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("nav-open", isOpen);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    }
  });
}

if (shareButton) {
  shareButton.addEventListener("click", () => shareWebsite(shareStatus));
}

if (heroShareButton) {
  heroShareButton.addEventListener("click", () => shareWebsite(heroShareStatus));
}

renderStats();
updateCountdown();
window.setInterval(updateCountdown, 1000);
