const headerImage = document.querySelector('.header-content img');

headerImage.addEventListener('click', (e) => {
  headerImage.classList.add('bounce');
})

headerImage.addEventListener('animationend', (e) => {
  headerImage.classList.remove('bounce');
})