


const links = document.querySelectorAll('.nav__list .nav__link'); 
const bars = document.querySelector('.bars');
const navList = document.querySelector('.nav__list');


links.forEach(link => {
    link.addEventListener('click', (e) => {
       
        if (!link.closest('.nav__logo')) { 
        

            
            links.forEach(l => l.classList.remove('active'));
            
          
            link.classList.add('active');

    
            if (navList.classList.contains('open')) {
                navList.classList.remove('open');
                bars.classList.remove('open');
            }
        }
    });
});


bars.addEventListener('click', () => {
    bars.classList.toggle('open');
    navList.classList.toggle('open');
});



const playBtn = document.getElementById("playBtn");
const bgMusic = document.getElementById("bgMusic");
const musicSelect = document.getElementById("musicSelect");
let isPlaying = false;

musicSelect.addEventListener("change", () => {
  bgMusic.src = musicSelect.value;
  if (isPlaying) bgMusic.play();
});

playBtn.addEventListener("click", () => {
  if (!isPlaying) {
    bgMusic.src = musicSelect.value;
    bgMusic.play();
    playBtn.textContent = "⏸ Pause";
    isPlaying = true;
  } else {
    bgMusic.pause();
    playBtn.textContent = "🔊 Play";
    isPlaying = false;
  }
});

