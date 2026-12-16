<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hokorobi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hokorobi-v1`
- **Display Name**: Hokorobi Systemic Resilience Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hokorobiSystemicResilienceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hokorobiSystemicResilienceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FinancialEntity` (PK: `entityId`) — A publicly disclosed financial institution or entity tracked in the systemic-finance graph.
- `SystemicEdge` (PK: `edgeId`) — A directed relationship between two financial entities representing interconnection risk.
- `ContagionLinchpin` (PK: `linchpinId`) — An entity or edge identified as a critical node in systemic contagion pathways.
- `ResilienceObservation` (PK: `observationId`) — A prepared observation about systemic resilience derived from graph analysis.
- `SocialPost` (PK: `postId`) — An ingested publicly disclosed social media post used as a signal source.
- `PublicationGate` (PK: `gateId`) — A governance gate that must be satisfied before outward publication of observations.
