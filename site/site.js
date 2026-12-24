'use strict';

const nav = document.querySelector('#nav');
const menu = document.querySelector('.toggle');
document.documentElement.classList.add('js');
menu.hidden = false;
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector('header').addEventListener('focusout', event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
window.matchMedia('(max-width: 700px)').addEventListener('change', () => setMenu(false));

const list = document.querySelector('.role-list');
const buttons = [...list.querySelectorAll('button')];
const result = document.querySelector('.result');
function selectRole(current) {
  result.textContent = '';
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === current));
    document.getElementById(button.getAttribute('aria-controls')).hidden = button !== current;
  }
}
for (const button of buttons) button.addEventListener('click', () => selectRole(button));
selectRole(buttons[0]);
list.hidden = false;

for (const copy of document.querySelectorAll('.copy')) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const question = copy.previousElementSibling;
    try {
      await navigator.clipboard.writeText(question.textContent);
      if (!copy.parentElement.hidden) result.textContent = 'Question copied.';
    } catch {
      if (copy.parentElement.hidden) return;
      const range = document.createRange();
      range.selectNodeContents(question);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      result.textContent = 'Question selected. Use your device’s Copy command.';
    }
  });
}
