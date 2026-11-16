import type { CollectionData } from 'ui-kit';
import { Icon, Image, safeUrl } from 'ui-kit';

// The store's categories as big tiles of flat color, each with its name set large, a round arrow and the category's own
// photo in a circle (or filling the tile). Mixed colors take turns through the theme's block colors; one color paints
// every tile. Nothing without categories.
export const schema = {
  label: 'Category tiles',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Pick a category' },
    { id: 'link_label', type: 'text', label: 'Link label', default: 'See them all' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/categories' },
    { id: 'collections', type: 'collection_list', label: 'Store categories', max: 8, default: { from: 'top', limit: 4 } },
    { id: 'colors', type: 'select', label: 'Tile colors', options: ['mixed', 'accent', 'highlight', 'dark', 'soft', 'sand'], default: 'mixed' },
    { id: 'photo', type: 'select', label: 'Category photo', options: ['circle', 'fill', 'none'], default: 'circle' },
    { id: 'shape', type: 'select', label: 'Tile shape', options: ['tall', 'square', 'wide'], default: 'tall' },
  ],
} as const;

type Props = {
  eyebrow?: string; heading?: string; link_label?: string; link_href?: string; collections?: CollectionData[] | null; colors?: string; photo?: string; shape?: string;
};

const MIXED = ['accent', 'highlight', 'dark', 'soft'];
const ONE = ['accent', 'highlight', 'dark', 'soft', 'sand'];
// a name's longest word in ems of the wide display face (about 1em a letter with a w or m), for its size
const lengthOf = (name: string) => (Math.max(4, ...name.split(/\s+/).map((w) => [...w].length)) * 1.05).toFixed(2);
const RATIO: Record<string, string> = { tall: '4 / 5', square: '1 / 1', wide: '4 / 3' };

export const styles = `
& .tn { background: var(--tn-bg); color: var(--tn-fg); }
& .tn-sand { --tn-bg: var(--uk-color-muted-bg); --tn-fg: var(--uk-color-heading); --tn-ring: var(--uk-color-accent); }
& .tn-soft { --tn-bg: var(--uk-color-accent-soft); --tn-fg: var(--uk-color-heading); --tn-ring: var(--uk-color-accent); }
& .tn-highlight { --tn-bg: var(--uk-color-highlight); --tn-fg: var(--uk-color-heading); --tn-ring: var(--uk-color-heading); }
& .tn-accent { --tn-bg: var(--uk-color-accent); --tn-fg: var(--uk-color-on-accent); --tn-ring: var(--uk-color-highlight); }
& .tn-dark { --tn-bg: var(--uk-color-heading); --tn-fg: var(--uk-color-bg); --tn-ring: var(--uk-color-highlight); }
& .ct { padding: var(--uk-section-md) 0; }
& .ct-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px 24px; margin-bottom: var(--uk-space-6); }
& .ct-heading { margin: 0; font-family: var(--uk-font-heading); font-weight: var(--uk-font-heading-weight, 800); font-size: clamp(38px, 5.4vw, 84px); line-height: .95; letter-spacing: -.035em; color: var(--uk-color-heading); text-wrap: balance; }
& .ct-grid { display: grid; grid-template-columns: repeat(var(--ct-cols), minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 20px); margin: 0; padding: 0; list-style: none; }
& .ct-tile { position: relative; display: flex; flex-direction: column; justify-content: space-between; gap: 16px; aspect-ratio: var(--ct-ratio); padding: clamp(18px, 2.2vw, 30px); overflow: hidden; border-radius: var(--uk-radius-lg); text-decoration: none; isolation: isolate; }
& .ct-name { position: relative; z-index: 1; margin: 0; max-width: 11ch; font-family: var(--uk-font-heading); font-weight: var(--uk-font-heading-weight, 800); font-size: min(clamp(28px, var(--ct-name), 64px), calc(((min(100vw, var(--uk-container-wide)) - 2 * var(--uk-gutter)) / var(--ct-cols) - 2 * clamp(18px, 2.2vw, 30px) - 8px) / var(--ct-len))); line-height: .95; letter-spacing: -.035em; overflow-wrap: anywhere; color: inherit; }
& .ct-go { position: relative; z-index: 1; display: inline-grid; place-items: center; align-self: flex-end; width: 52px; height: 52px; border-radius: 50%; background: var(--tn-fg); color: var(--tn-bg); }
& .ct-circle { position: absolute; z-index: 0; right: -12%; top: 18%; width: 72%; aspect-ratio: 1; border-radius: 50%; overflow: hidden; box-shadow: 0 0 0 8px var(--tn-ring); }
& .ct-circle > img, & .ct-fill > img { width: 100%; height: 100%; object-fit: cover; }
& .ct-fill { position: absolute; z-index: 0; inset: 0; }
& .ct-fill::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, color-mix(in srgb, var(--tn-bg) 88%, transparent) 0, transparent 46%); }
& .ct-tile:focus-visible { outline: 3px solid var(--uk-color-heading); outline-offset: 4px; }
@media (prefers-reduced-motion: no-preference) {
  & .ct-go { transition: transform .25s ease; }
  & .ct-tile:hover .ct-go { transform: rotate(-45deg) scale(1.06); }
  & .ct-circle { transition: transform .5s cubic-bezier(.2, .7, .2, 1); }
  & .ct-tile:hover .ct-circle { transform: scale(1.05); }
}
@media (max-width: 900px) {
  & .ct-grid { --ct-cols: 2 !important; }
}
@media (max-width: 560px) {
  & .ct-grid { --ct-cols: 1 !important; }
  & .ct-tile { aspect-ratio: 16 / 10; }
  & .ct-circle { width: 52%; top: 12%; right: -6%; }
}
`;

