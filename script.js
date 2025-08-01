let noClickCount = 0;
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

noBtn.addEventListener("click", () => {
  noClickCount++;

  // Hayır butonunu ekran boyutuna göre rastgele konuma taşı
  const maxX = window.innerWidth - noBtn.offsetWidth;
  const maxY = window.innerHeight - noBtn.offsetHeight;
  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);
  noBtn.style.position = "absolute";
  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;

  // Evet butonunu her tıklamada daha da büyüt
  const newSize = 16 + noClickCount * 10;
  yesBtn.style.fontSize = `${newSize}px`;

  // Hayır yazısını sırayla değiştir
  const messages = [
    "Emin misin?",
    "Gerçekten mi?",
    "Yapma ama 😢",
    "Bak üzülüyorum...",
    "Son kararın mı?",
    "Lütfen düşün biraz 🥺"
  ];
  if (noClickCount < messages.length) {
    noBtn.textContent = messages[noClickCount];
  }

  // 6. tıklamada evet butonu tüm ekranı kaplasın
  if (noClickCount >= 6) {
    yesBtn.style.position = "fixed";
    yesBtn.style.top = "0";
    yesBtn.style.left = "0";
    yesBtn.style.width = "100vw";
    yesBtn.style.height = "100vh";
    yesBtn.style.fontSize = "8vw";
    yesBtn.style.padding = "0";
    yesBtn.style.margin = "0";
    yesBtn.style.zIndex = "9999";
    yesBtn.style.borderRadius = "0";
    yesBtn.style.backgroundColor = "#ff5eab";
    yesBtn.style.color = "white";
    yesBtn.style.transition = "all 0.5s ease-in-out";
    yesBtn.textContent = "EVEEEET ❤️";
  }
});

yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="text-align: center; padding-top: 20%;">
      <h1 style="font-size: 3em;">Yaa çok sevindim ❤️</h1>
      <p style="font-size: 2em;">💖 Seni çok seviyorum 🥹💕</p>
    </div>
  `;
});
