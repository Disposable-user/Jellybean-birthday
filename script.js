const memories = [
  { type: 'image', label: 'photo 01', src: 'assets/images/first_edit.png', mediaClass: 'show-whole-image', message: 'Happiest birthday to the person who is always anxious and overthinking...' },
  { type: 'image', label: 'photo 02', src: 'assets/images/second_edit.png', message: 'Happiest birthday to the person who is always 😼...' },
  {
    type: 'music',
    label: 'Your tiny mixtape',
    message: 'Happiest birthday to our very own playback singer 😊(I couldnt find files of other songs, Sorry 😭😭)...',
    tracks: [
      { title: 'Olave Olave', artist: 'Manya N K', src: 'assets/audio/olave olave.mp3', cover: 'assets/images/olave olave cover.jpg' },
      { title: 'Modalasala Manadolage', artist: 'Manya N K', src: 'assets/audio/modalasala manadolage.mp3', cover: 'assets/images/modalasala manadolage cover.png' }
    ]
  },
  { type: 'image', label: 'photo 04', src: 'assets/images/third_edit.jpeg', message: 'Happiest birthday to the person who has achieved everything she has wished for so far...' }
];

const achievements = [
  { date: '10 August, 2020', title: 'Proving everyone wrong', image: 'assets/images/results_page.png', note: 'On this day, the class 10th results were announced and those score was a testament for all the efforts and conviction you have for your goal, you have proved yourself infront of everyone who has ever doubted you and your potential.' },
  { date: '16 July 2025', title: 'The kickstart', image: 'assets/images/internship_offer_letter.png', imageClass: 'show-whole-on-mobile', note: 'One this day, you received your first internship offer letter, your honest efforts and hardwork once again proved your worth, an huge milestone in your life.' },
  { date: 'December 2025', title: 'The much needed recognition', image: 'assets/videos/newsletter_underline.gif', note: 'On this day, the college recognized the selection of the paper to the prestigious springer publication.' },
  { date: '06 June 2026', title: 'The 4 year payoff', image: 'assets/videos/graduation.gif', note: 'This day needs no introduction..., the official marking of Er.' },
  { date: '06 August 2026', title: 'Invitation for alumni meet', images: ['assets/images/alumni_judge.jpg', 'assets/images/appreciation.png', 'assets/images/goodies.jpg'], note: 'The invitation to judge others work is a proof that your work in research was substantial and well sought out by others, keep up this attitude and continue to work.' },
  { date: '09 September 2026', title: 'Making it official', image: 'assets/videos/springer_underline.gif', note: 'On this day, the paper was officially published in the springer journal, further cementing your achievements forever on the internet.' },
  { date: '?', title: 'The next chapter', image: 'assets/images/sign.png', imageClass: 'show-whole-on-mobile', noteHtml: 'All the slides shown up until this point are not to list out your achievements, but a reminder of what you already have inside you. Some things in life are not meant to be rushed, a single .Er tag cost you 4 years of your life and countless work hours, on a similar note, your UPSC journey may take you on a undefined trip, but remember who you truly are. The relentless drive to prove to those who have wronged you, the relentless drive to shape the best of you, is what makes <strong>MANYA</strong>. You have proved yourself from time to time, and with such good traits of yours, we truly believe you can achieve this too.<br><br>There is a life beyond studies, there is a life beyond engineering, there is a life beyond UPSC, dont get too tangled in this, take care of your mental and physical health, keeping aside all this fluff, wishing you a very happiest birthday jellybean.' }
  ];

const intro = document.querySelector('#intro-screen');
const memoriesScreen = document.querySelector('#memories-screen');
const deck = document.querySelector('#card-deck');
const count = document.querySelector('#card-count');
const hint = document.querySelector('#swipe-hint');
const timelineScreen = document.querySelector('#timeline-screen');
const timelineMarkers = document.querySelector('#timeline-markers');
const timelineProgress = document.querySelector('#timeline-progress');
const timelineCardHolder = document.querySelector('#timeline-card-holder');
const timelineCount = document.querySelector('#timeline-count');
const timelinePreviousButton = document.querySelector('#timeline-previous-button');
const timelineNextButton = document.querySelector('#timeline-next-button');
let activeIndex = 0;
let pointerStart = null;
let timelineIndex = 0;

