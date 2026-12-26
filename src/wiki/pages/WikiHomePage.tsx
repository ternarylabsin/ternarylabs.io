import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  listEntitiesByType,
  listMechanics,
  listPublicEntities,
  loadIndex,
  loadManifest,
  typesWithPublicContent,
} from '../data'
import { BLOODLINES_WORKSHOP_URL, CATEGORY_DESCRIPTIONS, categoryLabel, wikiPath, WIKI_MOD_BANNER, WIKI_TITLE, WIKI_WORKSHOP_URL, WIKI_DISCUSSIONS_URL } from '../constants'
import type { WikiIndex, WikiManifest } from '../types'
import { EntityCardGrid } from '../components/EntityCard'

export default function WikiHomePage() {
  const [index, setIndex] = useState<WikiIndex | null>(null)
  const [manifest, setManifest] = useState<WikiManifest | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([loadIndex(), loadManifest()])
      .then(([idx, man]) => {
        setIndex(idx)
        setManifest(man)
      })
      .catch((err: Error) => setError(err.message))
  }, [])

  const categories = useMemo(() => (index ? typesWithPublicContent(index) : []), [index])
  const mechanics = useMemo(() => (index ? listMechanics(index) : []), [index])
  const featured = useMemo(() => {
    if (!index) return []
    const prefer = [
      'stillsuit',
      'reclaimed-planting-bed',
      'pundi-rice',
      'raw-spice',
      'windtrap',
      'crysknife',
    ]
    const publicEntities = listPublicEntities(index)
    const picked = prefer
      .map((slug) => publicEntities.find((e) => e.slug === slug))
      .filter(Boolean) as ReturnType<typeof listPublicEntities>
    if (picked.length >= 4) return picked.slice(0, 6)
    return publicEntities.slice(0, 6)
  }, [index])

  if (error) return <p className="soa-wiki-error">{error}</p>
  if (!index || !manifest) return <p className="soa-wiki-loading">Loading wiki data…</p>

  return (
    <>
      <nav className="soa-wiki-crumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        {' / '}
        <span>{WIKI_TITLE}</span>
      </nav>

      <div className="soa-wiki-home-hero">
        <img
          className="soa-wiki-home-banner"
          src={WIKI_MOD_BANNER}
          alt="Sands of Arrakis — a RimWorld conversion. A Fremen survivor stands before a sandworm on Arrakis."
          width={1672}
          height={941}
        />
        <div className="soa-wiki-home-hero-copy">
          <h1 className="soa-wiki-title" style={{ marginBottom: 0 }}>
            {WIKI_TITLE}
          </h1>
          <p>
            Beneath the stone, a sietch gathers water and tends reclaimed soil. Farther out,
            an Imperial crew turns a grounded transport into a home. Between them lie spice,
            caravan routes and sand that carries every careless rhythm to the Maker.
            Follow the people, work and journeys of Sands of Arrakis, a RimWorld colony overhaul.
          </p>
          <div className="soa-roadmap-home-actions">
            <a className="soa-roadmap-home-link soa-roadmap-home-link--primary" href={WIKI_WORKSHOP_URL} target="_blank" rel="noreferrer">
              Core on Steam Workshop
            </a>
            <a className="soa-roadmap-home-link" href={BLOODLINES_WORKSHOP_URL} target="_blank" rel="noreferrer">
              Bloodlines on Steam Workshop
            </a>
            <Link className="soa-roadmap-home-link" to={wikiPath('bloodlines')}>Bloodlines player guide</Link>
            <Link className="soa-roadmap-home-link" to={wikiPath('roadmap')}>
              Development roadmap
            </Link>
            <a className="soa-roadmap-home-link" href={WIKI_DISCUSSIONS_URL} target="_blank" rel="noreferrer">
              Discuss Core
            </a>
            <Link className="soa-roadmap-home-link" to="/projects/sands-of-arrakis">
              About the mod
            </Link>
          </div>
          <p>
            <strong>Sands of Arrakis Core</strong> is in public alpha for Windows x64.
            Use RimWorld 1.6 or 1.7 with Harmony. All official expansions are optional for Core.
            Choose a mountainous tile for the Established Mountain Sietch.
          </p>
          <p>
            <strong>Bloodlines of the Imperium</strong> is a separate early alpha available for
            testing on RimWorld 1.7 only. It requires Harmony, Biotech and Sands of Arrakis Core.
            Load Bloodlines after Sands of Arrakis and start a new colony.
          </p>
          <div className="soa-wiki-stat-strip">
            <div>
              <strong>{manifest.counts.publicEntities}</strong>
              <span>Articles</span>
            </div>
            <div>
              <strong>{manifest.counts.mechanics}</strong>
              <span>Guides</span>
            </div>
            <div>
              <strong>{manifest.rimworld.supportedVersions?.join(' / ') || manifest.rimworld.supportedVersion}</strong>
              <span>RimWorld</span>
            </div>
          </div>
        </div>
      </div>

      <section className="soa-wiki-cat-block">
        <h2>Life on Arrakis</h2>
        <div className="soa-wiki-chip-row">
          {mechanics.map((m) => (
            <Link key={m.id} className="soa-wiki-chip" to={wikiPath('mechanics', m.slug)}>
              {m.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="soa-wiki-cat-block">
        <h2>Getting established</h2>
        <EntityCardGrid entries={featured} />
      </section>

      <section className="soa-wiki-cat-block">
        <h2>Categories</h2>
        <div className="soa-wiki-table-wrap">
          <table className="soa-wiki-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Entries</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((type) => {
                const count = listEntitiesByType(index, type).length
                return (
                  <tr key={type}>
                    <td>
                      <Link to={wikiPath('category', type)}>{categoryLabel(type)}</Link>
                    </td>
                    <td>{count}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      <p className="soa-wiki-meta">
        Wiki updated {new Date(manifest.generatedAtUtc).toLocaleDateString()} · RimWorld{' '}
        {manifest.rimworld.supportedVersions?.join(' / ') || manifest.rimworld.supportedVersion} · Source revision {manifest.repository.commit.slice(0, 7)}
      </p>
    </>
  )
}

export function WikiCategoryPage() {
  const { type = '' } = useParams<{ type: string }>()
  const [index, setIndex] = useState<WikiIndex | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadIndex()
      .then(setIndex)
      .catch((err: Error) => setError(err.message))
  }, [])

  if (error) return <p className="soa-wiki-error">{error}</p>
  if (!index) return <p className="soa-wiki-loading">Loading…</p>

  const entries = listEntitiesByType(index, type)

  return (
    <>
      <nav className="soa-wiki-crumb" aria-label="Breadcrumb">
        <Link to={wikiPath()}>{WIKI_TITLE}</Link>
        {' / '}
        <span>{categoryLabel(type)}</span>
      </nav>
      <h1 className="soa-wiki-title">{categoryLabel(type)}</h1>
      <p className="soa-wiki-lede">
        {CATEGORY_DESCRIPTIONS[type] ?? `Explore ${categoryLabel(type).toLowerCase()} in Sands of Arrakis.`}
      </p>
      <p className="soa-wiki-meta">{entries.length} {entries.length === 1 ? 'article' : 'articles'}</p>
      <EntityCardGrid entries={entries} />
    </>
  )
}
