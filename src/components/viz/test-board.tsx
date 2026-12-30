import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';

/** OLIVE YOU: 10 weather-condition routine tests from skin/test_routine.py, each cell checks off in turn. */
export function TestBoard({
  compact = false,
  revealed = false,
}: {
  compact?: boolean;
  /** true inside the dialog, which mounts after the page observer has run */
  revealed?: boolean;
}) {
  const t = useTranslations('viz.tests');
  const cells = t.raw('cells') as { name: string; value: string }[];
  const total = cells.length;

  return (
    <div
      className={`tests${compact ? ' tests--compact' : ''}${revealed ? ' is-in' : ''}`}
      data-reveal={revealed ? undefined : ''}
    >
      <ol
        className='tests__grid'
        aria-label={`${t('title')} · ${t('passed', { passed: total, total })}`}
      >
        {cells.map((cell, i) => (
          <li
            key={cell.name}
            className='tests__cell is-pass'
            style={{ '--i': i } as React.CSSProperties}
          >
            <Check aria-hidden />
            {!compact && (
              <span className='tests__label'>
                {cell.name}
                <small>{cell.value}</small>
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The 7 skin metrics the analysis reads from a face photo. */
export function MetricChips({ revealed = false }: { revealed?: boolean }) {
  const t = useTranslations('viz.tests');
  const metrics = t.raw('metrics') as string[];

  return (
    <div
      className={`metric-chips${revealed ? ' is-in' : ''}`}
      data-reveal={revealed ? undefined : ''}
    >
      <p className='metric-chips__title'>{t('metricsTitle')}</p>
      <ul>
        {metrics.map((metric, i) => (
          <li key={metric} style={{ '--i': i } as React.CSSProperties}>
            {metric}
          </li>
        ))}
      </ul>
    </div>
  );
}
