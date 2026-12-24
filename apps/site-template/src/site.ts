import file from '@site-config';
import { defineSiteFile } from './config.ts';

export const { site, content } = defineSiteFile(file);

const c = content.look.colors;
const fonts = { gabarito: 'Gabarito Variable', archivo: 'Archivo Variable', jost: 'Jost Variable' };
/** The look, as the tokens every shared part reads. Values are checked in config.ts, so nothing else can get into the page's styles. */
export const lookCss = `:root{${Object.entries({
  '--font-body': `'${fonts[content.look.font]}', '${fonts[content.look.font].replace('Variable', 'Fallback')}', system-ui, sans-serif`,
  '--radius-card': content.look.radius,
  '--radius-control': content.look.radius === '22px' ? '14px' : content.look.radius,
  '--color-page': c.page,
  '--color-surface': c.surface,
  '--color-wall': c.wall,
  '--color-ink': c.ink,
  '--color-strong': c.strong,
  '--color-strong-hover': c.strongHover,
  '--color-accent': c.accent,
  '--color-accent-hover': c.accentHover,
  '--color-on-accent': c.onAccent,
  '--color-tint': c.tint,
  '--color-line': c.line,
  '--color-rule': c.ink,
  '--color-on-menu': c.ink,
  '--color-footer': c.strong,
  '--color-on-field': c.ink,
  '--color-control': c.ink,
  '--color-error': c.error,
  '--color-focus': c.ink,
  '--color-focus-pick': c.focus ?? c.ink,
})
  .map(([name, value]) => `${name}:${value}`)
  .join(';')}}footer{--color-focus:#ffffff}`;
