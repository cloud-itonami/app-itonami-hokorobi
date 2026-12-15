export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hokorobi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hokorobi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hokorobisystemicresilience" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHokorobi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hokorobi Systemic Resilience Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for mapping publicly disclosed systemic-finance relationships and preparing resilience observations within the Tamaki artificial organism's governance gates." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hokorobi-systemic-resilience-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResilienceObservation": "entityId",
  "SystemicEdge": "entityId",
  "FinancialEntity": "entityId",
  "ContagionLinchpin": "entityId",
  "PublicationGate": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "emit-resilience-observation": {
    "objectType": "ResilienceObservation",
    "primaryKey": "entityId"
  },
  "flag-contagion-linchpin": {
    "objectType": "ContagionLinchpin",
    "primaryKey": "entityId"
  },
  "satisfy-publication-gate": {
    "objectType": "PublicationGate",
    "primaryKey": "entityId"
  },
  "ingest-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  },
  "register-financial-entity": {
    "objectType": "FinancialEntity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
