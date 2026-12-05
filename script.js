
// 1. Sélection des éléments HTML
const subtitle = document.getElementById("subtitle");
const header = document.getElementById("header");
const themeBtn = document.getElementById("theme-btn");
const moodButtons = document.getElementById("mood-buttons");
const playlistSection = document.getElementById("playlist-section");
const playlistTitle = document.getElementById("playlist-title");
const playlist = document.getElementById("playlist");
const moodCountElement = document.getElementById("mood-count");
const songInput = document.getElementById("song-input");
const addBtn = document.getElementById("add-btn");
const feedbackMsg = document.getElementById("feedback-msg");
const searchInput = document.getElementById("search-input");
const noResults = document.getElementById("no-results");

// 2. Exercice 1.1 : modifier le sous-titre
subtitle.textContent = "Sélectionne ton humeur pour découvrir ta playlist ! 🎧";
subtitle.style.color = "#7C3AED";
header.classList.add("animated");

// 3. Exercice 1.2 : mode nuit / mode jour
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "☀️ Mode jour";
    } else {
        themeBtn.textContent = "🌙 Mode nuit";
    }
});

// 4. Exercice 1.3 : compteur d'humeur
let moodCount = 0;

// 5. Exercice 2.1 : tableau des humeurs
const moods = [
    {
        emoji: "😄",
        label: "Joyeux",
        color: "#FEF08A",
        playlist: "Bangers & Summer Hits"
    },
    {
        emoji: "😢",
        label: "Mélancolique",
        color: "#BFDBFE",
        playlist: "Slow & Chill Vibes"
    },
    {
        emoji: "💪",
        label: "Motivé",
        color: "#BBF7D0",
        playlist: "Workout Power Mix"
    },
    {
        emoji: "😤",
        label: "Stressé",
        color: "#FED7AA",
        playlist: "Zen & Lofi Beats"
    },
    {
        emoji: "🥰",
        label: "Amoureux",
        color: "#FBCFE8",
        playlist: "Love Songs Forever"
    }
];

// 6. Exercice 2.2 : les playlists
const playlists = {
    "Bangers & Summer Hits": [
        "Dua Lipa - Levitating",
        "Pharrell Williams - Happy",
        "Katy Perry - Roar"
    ],

    "Slow & Chill Vibes": [
        "Adele - Someone Like You",
        "Ed Sheeran - Photograph",
        "Billie Eilish - Ocean Eyes"
    ],

    "Workout Power Mix": [
        "The Weeknd - Blinding Lights",
        "Imagine Dragons - Believer",
        "Sia - Unstoppable"
    ],

    "Zen & Lofi Beats": [
        "Coldplay - Paradise",
        "Marconi Union - Weightless",
        "Lofi Study - Relaxing Music"
    ],

    "Love Songs Forever": [
        "Ed Sheeran - Perfect",
        "John Legend - All of Me",
        "Bruno Mars - Just The Way You Are"
    ]
};

// 7. Fonction pour ajouter une chanson à la liste
function addSong(songName) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = songName;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✕";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.setAttribute("aria-label", "Supprimer " + songName);

    // Exercice 2.3 : supprimer une chanson
    deleteBtn.addEventListener("click", function () {
        li.remove();
        showMessage("Chanson supprimée ! 🎵", "green");
        filterSongs();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    playlist.appendChild(li);
}

// 8. Créer les boutons d'humeur
for (let i = 0; i < moods.length; i++) {
    const btn = document.createElement("button");

    btn.textContent = moods[i].emoji + " " + moods[i].label;
    btn.style.backgroundColor = moods[i].color;
    btn.classList.add("mood-btn");
    btn.setAttribute("data-playlist", moods[i].playlist);
    btn.setAttribute("aria-label", "Choisir l'humeur " + moods[i].label);

    moodButtons.appendChild(btn);

    // Au clic sur un bouton d'humeur
    btn.addEventListener("click", function () {

        // Exercice 1.3 : augmenter le compteur
        moodCount++;
        moodCountElement.textContent = moodCount;

        if (moodCount > 5) {
            console.log("Tu changes d'humeur beaucoup aujourd'hui ! 🎭");
        }

        // Exercice 4.1 : un seul bouton sélectionné
        const allButtons = document.querySelectorAll(".mood-btn");

        for (let j = 0; j < allButtons.length; j++) {
            allButtons[j].classList.remove("selected");
        }

        btn.classList.add("selected");

        // Exercice 2.2 : afficher la playlist
        const playlistName = btn.getAttribute("data-playlist");

        playlistTitle.textContent = "🎶 Ta playlist : " + playlistName;

        // Vider l'ancienne playlist
        playlist.innerHTML = "";

        // Ajouter les chansons de la nouvelle playlist
        for (let k = 0; k < playlists[playlistName].length; k++) {
            addSong(playlists[playlistName][k]);
        }

        // Afficher la section playlist
        playlistSection.classList.remove("hidden");

        // Réinitialiser la recherche
        searchInput.value = "";
        noResults.classList.add("hidden");
    });
}

// 9. Fonction pour afficher un message
let messageTimer;

function showMessage(message, color) {
    feedbackMsg.textContent = message;
    feedbackMsg.style.color = color;

    clearTimeout(messageTimer);

    messageTimer = setTimeout(function () {
        feedbackMsg.textContent = "";
    }, 3000);
}

// 10. Exercice 3.1 : ajouter une chanson
addBtn.addEventListener("click", function () {

    const song = songInput.value.trim();

    if (song !== "") {
        addSong(song);

        songInput.value = "";

        playlistSection.classList.remove("hidden");

        showMessage("Chanson ajoutée avec succès ! 🎉", "green");

        filterSongs();

    } else {
        showMessage("Veuillez écrire une chanson !", "red");
    }
});

// 11. Exercice 3.2 : rechercher une chanson
function filterSongs() {

    const search = searchInput.value.toLowerCase();

    const songs = playlist.querySelectorAll("li");

    let found = 0;

    for (let i = 0; i < songs.length; i++) {

        const songText = songs[i].textContent.toLowerCase();

        if (songText.includes(search)) {
            songs[i].style.display = "flex";
            found++;
        } else {
            songs[i].style.display = "none";
        }
    }

    if (found === 0 && songs.length > 0) {
        noResults.classList.remove("hidden");
    } else {
        noResults.classList.add("hidden");
    }
}

searchInput.addEventListener("input", filterSongs);
