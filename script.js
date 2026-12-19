const quotes = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C. S. Lewis" },
  { text: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { text: "If you can dream it, you can do it.", author: "Walt Disney" },
  { text: "The best way out is always through.", author: "Robert Frost" },
  { text: "Nothing will work unless you do.", author: "Maya Angelou" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "What we think, we become.", author: "Buddha" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "Everything you can imagine is real.", author: "Pablo Picasso" },
  { text: "Fall seven times and stand up eight.", author: "Japanese proverb" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "Energy and persistence conquer all things.", author: "Benjamin Franklin" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" }
];

const quoteText = document.querySelector("#quote-text");
const quoteAuthor = document.querySelector("#quote-author");
const quoteNumber = document.querySelector("#quote-number");
const quoteContent = document.querySelector("#quote-content");
const newQuoteButton = document.querySelector("#new-quote-button");
const copyButton = document.querySelector("#copy-button");
const shareButton = document.querySelector("#share-button");
const toast = document.querySelector("#toast");

let currentQuoteIndex = -1;
let toastTimeout;

function chooseQuoteIndex() {
  let nextIndex = Math.floor(Math.random() * quotes.length);

  if (quotes.length > 1) {
    while (nextIndex === currentQuoteIndex) {
      nextIndex = Math.floor(Math.random() * quotes.length);
    }
  }

  return nextIndex;
}

function showRandomQuote() {
  currentQuoteIndex = chooseQuoteIndex();
  const quote = quotes[currentQuoteIndex];

  quoteContent.classList.remove("is-changing");
  void quoteContent.offsetWidth;
  quoteText.textContent = quote.text;
  quoteAuthor.textContent = quote.author;
  quoteNumber.innerHTML = `${String(currentQuoteIndex + 1).padStart(2, "0")} <span>/ ${quotes.length}</span>`;
  quoteContent.classList.add("is-changing");
}

function showToast(message) {
  window.clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimeout = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

async function copyQuote() {
  const quote = quotes[currentQuoteIndex];
  const text = `“${quote.text}” — ${quote.author}`;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const copyField = document.createElement("textarea");
      copyField.value = text;
      copyField.setAttribute("readonly", "");
      copyField.style.position = "fixed";
      copyField.style.opacity = "0";
      document.body.append(copyField);
      copyField.select();
      const copied = document.execCommand("copy");
      copyField.remove();

      if (!copied) {
        throw new Error("The browser could not copy the quote.");
      }
    }

    showToast("Quote copied to your clipboard");
  } catch (error) {
    console.error("Could not copy quote:", error);
    showToast("Couldn't copy automatically — please select the quote");
  }
}

function shareQuote() {
  const quote = quotes[currentQuoteIndex];
  const shareText = `“${quote.text}” — ${quote.author}`;
  const shareUrl = new URL("https://twitter.com/intent/tweet");
  shareUrl.searchParams.set("text", shareText);
  window.open(shareUrl.toString(), "_blank", "noopener,noreferrer");
}

newQuoteButton.addEventListener("click", showRandomQuote);
copyButton.addEventListener("click", copyQuote);
shareButton.addEventListener("click", shareQuote);

showRandomQuote();
