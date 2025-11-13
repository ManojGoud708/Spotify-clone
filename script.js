const tracks = [
  { title: "Demo Track 1", artist: "Manoj", src: "tracks/track1.wav", cover: "assets/cover-placeholder.png" },
  { title: "Demo Track 2", artist: "Manoj", src: "tracks/track1.wav", cover: "assets/cover-placeholder.png" }
];

let current = 0;
const audio = new Audio();
audio.preload = "metadata";

const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const coverEl = document.getElementById('cover');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const cur = document.getElementById('cur');
const dur = document.getElementById('dur');
const volume = document.getElementById('volume');
const tracksGrid = document.getElementById('tracksGrid');

function loadTrack(i){
  current = i;
  audio.src = tracks[i].src;
  titleEl.textContent = tracks[i].title;
  artistEl.textContent = tracks[i].artist;
  coverEl.src = tracks[i].cover;
  audio.load();
  audio.onloadedmetadata = ()=>{
    dur.textContent = formatTime(audio.duration);
  };
  highlightCard();
}

function playPause(){
  if(audio.paused){ audio.play(); playBtn.textContent = '⏸'; }
  else { audio.pause(); playBtn.textContent = '▶'; }
}

playBtn.addEventListener('click', playPause);
prevBtn.addEventListener('click', ()=>{ changeTrack((current-1+tracks.length)%tracks.length); });
nextBtn.addEventListener('click', ()=>{ changeTrack((current+1)%tracks.length); });
volume.addEventListener('input', ()=>{ audio.volume = volume.value; });

function changeTrack(i){
  loadTrack(i);
  audio.play();
  playBtn.textContent = '⏸';
}

audio.ontimeupdate = ()=>{
  if(audio.duration){
    const percent = (audio.currentTime/audio.duration)*100;
    progress.value = percent;
    cur.textContent = formatTime(audio.currentTime);
  }
};

progress.addEventListener('input', ()=>{
  if(audio.duration){
    audio.currentTime = (progress.value/100)*audio.duration;
  }
});

function formatTime(t){
  if(!t||isNaN(t)) return "0:00";
  const m = Math.floor(t/60);
  const s = Math.floor(t%60).toString().padStart(2,'0');
  return `${m}:${s}`;
}

function highlightCard(){
  const cards = document.querySelectorAll('.track-card');
  cards.forEach((c, idx)=> c.classList.toggle('active', idx===current));
}

// build grid
tracks.forEach((tr, i)=>{
  const el = document.createElement('div');
  el.className = 'track-card';
  el.innerHTML = `<div class="cover">🎵</div><div class="track-title">${tr.title}</div><div class="track-artist">${tr.artist}</div>`;
  el.addEventListener('click', ()=> changeTrack(i));
  tracksGrid.appendChild(el);
});

// initialize
loadTrack(0);
audio.volume = volume.value;
