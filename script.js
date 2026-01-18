const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const resultContainer = document.getElementById('result-container');

// API URL Base
const API_URL = "https://api.dictionaryapi.dev/api/v2/entries/en/";

// Event Listener for Form Submission
searchForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload (SPA behavior)
    
    const word = searchInput.value.trim();
    
    if (word) {
        fetchDefinition(word);
    } else {
        displayError("Please enter a word to search.");
    }
});

// Function to Fetch Data
async function fetchDefinition(word) {
    try {
        // Show loading state
        resultContainer.innerHTML = '<p style="text-align:center;">Searching...</p>';

        const response = await fetch(`${API_URL}${word}`);

        if (!response.ok) {
            throw new Error("Word not found");
        }

        const data = await response.json();
        displayResult(data[0]); // The API returns an array, we take the first entry

    } catch (error) {
        displayError(`Sorry, we couldn't find the word "${word}". Please try again.`);
    }
}

// Function to Display Data in DOM
function displayResult(data) {
    // [FIX] Destructuring properties from the main 'data' object
    const { word, meanings, phonetics, phonetic: basicPhonetic } = data;

    // Logic to find the text pronunciation
    const phoneticText = basicPhonetic || (phonetics.find(p => p.text)?.text) || "";
    
    // Logic to find audio
    const audioObj = phonetics.find(p => p.audio && p.audio !== "");
    const audioSrc = audioObj ? audioObj.audio : null;

    // Get the first meaning
    const meaning = meanings[0];
    
    // [FIX] Destructuring properties from the 'meaning' object
    const { partOfSpeech, definitions, synonyms } = meaning;
    
    // [FIX] Destructuring the definition and example from the first definition object
    const { definition, example } = definitions[0];
    const safeExample = example || "No example available.";

    // Build the HTML dynamically
    let html = `
        <div class="word-header">
            <div>
                <h2>${word}</h2>
                <span class="phonetic">${phoneticText}</span>
            </div>
            ${audioSrc ? `<button onclick="playAudio('${audioSrc}')" class="play-btn" aria-label="Play pronunciation">🔊</button>` : ''}
        </div>

        <div class="meaning-section">
            <span class="part-of-speech">${partOfSpeech}</span>
            <p class="definition">${definition}</p>
            <p class="example">"${safeExample}"</p>
        </div>
    `;

    // Handle Synonyms if they exist
    if (synonyms && synonyms.length > 0) {
        html += `
            <div style="margin-top: 15px;">
                <strong>Synonyms:</strong> ${synonyms.slice(0, 5).join(", ")}
            </div>
        `;
    }

    resultContainer.innerHTML = html;
}
// Function to Play Audio
function playAudio(url) {
    const audio = new Audio(url);
    audio.play();
}

// Function to Display Errors
function displayError(message) {
    resultContainer.innerHTML = `<div class="error-message">${message}</div>`;
}