const pages = document.querySelectorAll('.page');
let pageIndex = 0;
// Show page safely
function showPage(index) {
 pages.forEach(p => p.classList.remove('active'));
 pages[index].classList.add('active');
 runTyping(pages[index]);
}
// Continue button (FIXED)
function nextPage() {
 if (pageIndex < pages.length - 1) {
   pageIndex++;
   showPage(pageIndex);
 }
}
// Typing animation (isolated per page)
function runTyping(page) {
 const items = page.querySelectorAll('.type');
 let delay = 0;
 items.forEach(el => {
   const text = el.dataset.text;
   el.textContent = '';
   setTimeout(() => {
     let i = 0;
     const timer = setInterval(() => {
       el.textContent += text.charAt(i);
       i++;
       if (i >= text.length) clearInterval(timer);
     }, 50);
   }, delay);
   delay += text.length * 55 + 300;
 });
}
// NO button dodge
function moveNo() {
 const btn = document.getElementById('noBtn');
 btn.style.transform =
   `translate(${Math.random()*120 - 60}px, ${Math.random()*120 - 60}px)`;
}
// YES action
function yes() {
 pageIndex = pages.length - 1;
 showPage(pageIndex);
 launchConfetti();
}
// Confetti
function launchConfetti() {
 for (let i = 0; i < 120; i++) {
   const c = document.createElement('span');
   c.style.left = Math.random() * 100 + 'vw';
   c.style.background =
     ['#ff4f9a', '#ffd1dc', '#fff'][Math.floor(Math.random()*3)];
   c.style.animationDuration = Math.random()*2 + 2 + 's';
   document.getElementById('confetti').appendChild(c);
   setTimeout(() => c.remove(), 3000);
 }
}
// Floating hearts & balloons
setInterval(() => {
 const s = document.createElement('span');
 s.innerHTML = Math.random() > 0.5 ? '❤️' : '🎈';
 s.style.left = Math.random() * 100 + 'vw';
 s.style.animationDuration = Math.random()*5 + 5 + 's';
 document.querySelector('.floating').appendChild(s);
 setTimeout(() => s.remove(), 8000);
}, 600);
// Init
showPage(0);