function mediaElement(memory) {
  if (memory.type === 'music') return musicPlayer(memory);
  const media = document.createElement(memory.type === 'video' ? 'video' : 'img');
  media.src = memory.src;
  media.alt = memory.type === 'video' ? 'Birthday video placeholder' : 'Birthday memory placeholder';
  if (memory.mediaClass) media.classList.add(memory.mediaClass);
  if (memory.type === 'video') { media.controls = true; media.muted = true; media.loop = true; media.playsInline = true; }
  return media;
}

function musicPlayer(memory) {
  const player = document.createElement('div');
  player.className = 'cassette-player';
  const audio = document.createElement('audio');
  audio.preload = 'metadata';
  let trackIndex = 0;

  player.innerHTML = `
    <p class="mixtape-title">for your ears only</p>
    <div class="cassette-shell">
      <div class="cassette-window"><img class="cassette-cover" alt="Album cover" src="${memory.tracks[0].cover}" /></div>
      <div class="cassette-label">birthday mixtape</div>
      <div class="cassette-reels"><i></i><i></i></div>
    </div>
    <div class="album-heading"><span>playlist · 2 tracks</span><strong>Manya N K</strong></div>
    <div class="music-controls">
      <button class="play-toggle" type="button" aria-label="Play selected song">▶</button>
      <span class="now-playing">choose a track</span>
    </div>
    <p class="playlist-label">Choose a song</p>
    <div class="track-list"></div>`;
  player.append(audio);

  const cover = player.querySelector('.cassette-cover');
  const nowPlaying = player.querySelector('.now-playing');
  const playButton = player.querySelector('.play-toggle');
  const trackList = player.querySelector('.track-list');
  const selectTrack = (index, autoplay = false) => {
    trackIndex = index;
    const track = memory.tracks[index];
    audio.src = track.src;
    cover.src = track.cover;
    nowPlaying.textContent = `${track.title} · ${track.artist}`;
    trackList.querySelectorAll('button').forEach((button, buttonIndex) => button.classList.toggle('is-selected', buttonIndex === index));
    if (autoplay) audio.play().catch(() => {});
  };
  memory.tracks.forEach((track, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'track-button';
    button.innerHTML = `<img src="${track.cover}" alt=""><span class="track-number">${String(index + 1).padStart(2, '0')}</span><span class="track-details"><b>${track.title}</b><small>${track.artist}</small></span><span class="track-play" aria-hidden="true">▶</span>`;
    button.addEventListener('click', () => selectTrack(index, true));
    trackList.append(button);
  });
  playButton.addEventListener('click', () => {
    if (!audio.src) selectTrack(trackIndex);
    if (audio.paused) audio.play().catch(() => {}); else audio.pause();
  });
  audio.addEventListener('play', () => { playButton.textContent = 'Ⅱ'; playButton.setAttribute('aria-label', 'Pause selected song'); });
  audio.addEventListener('pause', () => { playButton.textContent = '▶'; playButton.setAttribute('aria-label', 'Play selected song'); });
  audio.addEventListener('ended', () => { if (trackIndex < memory.tracks.length - 1) selectTrack(trackIndex + 1, true); });
  selectTrack(0);
  return player;
}

function renderDeck() {
  deck.innerHTML = '';
  deck.classList.toggle('is-music-deck', memories[activeIndex]?.type === 'music');
  memories.slice(activeIndex).reverse().forEach((memory, reverseOffset) => {
    const index = memories.length - 1 - reverseOffset;
    const card = document.querySelector('#memory-template').content.firstElementChild.cloneNode(true);
    if (memory.type === 'music') card.classList.add('music-card');
    card.dataset.index = index;
    card.querySelector('.media-wrap').append(mediaElement(memory));
    const label = document.createElement('span'); label.className = 'media-label'; label.textContent = memory.label;
    card.querySelector('.media-wrap').append(label);
    card.querySelector('.memory-number').textContent = memory.type === 'music' ? 'a note for you' : `memory ${String(index + 1).padStart(2, '0')}`;
    card.querySelector('.memory-message').textContent = memory.message;
    if (index === activeIndex) { card.classList.add('active'); attachSwipe(card); }
    else if (index === activeIndex + 1) card.classList.add('is-next');
    deck.append(card);
  });
  count.textContent = `${Math.min(activeIndex + 1, memories.length)} / ${memories.length}`;
  hint.hidden = activeIndex > 0;
  if (activeIndex >= memories.length) showComplete();
}

