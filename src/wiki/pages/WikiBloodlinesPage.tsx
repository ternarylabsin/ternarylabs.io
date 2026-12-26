import { Link } from 'react-router-dom'
import { BLOODLINES_WORKSHOP_URL, wikiPath, WIKI_WORKSHOP_URL } from '../constants'

export default function WikiBloodlinesPage() {
  return (
    <article className="soa-bloodlines">
      <nav className="soa-wiki-crumb" aria-label="Breadcrumb">
        <Link to={wikiPath()}>Sands of Arrakis Wiki</Link>{' / '}Bloodlines
      </nav>
      <header className="soa-wiki-home-hero">
        <div className="soa-wiki-home-hero-copy">
          <span className="soa-roadmap-eyebrow">Early alpha · RimWorld 1.7</span>
          <h1 className="soa-wiki-title">Bloodlines of the Imperium</h1>
          <p>
            Raise an heir, train a Suk physician or help a ghola remember a past life.
            This Sands of Arrakis expansion is available for testing on Steam Workshop.
          </p>
          <p>Requires <strong>Harmony, Biotech and Sands of Arrakis Core</strong>.</p>
          <div className="soa-roadmap-home-actions">
            <a className="soa-roadmap-home-link soa-roadmap-home-link--primary" href={BLOODLINES_WORKSHOP_URL} target="_blank" rel="noreferrer">
              Bloodlines on Steam Workshop
            </a>
            <a className="soa-roadmap-home-link" href={WIKI_WORKSHOP_URL} target="_blank" rel="noreferrer">
              Core on Steam Workshop
            </a>
          </div>
        </div>
        <img
          src={`${import.meta.env.BASE_URL}project-media/bloodlines/cover-rendered-20261214.jpg`}
          alt="A Fremen carrying banked cells, an embryo capsule and a family at a sietch."
          width={1672}
          height={941}
        />
      </header>

      <div className="soa-wiki-body">
        <section>
          <h2>Set up a new colony</h2>
          <p>
            Enable one copy of each mod in this order on <strong>RimWorld 1.7</strong>.
            Players on 1.6 can use Sands of Arrakis Core on its own with Harmony.
          </p>
          <ol className="soa-bloodlines-order" aria-label="Load order">
            <li>Harmony</li>
            <li>RimWorld Core</li>
            <li>Biotech and other enabled DLC</li>
            <li>Sands of Arrakis</li>
            <li>Bloodlines</li>
          </ol>
          <p>
            Ideology and Odyssey are optional. Guild voidfarers and orbital travel require Odyssey.
            Back up existing saves, keep their original expansions enabled and start fresh to try Bloodlines.
          </p>
        </section>

        <section>
          <h2>Choose a starting scenario</h2>
          <dl className="soa-bloodlines-starts">
            <dt>The Renegade Laboratory</dt>
            <dd>Three researchers start with 1,200 solari. Allow the supplies, install the condensers and try your first hire.</dd>
            <dt>A Household in Exile</dt>
            <dd>Two adults and a child need shelter. Fit the child for a stillsuit.</dd>
            <dt>The Machine Exile</dt>
            <dd>One operator and two machine workers depend on a steady power supply. Connect the chargers before dark.</dd>
            <dt>The Regenerative Patron</dt>
            <dd>A patron and a companion arrive together. Find shade and secure a supply of serum.</dd>
            <dt>Kestrel Redoubt — Imperial Garrison</dt>
            <dd>Three officers join 19 residents and four machines. You inherit a clinic, irrigated farms and deep drills. Staff the defenses early. The garrison attracts strong raids.</dd>
          </dl>
        </section>

        <section>
          <h2>Make your first hire</h2>
          <p>
            Build a <strong>bloodline archive</strong>. Open <strong>Recruit specialists</strong>,
            choose an offer and a signer, then let the signer finish the order. You pay when the
            specialist arrives. Select <strong>Find</strong> on the receipt to locate them.
          </p>
          <p>
            Solari and supplies can stay on shelves or in stockpiles anywhere on the same map.
            Workers need a reachable, allowed, unreserved stack and a free spot beside the archive.
            Check for locked rooms, carried items and reservations if an order is blocked.
            Ordinary bills still use their own filters and ingredient radius.
          </p>
        </section>

        <section>
          <h2>Raise a family and train specialists</h2>
          <p>
            Open a colonist’s <strong>Bloodline dossier</strong> for family, training and abilities.
            You can adopt an infant, assign care and appoint a regent for a child heir.
            Assignment menus show qualified helpers first. Expand the list to see why someone is unavailable.
          </p>
          <p>
            Train a Mentat to compare inheritance tests, pursue Bene Gesserit training or hire a Suk
            physician. A Face Dancer can copy a guard’s appearance to scout a hostile settlement.
            Machines can still track them, and attacking breaks the disguise even on a miss.
          </p>
        </section>

        <section>
          <h2>Bank cells and guide a ghola</h2>
          <p>
            <strong>Take a sample.</strong> Research postmortem cell banking and build a cell banking bench.
            Select an undrafted adult doctor with Medicine 10 and right-click a fresh human corpse for
            a one-time order. Each sample costs two desert medicinals and five water rations.
            The same donor can be sampled once every 24 hours.
          </p>
          <p>
            <strong>For recurring orders,</strong> authorize sampling on the body and add a bill at the bench.
            Allowing hauling alone leaves sampling disabled. Check ingredient filters on older bills.
            Open <strong>Donor record</strong> on a capsule or <strong>Cell records</strong> at the bench.
          </p>
          <p>
            <strong>Guide the awakening.</strong> Raise the ghola from infancy or use the growth chamber.
            At the archive, choose an adult Suk clinician with Medicine 10 who can reach both the ghola
            and the archive. Complete one guided preparation a day for three days. The ghola needs
            Intellectual 4 for the identity confrontation. Household recognition is a separate decision.
          </p>
        </section>

        <section>
          <h2>Build an independent porter</h2>
          <p>
            Research Machining and select <strong>Build a mind</strong> at a powered precision workshop.
            Assign a permanent adult smith with Crafting 6. A porter costs 170 steel, six components
            and 25 gold. Independent machines choose jobs and recharge themselves. Watch the next
            service date and link a machine to an operator before service to preserve its training.
          </p>
        </section>

        <section>
          <h2>Testing the early alpha</h2>
          <p>
            The 26 December 2026 update fixes stockpile placement, cooling and crib assignment on
            new Kestrel maps. Existing colonies keep their layouts and zones. Long campaigns, older
            saves, balance and compatibility with other mods are still in testing.
          </p>
          <p>
            When reporting an issue on the <a href={BLOODLINES_WORKSHOP_URL} target="_blank" rel="noreferrer">Bloodlines Workshop page</a>,
            include your scenario, DLC, mod list and what happened after reloading.
            See the <a href="https://steamcommunity.com/sharedfiles/filedetails/changelog/3862656547" target="_blank" rel="noreferrer">release notes</a> for
            changes to this build. The <Link to={wikiPath('roadmap')}>development roadmap</Link> also
            covers ideas for future campaigns.
          </p>
        </section>
      </div>
    </article>
  )
}
