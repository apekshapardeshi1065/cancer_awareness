const quoteText = document.getElementById("quote-text");
const newQuoteBtn = document.getElementById("new-quote");

// Function to fetch quote
async function getQuote() {
  quoteText.innerText = "Loading an inspirational quote...";
  
  try {
    // Fetch using proxy (avoids CORS error)
    const response = await fetch(
      "https://api.allorigins.win/get?url=" + encodeURIComponent("https://zenquotes.io/api/random")
    );
    const data = await response.json();

    // Parse real quote data
    const parsed = JSON.parse(data.contents);
    const quote = parsed[0].q;
    const author = parsed[0].a;

    // Display the quote
    quoteText.innerText = `"${quote}" — ${author}`;
  } catch (error) {
    console.warn("ZenQuotes failed. Trying backup API...");
    loadBackupQuote();
  }
}

// Backup API (Quotable)
async function loadBackupQuote() {
  try {
    const response = await fetch("https://api.quotable.io/random");
    const data = await response.json();
    quoteText.innerText = `"${data.content}" — ${data.author}`;
  } catch (error) {
    quoteText.innerText = "Could not load quote. Please try again.";
    console.error(error);
  }
}

// Button event
newQuoteBtn.addEventListener("click", getQuote);

// Load a quote on page start
getQuote();
