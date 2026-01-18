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
    const word = data.word;
    const phonetic = data.phonetic || (data.phonetics.find(p => p.text)?.text) || "";
    
    // Find first available audio
    const audioObj = data.phonetics.find(p => p.audio && p.audio !== "");
    const audioSrc = audioObj ? audioObj.audio : null;

    // Get the first meaning (usually the most common)
    const meaning = data.meanings[0];
    const partOfSpeech = meaning.partOfSpeech;
    const definition = meaning.definitions[0].definition;
    const example = meaning.definitions[0].example || "No example available.";

    // Build the HTML dynamically
    let html = `
        <div class="word-header">
            <div>
                <h2>${word}</h2>
                <span class="phonetic">${phonetic}</span>
            </div>
            ${audioSrc ? `<button onclick="playAudio('${audioSrc}')" class="play-btn" aria-label="Play pronunciation">🔊</button>` : ''}
        </div>

        <div class="meaning-section">
            <span class="part-of-speech">${partOfSpeech}</span>
            <p class="definition">${definition}</p>
            <p class="example">"${example}"</p>
        </div>
    `;

    // Handle Synonyms if they exist
    if (meaning.synonyms && meaning.synonyms.length > 0) {
        html += `
            <div style="margin-top: 15px;">
                <strong>Synonyms:</strong> ${meaning.synonyms.slice(0, 5).join(", ")}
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