function moveCard(direction) {
  if (activeIndex >= memories.length) return;
  const active = deck.querySelector('.active');
  if (!active) return;
  active.style.transition = 'transform .32s ease, opacity .32s ease';
  active.style.transform = `translateX(${direction * 130}%) rotate(${direction * 15}deg)`;
  active.style.opacity = '0';
  setTimeout(() => { activeIndex++; renderDeck(); }, 280);
}

function attachSwipe(card) {
  card.addEventListener('pointerdown', (event) => {
    if (event.target.closest('video, audio, button')) return;
    pointerStart = { x: event.clientX, y: event.clientY };
    card.setPointerCapture(event.pointerId);
    card.style.transition = 'none';
  });
  card.addEventListener('pointermove', (event) => {
    if (!pointerStart) return;
    const dx = event.clientX - pointerStart.x;
    card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
  });
  card.addEventListener('pointerup', (event) => {
    if (!pointerStart) return;
    const dx = event.clientX - pointerStart.x;
    pointerStart = null;
    if (Math.abs(dx) > 85) moveCard(Math.sign(dx));
    else { card.style.transition = 'transform .2s ease'; card.style.transform = ''; }
  });
  card.addEventListener('pointercancel', () => { pointerStart = null; card.style.transform = ''; });
}

function showComplete() {
  memoriesScreen.hidden = true;
  timelineScreen.hidden = false;
  timelineIndex = 0;
  renderTimeline();
}

function renderTimeline() {
  const achievement = achievements[timelineIndex];
  const progress = achievements.length > 1 ? (timelineIndex / (achievements.length - 1)) * 100 : 0;
  timelineProgress.style.width = `${progress}%`;
  timelineMarkers.innerHTML = '';
  achievements.forEach((item, index) => {
    const marker = document.createElement('span');
    marker.className = `timeline-marker${index === timelineIndex ? ' is-active' : ''}`;
    marker.setAttribute('aria-label', item.date);
    const date = document.createElement('time'); date.textContent = item.date;
    marker.append(date);
    timelineMarkers.append(marker);
  });
  const card = document.querySelector('#timeline-template').content.firstElementChild.cloneNode(true);
  const imageWrap = card.querySelector('.timeline-image-wrap');
  if (achievement.images) {
    card.classList.add('gallery-achievement-card');
    const gallery = document.createElement('div');
    gallery.className = 'achievement-gallery';
    const image = document.createElement('img');
    image.className = 'gallery-image';
    const previous = document.createElement('button');
    previous.className = 'gallery-arrow gallery-previous'; previous.type = 'button'; previous.textContent = '‹'; previous.setAttribute('aria-label', 'Previous image');
    const next = document.createElement('button');
    next.className = 'gallery-arrow gallery-next'; next.type = 'button'; next.textContent = '›'; next.setAttribute('aria-label', 'Next image');
    const counter = document.createElement('span'); counter.className = 'gallery-counter';
    let galleryIndex = 0;
    const updateGallery = () => {
      image.src = achievement.images[galleryIndex];
      image.alt = `${achievement.title}, image ${galleryIndex + 1}`;
      counter.textContent = `${galleryIndex + 1} / ${achievement.images.length}`;
      previous.disabled = galleryIndex === 0;
      next.disabled = galleryIndex === achievement.images.length - 1;
    };
    previous.addEventListener('click', () => { galleryIndex--; updateGallery(); });
    next.addEventListener('click', () => { galleryIndex++; updateGallery(); });
    gallery.append(image, previous, next, counter);
    imageWrap.append(gallery);
    updateGallery();
  } else {
    const image = document.createElement('img');
    image.src = achievement.image; image.alt = `${achievement.title} image`;
    if (achievement.imageClass) image.classList.add(achievement.imageClass);
    imageWrap.append(image);
  }
  card.querySelector('.timeline-date').textContent = achievement.date;
  card.querySelector('.timeline-heading').textContent = achievement.title;
  const note = card.querySelector('.timeline-note');
  if (achievement.noteHtml) note.innerHTML = achievement.noteHtml;
  else note.textContent = achievement.note;
  timelineCardHolder.replaceChildren(card);
  timelineCount.textContent = `${timelineIndex + 1} / ${achievements.length}`;
  timelinePreviousButton.disabled = timelineIndex === 0;
  timelineNextButton.disabled = timelineIndex === achievements.length - 1;
  attachTimelineSwipe(card);
}

