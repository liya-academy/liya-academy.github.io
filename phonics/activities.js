const choices = document.querySelector('.choices');
const feedback = document.querySelector('.feedback');
choices.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.classList.contains('listen')) {
    const word = new SpeechSynthesisUtterance(button.dataset.word);
    word.lang = 'en'; word.rate = 0.85;
    word.onerror = () => { feedback.textContent = 'Read this word aloud together: ' + word.text; };
    speechSynthesis.cancel(); speechSynthesis.speak(word);
    return;
  }
  choices.querySelectorAll('.pick').forEach(pick => pick.setAttribute('aria-pressed', String(pick === button)));
  feedback.textContent = button.textContent === choices.dataset.answer
    ? 'Yes! Say “' + choices.dataset.answer + '” once more.'
    : 'Try again. Say the words slowly and listen for the sound.';
});
if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
  choices.querySelectorAll('.listen').forEach(button => { button.hidden = false; });
}

if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
  document.querySelectorAll('.word-tap, .sound-tip').forEach(element => { element.hidden = false; });
  document.addEventListener('click', event => {
    const card = event.target.closest('.word-tap');
    if (!card) return;
    const voice = new SpeechSynthesisUtterance(card.dataset.word);
    voice.lang = 'en'; voice.rate = 0.85;
    speechSynthesis.cancel(); speechSynthesis.speak(voice);
  });
}