export default function CategoryTiles({ eyebrow, heading, link_label, link_href, collections, colors = 'mixed', photo = 'circle', shape = 'tall' }: Props) {
  const items = (Array.isArray(collections) ? collections : []).filter((c) => c && c.url);
  if (!items.length) return null;
  const cols = Math.min(items.length, 4);
  const to = { link: link_label ? safeUrl(link_href) : undefined };
  const toneAt = (i: number) => (colors === 'mixed' || !ONE.includes(colors) ? MIXED.at(i % MIXED.length) : colors);
  return (
    <section className="ct">
      <div className="uk-container uk-container--wide">
        {eyebrow || heading || to.link ? (
          <div className="ct-head">
            <div>
              {eyebrow ? <p className="uk-eyebrow">{eyebrow}</p> : null}
              {heading ? <h2 className="ct-heading">{heading}</h2> : null}
            </div>
            {to.link ? <a className="uk-link" href={to.link}>{link_label}</a> : null}
          </div>
        ) : null}
        <ul className="ct-grid" style={{ '--ct-cols': String(cols), '--ct-ratio': RATIO[shape] ?? RATIO.tall, '--ct-name': cols > 3 ? '3.4vw' : '4.4vw' }}>
          {items.map((c, i) => (
            <li key={c.id}>
              <a className={`tn tn-${toneAt(i)} ct-tile`} href={c.url}>
                {c.image && photo === 'fill' ? <span className="ct-fill"><Image image={c.image} alt="" sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 25vw" /></span> : null}
                {heading ? <h3 className="ct-name" style={{ '--ct-len': lengthOf(c.name) }}>{c.name}</h3> : <h2 className="ct-name" style={{ '--ct-len': lengthOf(c.name) }}>{c.name}</h2>}
                {c.image && photo === 'circle' ? <span className="ct-circle"><Image image={c.image} alt="" sizes="(max-width: 560px) 52vw, (max-width: 900px) 36vw, 18vw" /></span> : null}
                <span className="ct-go" aria-hidden="true"><Icon name="arrow" size={22} /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
