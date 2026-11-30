import { useEffect, useState } from 'react';
import { actionLabels, entryLabels } from '../../../shared/audience.js';

const frenchDate = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const formatDate = iso => frenchDate.format(new Date(iso));

function Counts({ title, labels, totals }) {
  return <section className="admin-panel"><h2>{title}</h2><dl className="audience-counts">
    {Object.entries(labels).map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{totals[key]}</dd></div>)}
  </dl></section>;
}

export default function Audience({ api }) {
  const [period, setPeriod] = useState(7), [refresh, setRefresh] = useState(0);
  const [data, setData] = useState(null), [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    setData(null); setError('');
    api('/admin/audience?days=' + period, { signal: controller.signal })
      .then(result => { if (!controller.signal.aborted) setData(result.data); })
      .catch(failure => { if (!controller.signal.aborted) setError(failure.message); });
    return () => controller.abort();
  }, [period, refresh, api]);
  const days = data?.days ?? [];
  const visits = days.reduce((sum, day) => sum + day.visits, 0);
  const max = Math.max(1, ...days.map(day => day.visits));
  return <section aria-labelledby="audience-title">
    <div className="admin-heading"><h1 id="audience-title">Statistiques de visites</h1>
      <div className="admin-actions" aria-label="Période">
        {[7, 30].map(days => <button key={days} aria-pressed={period === days} onClick={() => setPeriod(days)}>{days} jours</button>)}
        <button onClick={() => setRefresh(v => v + 1)}>Actualiser</button>
      </div>
    </div>
    {error ? <p role="alert">{error}</p> : !data ? <p role="status">Chargement des statistiques…</p> : <>
      <section className="admin-panel audience-trend"><h2>Ouvertures du portfolio</h2>
        <strong>{visits}</strong><span> du {formatDate(days[0].date)} au {formatDate(days.at(-1).date)} · UTC</span>
        <p>Une ouverture correspond au chargement d’une page publique visible. Recharger la page compte à nouveau.</p>
        {visits === 0 ? <p>Aucune ouverture enregistrée sur cette période.</p> :
          <div className="audience-bars" aria-hidden="true">{days.map(day =>
            <i key={day.date} style={{ height: (day.visits / max * 100) + '%' }} title={formatDate(day.date) + ' · ' + day.visits}/>)}</div>}
        <details><summary>Détail par jour</summary><dl className="audience-counts">{days.slice().reverse().map(day =>
          <div key={day.date}><dt><time dateTime={day.date}>{formatDate(day.date)}</time></dt><dd>{day.visits}</dd></div>)}</dl></details>
      </section>
      <div className="audience-columns"><Counts title="Pages d’entrée" labels={entryLabels} totals={data.totals}/>
        <Counts title="Clics des visiteurs" labels={actionLabels} totals={data.totals}/></div>
    </>}
  </section>;
}
