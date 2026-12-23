import { firstLanding } from '@mtk/connect/attribution';
import type { FieldErrors, SubmitResult } from '@mtk/connect';
import type { QuoteSubmission, Site } from '@mtk/site-schema';

const MESSAGES: Record<Exclude<SubmitResult['status'], 'invalid'>, string> = {
  preview: 'Your request looks complete. This is a preview, so nothing was sent.',
  received: 'We have your request and will reply soon.',
  failed: 'Your request was not sent. Try again, or call us.',
};

/** `crypto.randomUUID` is missing on plain http addresses, such as a phone opening a preview over Wi-Fi. */
function newId(): string {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  return Array.from(bytes, (byte, i) => ([4, 6, 8, 10].includes(i) ? '-' : '') + byte.toString(16).padStart(2, '0')).join('');
}

/** Cloudflare's bot check adds this field to the form. It is proof for our server, not part of the request. */
const PROOF_FIELD = 'cf-turnstile-response';

function setUp(form: HTMLFormElement) {
  const button = form.querySelector<HTMLButtonElement>('button[type=submit]');
  const status = form.querySelector<HTMLElement>('[data-status]');
  if (!button || !status) return;
  // One id per request: pressing the button twice, or retrying, can never create two leads.
  let submissionId = newId();
  let busy = false;
  let lastTry = '';

  const summary = form.querySelector<HTMLElement>('[data-error-summary]');
  const preview = form.querySelector<HTMLElement>('[data-preview]');

  const showErrors = (errors: FieldErrors) => {
    const left = { ...errors };
    const items: HTMLLIElement[] = [];
    let first: HTMLElement | undefined;
    for (const slot of form.querySelectorAll<HTMLElement>('[data-error]')) {
      const name = slot.dataset.error ?? '';
      const control = form.querySelector<HTMLElement>(`[name="${name}"]`);
      const message = errors[name];
      delete left[name];
      slot.textContent = message ?? '';
      if (!message || !control) {
        control?.removeAttribute('aria-invalid');
        continue;
      }
      control.setAttribute('aria-invalid', 'true');
      first ??= control;
      const link = Object.assign(document.createElement('a'), {
        href: `#${control.id}`,
        textContent: message,
        className: 'inline-flex min-h-11 items-center underline',
      });
      link.addEventListener('click', (event) => {
        event.preventDefault();
        control.focus();
      });
      const item = document.createElement('li');
      item.append(link);
      items.push(item);
    }
    // What is left has no field to show it, such as a missing consent text. The visitor cannot fix that, so say what to do.
    const hidden = Object.keys(left);
    if (hidden.length) {
      console.error('Quote form settings refused:', hidden.join(', '));
      items.push(Object.assign(document.createElement('li'), { textContent: `This form has a problem on our side. ${form.dataset.callUs ?? ''}` }));
    }
    if (!summary) return first?.focus();
    summary.replaceChildren();
    if (items.length === 0) return;
    const title = Object.assign(document.createElement('p'), { textContent: 'Your request is not ready yet', className: 'text-lg font-bold' });
    const list = document.createElement('ul');
    list.append(...items);
    summary.append(title, list);
    (first ?? summary).focus();
  };

  const showPreview = (quote: QuoteSubmission) => {
    const list = preview?.querySelector('[data-preview-list]');
    if (!preview || !list) return;
    const labels = JSON.parse(form.dataset.jobs ?? '{}') as Record<string, string>;
    const rows = {
      Jobs: quote.jobIds.map((id) => labels[id] ?? id).join(', '),
      Name: quote.name,
      Phone: quote.phone,
      Email: quote.email,
      'ZIP code': quote.zip,
      Note: quote.message,
    };
    list.replaceChildren(
      ...Object.entries(rows)
        .filter(([, text]) => text)
        .flatMap(([term, text]) => [
          Object.assign(document.createElement('dt'), { textContent: term, className: 'font-bold' }),
          Object.assign(document.createElement('dd'), { textContent: text, className: 'min-w-0 break-words' }),
        ]),
    );
    preview.hidden = false;
  };

  form.noValidate = true;
  button.disabled = false;
  form.querySelector('[data-needs-script]')?.remove();
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;
    busy = true;
    status.textContent = '';
    if (preview) preview.hidden = true;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? '');
    // Extra answers a site asks for, such as a preferred day, travel in the note, so every receiver can read them.
    const extras = [...form.querySelectorAll<HTMLInputElement>('[data-note]')].map((el) => el.value);
    const message = [...extras, value('message')].filter((text) => text.trim()).join('\n');
    const landing = firstLanding(window, location);
    // A retry of the same request keeps its id. If the visitor changed something, it is a new request, so the edit is not ignored as a copy.
    const proof = value(PROOF_FIELD);
    data.delete(PROOF_FIELD);
    const content = JSON.stringify([message, ...[...data.entries()].map(([name, entry]) => [name, String(entry)])]);
    if (lastTry && lastTry !== content) submissionId = newId();
    lastTry = content;
    // Fields a site adds itself, such as a preferred day, say what is wrong with setCustomValidity. They stop the request too.
    const own: FieldErrors = {};
    for (const field of form.elements)
      if (field instanceof HTMLInputElement && field.name && (field.validity.customError || field.validity.badInput))
        own[field.name] = field.validity.customError ? field.validationMessage : 'Finish this answer, or clear it';
    const blocked = Object.keys(own).length > 0;
    let result: SubmitResult;
    try {
      // Loaded on first use, so validation code never slows the page down.
      const { submitterFor } = await import('@mtk/connect');
      result = await submitterFor(blocked ? 'preview' : (form.dataset.destination as Site['leads']['destination'])).submit(
        {
          submissionId,
          name: value('name'),
          phone: value('phone'),
          email: value('email').trim(),
          zip: value('zip'),
          jobIds: data.getAll('jobIds').map(String),
          message,
          landingPage: landing.path,
          utm: landing.utm,
          consentText: form.dataset.consent,
          submittedAt: new Date().toISOString(),
        },
        proof,
      );
      // The preview submitter only checks, so nothing was sent and every problem can be shown at once.
      if (blocked) result = { status: 'invalid', errors: { ...(result.status === 'invalid' ? result.errors : {}), ...own } };
    } catch (error) {
      console.error('Quote form:', error);
      result = { status: 'failed', retryable: true };
    }
    showErrors(result.status === 'invalid' ? result.errors : {});
    if (result.status !== 'invalid')
      status.textContent =
        result.status === 'failed' && result.reason === 'check'
          ? 'We could not check that you are a person. Wait a moment and try again, or call us.'
          : MESSAGES[result.status];
    // Each check works once, so the next try needs a fresh one.
    if (proof) (window as { turnstile?: { reset(): void } }).turnstile?.reset();
    if (result.status === 'preview') {
      showPreview(result.quote);
      // Lets the page, and the tests, read exactly what was checked. It never leaves the browser.
      form.dispatchEvent(new CustomEvent('quote:preview', { bubbles: true, detail: result.quote }));
    }
    if (result.status === 'preview' || result.status === 'received') {
      submissionId = newId();
      lastTry = '';
    }
    busy = false;
  });
}

document.querySelectorAll<HTMLFormElement>('[data-quote-form]').forEach(setUp);
