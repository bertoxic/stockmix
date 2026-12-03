const tour = document.querySelector('.tour');
const slides = Array.from(tour.querySelectorAll('[data-slide]'));
const controls = tour.querySelector('.dots');
const caption = tour.querySelector('#tour-caption');
controls.hidden = false;
controls.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const selected = Number(button.dataset.index);
  if (slides[selected] instanceof HTMLTemplateElement) {
    const frame = document.createElement('div');
    frame.className = 'slide';
    frame.append(slides[selected].content.cloneNode(true));
    slides[selected].replaceWith(frame);
    slides[selected] = frame;
  }
  slides.forEach((frame, index) => { frame.hidden = index !== selected; });
  for (const control of controls.querySelectorAll('button')) {
    control.setAttribute('aria-pressed', String(control === button));
  }
  caption.textContent = button.dataset.caption;
});
