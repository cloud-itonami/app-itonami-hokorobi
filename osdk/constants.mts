export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hokorobi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hokorobi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hokorobisystemicresilience" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHokorobi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hokorobi Systemic Resilience Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for mapping publicly disclosed systemic-finance relationships, tracking contagion linchpins, and preparing resilience observations behind governance gates." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hokorobiSystemicResilienceToRepositoryAnchor",
    "fromObject": "FinancialEntity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hokorobiSystemicResilienceToCanonicalParent",
    "fromObject": "FinancialEntity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/hokorobi-systemic-resilience-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FinancialEntity": "entityId",
  "SystemicEdge": "edgeId",
  "ContagionLinchpin": "linchpinId",
  "ResilienceObservation": "observationId",
  "SocialPost": "postId",
  "PublicationGate": "gateId"
} as const;
export const ACTION_BINDINGS = {
  "register-financial-entity": {
    "objectType": "FinancialEntity",
    "primaryKey": "entityId"
  },
  "flag-contagion-linchpin": {
    "objectType": "ContagionLinchpin",
    "primaryKey": "linchpinId"
  },
  "emit-resilience-observation": {
    "objectType": "ResilienceObservation",
    "primaryKey": "observationId"
  },
  "ingest-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "postId"
  },
  "satisfy-publication-gate": {
    "objectType": "PublicationGate",
    "primaryKey": "gateId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
