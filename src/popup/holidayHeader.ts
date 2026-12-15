const preference = 'seasonalDecorations';

export function decorateHeader(): void {
  const start = new Date(2026, 11, 15).getTime();
  const end = new Date(2027, 0, 8).getTime();
  const now = Date.now();
  if (now >= end) return;
  if (now < start) {
    window.setTimeout(decorateHeader, Math.min(start - now, 2_147_483_647));
    return;
  }

  const header = document.querySelector<HTMLElement>('.app-header')!;
  const logo = header.querySelector<HTMLElement>('.header-logo')!;
  const toggle = document.querySelector<HTMLInputElement>('#seasonalToggle')!;
  const setting = document.getElementById('seasonalSetting')!;
  const goose = document.createElement('button');
  goose.type = 'button';
  goose.className = 'app-logo holiday-goose';
  const image = new Image();
  image.src = '../icons/christmas.png';
  image.alt = 'Goose';
  goose.append(image);

  const lights = document.createElement('div');
  lights.className = 'holiday-lights';
  lights.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 12; i++) lights.append(document.createElement('span'));

  const snow = document.createElement('div');
  snow.className = 'holiday-snow';
  snow.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 6; i++) {
    const flake = document.createElement('span');
    flake.textContent = '❄︎';
    snow.append(flake);
  }

  goose.addEventListener('click', () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    snow.querySelectorAll('span').forEach((flake, i) => {
      flake.animate(reduced ? { color: ['var(--accent)', 'var(--accent)'] } : {
        scale: [1, 1.5, 1], rotate: ['0deg', '120deg'], opacity: [1, 1, 0.7],
      }, { duration: 600, delay: reduced ? 0 : i * 70, easing: 'ease-out' });
    });
  });

  function render(): void {
    if (toggle.checked) {
      header.classList.add('winter');
      header.prepend(lights);
      logo.parentElement!.after(snow);
      logo.replaceWith(goose);
    } else {
      header.classList.remove('winter');
      lights.remove();
      snow.remove();
      goose.replaceWith(logo);
    }
  }

  setting.hidden = false;
  toggle.checked = localStorage.getItem(preference) !== 'off';
  toggle.onchange = () => {
    localStorage.setItem(preference, toggle.checked ? 'on' : 'off');
    render();
  };
  render();

  window.setTimeout(() => {
    toggle.onchange = null;
    setting.hidden = true;
    toggle.checked = false;
    render();
  }, end - Date.now());
}