function moveTimeline(direction) {
  const nextIndex = timelineIndex + direction;
  if (nextIndex < 0 || nextIndex >= achievements.length) return;
  timelineIndex = nextIndex;
  renderTimeline();
}

function attachTimelineSwipe(card) {
  let startX = null;
  card.addEventListener('pointerdown', (event) => {
    if (event.target.closest('button')) return;
    startX = event.clientX;
    card.setPointerCapture(event.pointerId);
  });
  card.addEventListener('pointerup', (event) => {
    if (startX === null) return;
    const dx = event.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 60) moveTimeline(dx < 0 ? 1 : -1);
  });
  card.addEventListener('pointercancel', () => { startX = null; });
}

document.querySelector('#start-button').addEventListener('click', () => { intro.hidden = true; memoriesScreen.hidden = false; activeIndex = 0; renderDeck(); });
document.querySelector('#back-button').addEventListener('click', () => { memoriesScreen.hidden = true; intro.hidden = false; });
document.querySelector('#next-button').addEventListener('click', () => moveCard(1));
document.querySelector('#previous-button').addEventListener('click', () => { if (activeIndex > 0) { activeIndex--; renderDeck(); } });
document.querySelector('#timeline-back-button').addEventListener('click', () => { timelineScreen.hidden = true; memoriesScreen.hidden = false; activeIndex = memories.length - 1; renderDeck(); });
timelinePreviousButton.addEventListener('click', () => moveTimeline(-1));
timelineNextButton.addEventListener('click', () => moveTimeline(1));

const catCursor = document.querySelector('.cat-cursor');
document.addEventListener('pointermove', (event) => {
  catCursor.style.transform = `translate(${event.clientX - 9}px, ${event.clientY - 10}px)`;
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
  if (!memoriesScreen.hidden) moveCard(event.key === 'ArrowRight' ? 1 : -1);
  if (!timelineScreen.hidden) moveTimeline(event.key === 'ArrowRight' ? 1 : -1);
});

// Visit notification: replace this with your deployed Google Apps Script /exec URL.
// Leave it empty to keep notifications disabled.
const visitNotificationUrl = 'https://script.google.com/macros/s/AKfycbzFDUYrkZe4km6ayuIv63oWLAmvMk60SrhQTkzVAVUYVRd1dwenIdolO3iwMBdbAObV2A/exec';

function notifyVisit() {
  if (!visitNotificationUrl) return;

  const notificationKey = 'birthday-surprise-visit-notified';
  if (sessionStorage.getItem(notificationKey)) return;

  const visitDetails = {
    page: window.location.pathname,
    visitedAt: new Date().toISOString(),
    referrer: document.referrer || 'Direct visit',
    language: navigator.language || 'Unknown',
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown',
    screen: `${screen.width}x${screen.height}`,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    device: navigator.maxTouchPoints > 0 ? 'Touch device' : 'Desktop or laptop',
    browser: navigator.userAgent
  };

  fetch(visitNotificationUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(visitDetails)
  }).catch(() => {});

  sessionStorage.setItem(notificationKey, 'true');
}

notifyVisit();
