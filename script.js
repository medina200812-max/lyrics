const searchBtn = document.getElementById("searchBtn");
const artistInput = document.getElementById("artist");
const songInput = document.getElementById("song");
const lyricsDiv = document.getElementById("lyrics");

searchBtn.addEventListener("click", async function () {
  const artist = artistInput.value.trim();
  const song = songInput.value.trim();
  if (!artist || !song) {
    lyricsDiv.textContent = "enter artist and song name";
  }
  if (!artist) {
    lyricsDiv.textContent = "enter artist name";
  }
  if (!song) {
    lyricsDiv.textContent = "enter song name";
  }

  const response = await fetch(`https://api.lyrics.ovh/v1/${artist}/${song}`);
  const data = await response.json();
  if (data.lyrics) {
    lyricsDiv.textContent = data.lyrics;
  } else {
    lyricsDiv.textContent = "not found";
  }
});
