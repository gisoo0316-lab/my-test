document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

document.getElementById('menuToggle').addEventListener('click', function () {
  document.getElementById('navLinks').classList.toggle('open');
});

document.getElementById('startBtn').addEventListener('click', function () {
  var name = document.getElementById('siteName').value.trim();
  var region = document.getElementById('siteRegion').value.trim();
  var message = document.getElementById('message');

  if (!name || !region) {
    message.textContent = '현장명과 지역을 입력해 주세요.';
    message.style.background = '#fdecea';
    message.style.color = '#a12622';
  } else {
    message.textContent = name + ' (' + region + ') 현장 진단을 시작합니다.';
    message.style.background = '#eef6ee';
    message.style.color = '#256029';
  }
  message.hidden = false;
});
