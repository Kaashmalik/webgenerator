import { formatMinutes, summarize, type JobLike } from '@mtk/interactions';

/** Redraws the tape from the visitor's own list. With nothing timed on it, the example stays. */
const tape = document.querySelector<HTMLElement>('[data-tape]');
if (tape) {
  const jobs = JSON.parse(tape.dataset.jobs ?? '[]') as JobLike[];
  const list = tape.querySelector<HTMLElement>('[data-tape-jobs]')!;
  const title = tape.querySelector<HTMLElement>('[data-tape-title]')!;
  const note = tape.querySelector<HTMLElement>('[data-tape-note]')!;
  const example = { items: [...list.children], title: title.textContent, note: note.textContent };

  const draw = (ids: readonly string[]) => {
    const { minutes, visit, time } = summarize(ids, jobs);
    tape.style.setProperty('--hours', String(Math.max(4, Math.ceil(minutes / 60))));
    title.textContent = minutes ? `Your list: ${time.toLowerCase()}` : example.title;
    note.textContent = minutes ? visit : example.note;
    if (!minutes) return list.replaceChildren(...example.items);
    list.replaceChildren(
      ...jobs
        .filter((job) => job.minutes && ids.includes(job.id))
        .map((job) => {
          const item = document.createElement('li');
          item.style.setProperty('--minutes', String(job.minutes));
          const [name, length] = [document.createElement('b'), document.createElement('span')];
          name.textContent = job.label;
          length.textContent = formatMinutes(job.minutes!);
          item.append(name, length);
          return item;
        }),
    );
  };
  document.addEventListener('joblist', (event) => draw((event as CustomEvent<string[]>).detail));
  // The list may have been drawn before this script ran.
  draw([...document.querySelectorAll<HTMLInputElement>('input[name=jobIds]:checked')].map((box) => box.value));
}
