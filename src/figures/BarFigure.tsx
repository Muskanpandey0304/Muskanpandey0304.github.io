import Figure from '../components/Figure';
import { useInView } from '../hooks/useMotion';

export type BarGroup = {
  title: string;
  rows: { label: string; value: number; us?: boolean }[];
};

type Props = { n: number; caption: string; groups: BarGroup[]; note?: string };

/** Percent bars on a fixed 0 to 100 scale, so groups can be compared honestly. */
export default function BarFigure({ n, caption, groups, note }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <Figure n={n} caption={caption}>
      <div ref={ref} className="bars">
        {groups.map((g) => (
          <div key={g.title} className="bars__group">
            <h4 className="mono">{g.title}</h4>
            {g.rows.map((r) => (
              <div key={r.label} className="bars__row">
                <span className="mono">{r.label}</span>
                <span className="bars__track" aria-hidden="true">
                  <i className={`pv__bar ${r.us ? 'pv__bar--us' : 'pv__bar--them'}`} style={{ width: inView ? `${r.value}%` : '0%' }} />
                </span>
                <b className="mono">{r.value}%</b>
              </div>
            ))}
          </div>
        ))}
        {note && <p className="bars__note mono">{note}</p>}
      </div>
    </Figure>
  );
}
