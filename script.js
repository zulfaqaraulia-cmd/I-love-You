/* ===================================================================
   UNTUK LAMISA — SCRIPT.JS
   Semua bagian diberi komentar supaya mudah dimodifikasi.
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* =================================================================
     1. TYPEWRITER ANIMATION (Hero Text)
     ================================================================= */
  const typewriterEl = document.getElementById('typewriter-text');

  // GANTI TEKS SAMBUTAN DI SINI:
  const typewriterMessage = "Halo, Lamisa. Sebuah ruang kecil yang kubuat khusus untuk menyimpan setiap kenangan indah kita";

  let twIndex = 0;
  const typingSpeed = 45; // ms per karakter — kecilkan angka untuk efek lebih cepat

  function typeWriterEffect() {
    if (twIndex < typewriterMessage.length) {
      typewriterEl.textContent += typewriterMessage.charAt(twIndex);
      twIndex++;
      setTimeout(typeWriterEffect, typingSpeed);
    }
  }

  // Mulai sedikit delay supaya halaman terasa "membuka" dulu
  setTimeout(typeWriterEffect, 500);


  /* =================================================================
     2. ANNIVERSARY COUNT-UP CLOCK
     ================================================================= */

  // GANTI TANGGAL JADIAN DI SINI (format: Tahun, Bulan-1, Tanggal, Jam, Menit, Detik)
  // Catatan: bulan di JavaScript dimulai dari 0, jadi Januari = 0, Februari = 1, dst.
  const anniversaryDate = new Date(2026, 0, 1, 0, 0, 0); // 1 Januari 2026

  const elDays = document.getElementById('clock-days');
  const elHours = document.getElementById('clock-hours');
  const elMinutes = document.getElementById('clock-minutes');
  const elSeconds = document.getElementById('clock-seconds');

  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function updateAnniversaryClock() {
    const now = new Date();
    let diff = now - anniversaryDate; // selisih dalam milidetik

    // Jika tanggal anniversary belum tiba, tampilkan 0 (hindari angka negatif)
    if (diff < 0) diff = 0;

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    elDays.textContent = pad(days);
    elHours.textContent = pad(hours);
    elMinutes.textContent = pad(minutes);
    elSeconds.textContent = pad(seconds);
  }

  updateAnniversaryClock();
  setInterval(updateAnniversaryClock, 1000);


  /* =================================================================
     3. TIMELINE — efek aktif saat hover/tap (scale handled di CSS,
        sini hanya untuk dukungan tap di mobile / accessibility)
     ================================================================= */
  const timelineItems = document.querySelectorAll('.timeline-item');

  timelineItems.forEach(item => {
    item.addEventListener('click', () => {
      timelineItems.forEach(i => i.classList.remove('is-active'));
      item.classList.add('is-active');
    });
  });


  /* =================================================================
     4. FLIP CARDS — dukungan tap/klik untuk mobile (selain hover)
     ================================================================= */
  const flipCards = document.querySelectorAll('.flip-card');

  flipCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('is-flipped');
    });

    // Dukungan keyboard (Enter / Space) untuk aksesibilitas
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('is-flipped');
      }
    });
  });



  /* =================================================================
     6. FLOATING HEARTS EFFECT (klik di mana saja)
     ================================================================= */
  function spawnFloatingHeart(x, y) {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');

    // Variasi kecil ukuran & posisi horizontal supaya terlihat natural
    const size = 14 + Math.random() * 14;
    const driftX = (Math.random() - 0.5) * 60;
    const duration = 1000 + Math.random() * 800; // 1 - 1.8 detik

    heart.innerHTML = `
      <svg viewBox="0 0 24 24" fill="currentColor" width="${size}" height="${size}">
        <path d="M12 21s-7.5-4.6-10-9.3C.5 8 2 4.5 5.6 4c2-.3 3.7.6 4.9 2.3C11.7 4.6 13.4 3.7 15.4 4c3.6.5 5.1 4 3.6 7.7C16.5 16.4 12 21 12 21Z"/>
      </svg>
    `;

    heart.style.left = `${x - size / 2}px`;
    heart.style.top = `${y - size / 2}px`;
    heart.style.opacity = '1';

    document.body.appendChild(heart);

    // Animasi pakai Web Animations API: melayang ke atas + fade out
    const animation = heart.animate(
      [
        { transform: 'translate(0, 0) scale(0.8) rotate(0deg)', opacity: 1 },
        { transform: `translate(${driftX}px, -120px) scale(1.1) rotate(${driftX > 0 ? 15 : -15}deg)`, opacity: 0 }
      ],
      {
        duration: duration,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
      }
    );

    animation.onfinish = () => heart.remove();
  }

  document.addEventListener('click', (e) => {
    // Hindari spawn heart berlebihan kalau yang diklik adalah tombol play/progress bar
    // (opsional — tetap dibiarkan aktif di semua area sesuai permintaan: "klik di mana saja")
    spawnFloatingHeart(e.clientX, e.clientY);
  });


  /* =================================================================
     7. FADE-IN ON SCROLL (Intersection Observer)
     ================================================================= */
  const revealElements = document.querySelectorAll('.reveal, .section-head, .flip-card, .music-embed-card, .hero-photo-wrap, .hero-text');

  // Tambahkan kelas reveal secara dinamis ke elemen yang belum punya,
  // supaya semua section ikut animasi fade-in tanpa perlu edit HTML manual.
  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => observer.observe(el));

  // Hero text & photo langsung tampil saat load (tidak perlu menunggu scroll)
  const heroEls = document.querySelectorAll('.hero-text, .hero-photo-wrap');
  heroEls.forEach(el => {
    setTimeout(() => el.classList.add('is-visible'), 100);
  });

});