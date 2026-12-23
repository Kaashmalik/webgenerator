// Small comforts on top of the native disclosure: Escape, choosing a link, and tapping elsewhere all close it.
for (const menu of document.querySelectorAll<HTMLDetailsElement>('[data-menu], [data-menu-panel]')) {
  const close = () => (menu.open = false);
  menu.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !menu.open) return;
    close();
    menu.querySelector('summary')?.focus();
  });
  menu.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) close();
  });
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target as Node)) close();
  });
}
