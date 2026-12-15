import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-hokorobi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResilienceObservation = defineObject({
  apiName: "ResilienceObservation",
  displayName: "Resilience Observation",
  pluralDisplayName: "Resilience Observations",
  description: "A structured observation about systemic-finance relationships prepared by Hokorobi, never a verdict or solvency assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationText: str(),
    confidenceScore: dbl(),
    isPublished: bool(),
    observedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSystemicEdge = defineObject({
  apiName: "SystemicEdge",
  displayName: "Systemic Edge",
  pluralDisplayName: "Systemic Edges",
  description: "A publicly disclosed relationship between two financial entities in the systemic-finance graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    edgeWeight: dbl(),
    sourceDid: str(),
    targetDid: str(),
    disclosedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinancialEntity = defineObject({
  apiName: "FinancialEntity",
  displayName: "Financial Entity",
  pluralDisplayName: "Financial Entitys",
  description: "A financial institution or entity tracked in the systemic-finance graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityName: str(),
    entityDid: str(),
    isLinchpin: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContagionLinchpin = defineObject({
  apiName: "ContagionLinchpin",
  displayName: "Contagion Linchpin",
  pluralDisplayName: "Contagion Linchpins",
  description: "An entity identified as a critical node in systemic contagion pathways.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    linchpinType: str(),
    contagionRadius: int(),
    isMonitored: bool(),
    flaggedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationGate = defineObject({
  apiName: "PublicationGate",
  displayName: "Publication Gate",
  pluralDisplayName: "Publication Gates",
  description: "A governance gate (Council, operator-DID, sourcing, or audit) that must be satisfied before outward publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateType: str(),
    isSatisfied: bool(),
    gateSequence: int(),
    satisfiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A publicly disclosed social media post ingested by Hokorobi for systemic observation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    postAuthorDid: str(),
    isIngested: bool(),
    ingestedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityHasSystemicEdge = defineLink({
  apiName: "entityHasSystemicEdge",
  one: {
    object: objFinancialEntity,
    metadata: {
      apiName: "systemicEdges",
      displayName: "systemicEdges",
      pluralDisplayName: "systemicEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSystemicEdge,
    metadata: {
      apiName: "sourceEntity",
      displayName: "sourceEntity",
      pluralDisplayName: "sourceEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSystemicEdgeYieldsObservation = defineLink({
  apiName: "systemicEdgeYieldsObservation",
  one: {
    object: objSystemicEdge,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResilienceObservation,
    metadata: {
      apiName: "sourceEdge",
      displayName: "sourceEdge",
      pluralDisplayName: "sourceEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFinancialEntityIsLinchpin = defineLink({
  apiName: "financialEntityIsLinchpin",
  one: {
    object: objFinancialEntity,
    metadata: {
      apiName: "linchpinRecords",
      displayName: "linchpinRecords",
      pluralDisplayName: "linchpinRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContagionLinchpin,
    metadata: {
      apiName: "entity",
      displayName: "entity",
      pluralDisplayName: "entity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationRequiresGate = defineLink({
  apiName: "observationRequiresGate",
  one: {
    object: objResilienceObservation,
    metadata: {
      apiName: "requiredGates",
      displayName: "requiredGates",
      pluralDisplayName: "requiredGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationGate,
    metadata: {
      apiName: "observation",
      displayName: "observation",
      pluralDisplayName: "observation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostYieldsEdge = defineLink({
  apiName: "socialPostYieldsEdge",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "derivedEdges",
      displayName: "derivedEdges",
      pluralDisplayName: "derivedEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSystemicEdge,
    metadata: {
      apiName: "sourcePost",
      displayName: "sourcePost",
      pluralDisplayName: "sourcePost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEmitResilienceObservation = defineCreateObjectAction({
  objectType: objResilienceObservation,
  apiName: "emit-resilience-observation",
  displayName: "Emit Resilience Observation",
  description: "Create a new resilience observation from ingested systemic edges, enforcing that no verdict is produced.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationText: reqStr(),
    confidenceScore: reqDbl(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagContagionLinchpin = defineCreateObjectAction({
  objectType: objContagionLinchpin,
  apiName: "flag-contagion-linchpin",
  displayName: "Flag Contagion Linchpin",
  description: "Mark a financial entity as a contagion linchpin based on graph analysis of contagion pathways.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    linchpinType: reqStr(),
    contagionRadius: reqInt(),
    isMonitored: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSatisfyPublicationGate = defineCreateObjectAction({
  objectType: objPublicationGate,
  apiName: "satisfy-publication-gate",
  displayName: "Satisfy Publication Gate",
  description: "Record that a governance gate has been satisfied for a pending observation, maintaining the audit trail.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateType: reqStr(),
    isSatisfied: reqBool(),
    gateSequence: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "ingest-social-post",
  displayName: "Ingest Social Post",
  description: "Ingest a publicly disclosed social media post into the systemic-finance graph for observation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    postAuthorDid: reqStr(),
    isIngested: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterFinancialEntity = defineCreateObjectAction({
  objectType: objFinancialEntity,
  apiName: "register-financial-entity",
  displayName: "Register Financial Entity",
  description: "Register a new financial entity into the systemic-finance graph from disclosed sources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityName: reqStr(),
    entityDid: reqStr(),
    isLinchpin: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
