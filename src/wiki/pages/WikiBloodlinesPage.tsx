import { Link } from 'react-router-dom'
import { wikiPath, WIKI_WORKSHOP_URL } from '../constants'

export default function WikiBloodlinesPage() {
  return (
    <article>
      <nav className="soa-wiki-crumb" aria-label="Breadcrumb">
        <Link to={wikiPath()}>Sands of Arrakis Wiki</Link>{' / '}Bloodlines
      </nav>
      <h1 className="soa-wiki-title">Sands of Arrakis Bloodlines</h1>
      <img src={`${import.meta.env.BASE_URL}project-media/bloodlines/cover-rendered-20261214.jpg`} alt="Bloodlines of the Imperium, with a Fremen carrying banked cells, an embryo capsule and a family at a sietch." width={1672} height={941} style={{width:'100%',height:'auto'}} />
      <p><strong>Biotech total conversion coming December 18, 2026.</strong></p>
      <p>Bloodlines brings families, ancestry and Dune schools to Sands of Arrakis. The expansion requires RimWorld Biotech and Sands of Arrakis. The current public Workshop download is the Core alpha.</p>
      <p><a href={WIKI_WORKSHOP_URL} target="_blank" rel="noreferrer">Get the Core alpha on Steam Workshop</a>{' · '}<Link to={wikiPath('roadmap')}>Development roadmap</Link></p>
    </article>
  )
}
