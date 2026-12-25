const pesanUtama = `Hii!! Aku mau bilang sesuatu nihhh, hehhee, maaf kalau buat kamu risih, tapi aku udah mendam ini cukup lama, huhuuu....

Yahhh, Kamu bener, Aku suka sama Kamu. Aku enggak tau pasti kenapa Aku bisa sesuka ini sama Kamu, tapi Aku beneran suka sama Kamu. Selamat, Kamu udah buat Aku suka sama Kamu🙃. 

Aku udah coba buat tahan dan pendam aja hal ini, tapi ternyata enggak bisa, hehhee. 

Aku udah tau Kamu memang gak ada rasa suka sama Aku(sedikitpun), karena Aku udah tau sejak awal kalau kamu gak suka sama siapa-siapa dan lagi gak mau(bener gakk??, kalau salah kasih tau yaa), yahh, lagi pula apa yang menarik dari Aku, NOTHING. Tapi entah kenapa, Aku tetap suka sama Kamu, walaupun tau endingnya, bahkan malah makin suka, hehhee. Kamu adalah satu-satunya perempuan yang bisa buat Aku sampai kayak gini(bukan cuma rasa sukanya aja, ada hal lain juga yang berhasil kamu ubah darikuu) sejauh ini, karena Aku belum pernah sampai kayak gini karena suka sama orang(gak pernah sekalipun). 

Aku senang banget bisa chatan sama Kamu(kadang kadang juga ngomong satu sama lain, walaupun karena terpaksa mungkin, huhhuu), karena Aku jarang terlalu banyak cerita dan chatan sama orang lain, bahkan sama orang tua Aku juga. 

Thank Youu yaahh, sekali lagi maaf, kalau bisa jangan sampai hal ini buat relationship kita memburuk😇, soalnya aku udah senang banget dengan semua hal ini, walaupun mungkin Kamu..., yahh, lumayan risih lah, karena Aku chat random gak jelas kadang-kadang, Aku juga sering buat Kamu kesal karena masalah sedikit Aku sampai gak balas chat Kamuu, sering hapus chat kalau Kamu balasnya telat sikit, huhhhuu, I'm so sorry for that. 

Sebenarnya masih banyak yang mau Aku bilang, tapi segitu aja dulu, kalau Kamu ada mau nanya sesuatu, chat aja yaa.`;

// --- PENGATURAN YOUTUBE PLAYER (MULTO - CUP OF JOE) ---
let player;
let isPlaying = false;
const musicBtn = document.getElementById('musicBtn');

function onYouTubeIframeAPIReady() {
  player = new YT.Player('yt-player', {
    height: '0',
    width: '0',
    videoId: 'UESlzS1vp-8', // ID Resmi Audio Multo - Cup of Joe
    playerVars: {
      autoplay: 0,
      controls: 0,
      loop: 1,
      playlist: 'UESlzS1vp-8',
      playsinline: 1
    },
    events: {
      onReady: function() {
        // Siap diputar saat disentuh
      }
    }
  });
}

function playMusic() {
  if (player && typeof player.playVideo === 'function' && !isPlaying) {
    player.setVolume(100);
    player.playVideo();
    isPlaying = true;
    musicBtn.classList.add('playing');
    musicBtn.innerText = '🎵';
  }
}

// Putar otomatis saat layar disentuh atau diklik di mana saja
document.addEventListener('click', playMusic, { once: true });
document.addEventListener('touchstart', playMusic, { once: true });

// Kontrol tombol musik (Play / Pause)
function toggleMusic(event) {
  event.stopPropagation();
  if (!player || typeof player.getPlayerState !== 'function') return;
  
  if (isPlaying) {
    player.pauseVideo();
    isPlaying = false;
    musicBtn.classList.remove('playing');
    musicBtn.innerText = '🔇';
  } else {
    player.playVideo();
    isPlaying = true;
    musicBtn.classList.add('playing');
    musicBtn.innerText = '🎵';
  }
}

// Generate Bintang Latar Belakang
const starsContainer = document.getElementById('stars');
for (let i = 0; i < 60; i++) {
  const star = document.createElement('div');
  star.className = 'star';
  const size = Math.random() * 2.5 + 1 + 'px';
  star.style.width = size;
  star.style.height = size;
  star.style.top = Math.random() * 100 + '%';
  star.style.left = Math.random() * 100 + '%';
  star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
  starsContainer.appendChild(star);
}

// Fungsi Membuka Kartu
function openMessage() {
  playMusic();
  document.getElementById('startCard').style.display = 'none';
  document.getElementById('messageBox').style.display = 'block';
  typeWriter();
}

// Efek Mengetik Otomatis
const chars = Array.from(pesanUtama);
let i = 0;
function typeWriter() {
  const target = document.getElementById('typingText');
  if (i < chars.length) {
    target.textContent += chars[i];
    target.scrollTop = target.scrollHeight;
    i++;
    setTimeout(typeWriter, 22);
  } else {
    document.getElementById('btnGroup').classList.add('show');
  }
}

function replayText() {
  i = 0;
  document.getElementById('typingText').textContent = '';
  document.getElementById('btnGroup').classList.remove('show');
  typeWriter();
}

// Efek Partikel Melayang saat Klik Tombol
function spawnLove() {
  const icons = ['✨', '🌸', '💜', '🦋', '🤍'];
  for (let j = 0; j < 15; j++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'floating-particle';
      el.innerText = icons[Math.floor(Math.random() * icons.length)];
      el.style.left = (Math.random() * 80 + 10) + 'vw';
      el.style.bottom = '20px';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 2500);
    }, j * 100);
  }
}
