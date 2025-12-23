const blocks = document.querySelectorAll('.question-block');

blocks.forEach(block => {
  const button = block.querySelector('.question');
  const icon = block.querySelector('.icon');
  const answer = block.querySelector('.answer');

  button.addEventListener('click', () => {
    const isOpen = block.classList.contains('active');

    blocks.forEach(b => {
      b.classList.remove('active');
      b.querySelector('.question').setAttribute('aria-expanded', 'false');
      b.querySelector('.icon').src = 'assets/images/icon-plus.svg';
    });

    if (!isOpen) {
      block.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
      icon.src = 'assets/images/icon-minus.svg';
    }
  });
});
