/**
 * Reverses the characters of a given string.
 * @param {string} str - The input string to reverse.
 * @returns {string} The reversed string.
 */
function reverse(str) {
  return str.split('').reverse().join('');
}

/**
 * Reads the input field value, reverses it,
 * and displays the result on the page.
 */
function reverseString() {
  const input = document.getElementById('inputText').value;

  if (!input.trim()) {
    alert('Please enter a text to reverse.');
    return;
  }

  const reversed = reverse(input);

  document.getElementById('resultText').textContent = reversed;

  const resultSection = document.getElementById('resultSection');
  resultSection.classList.remove('visible');
  // Force reflow so the animation re-triggers each time
  void resultSection.offsetWidth;
  resultSection.classList.add('visible');
}

/**
 * Copies the reversed result text to the clipboard
 * and shows brief confirmation feedback.
 */
function copyResult() {
  const text = document.getElementById('resultText').textContent;

  if (!text) return;

  navigator.clipboard.writeText(text).then(() => {
    const feedback = document.getElementById('copyFeedback');
    feedback.classList.add('show');
    setTimeout(() => feedback.classList.remove('show'), 1800);
  }).catch(() => {
    // Fallback for browsers that block clipboard API
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  });
}

// Allow triggering reverse with the Enter key
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('inputText').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') reverseString();
  });
});
