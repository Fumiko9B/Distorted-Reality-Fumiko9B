document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menu Toggle ---
    const burger = document.getElementById('burger-menu');
    const nav = document.querySelector('nav');
    const navLinks = document.querySelectorAll('.nav-links a');

    burger.addEventListener('click', () => {
        nav.classList.toggle('active');
        // Optional: Add class to change burger icon to X
        burger.classList.toggle('open'); 
    });

    // Close menu when a link is clicked (important for mobile UX)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 992) {
                nav.classList.remove('active');
                burger.classList.remove('open');
            }
        });
    });

    // --- 2. Music Player Functionality ---
    const playButtons = document.querySelectorAll('.play-btn');
    const musicPlayer = document.getElementById('music-player');
    const audioSource = document.getElementById('audio-source');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const currentSongInfo = document.getElementById('current-song-info');

    let isPlaying = false;

    // Toggle Play/Pause function
    const togglePlay = () => {
        if (isPlaying) {
            audioSource.pause();
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        } else {
            audioSource.play();
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        }
        isPlaying = !isPlaying;
    };

    // Event listener for Play buttons on music cards
    playButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const musicCard = e.target.closest('.music-card');
            const songTitle = musicCard.querySelector('h4').textContent;
            const songArtist = musicCard.querySelector('p').textContent;
            const songUrl = button.getAttribute('data-song');

            // Set New Audio Source
            audioSource.src = `images/${songUrl}`; 
            currentSongInfo.textContent = `Now Playing: ${songTitle} - ${songArtist}`;
            
            // Show Player
            musicPlayer.classList.add('active');
            
            // Play (reset status play to ensure it starts)
            audioSource.load();
            isPlaying = false; 
            togglePlay(); 
        });
    });

    // Event listener for the global Play/Pause button
    playPauseBtn.addEventListener('click', togglePlay);

    // --- 3. Simple Scroll Reveal Animation (Intersection Observer) ---
    const sections = document.querySelectorAll('.section-padding');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add 'in-view' class to trigger CSS transition
                entry.target.classList.add('in-view');
                // Stop observing once viewed
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 }); 

    sections.forEach(section => {
        observer.observe(section);
    });

    // Ensure Hero Section is visible on load
    document.getElementById('home').classList.add('in-view');
});