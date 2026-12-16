import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFinancialEntity = defineObject({
  apiName: "FinancialEntity",
  displayName: "Financial Entity",
  pluralDisplayName: "Financial Entitys",
  description: "A publicly disclosed financial institution or entity tracked in the systemic-finance graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    jurisdictionCode: str(),
    registrationDate: ts(),
    isSystemicallyImportant: bool(),
    edgeId: str(),
    linchpinId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSystemicEdge = defineObject({
  apiName: "SystemicEdge",
  displayName: "Systemic Edge",
  pluralDisplayName: "Systemic Edges",
  description: "A directed relationship between two financial entities representing interconnection risk.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    edgeWeight: dbl(),
    edgeType: str(),
    sourceDisclosureDate: ts(),
    isVerified: bool(),
    entityId: str(),
    postId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContagionLinchpin = defineObject({
  apiName: "ContagionLinchpin",
  displayName: "Contagion Linchpin",
  pluralDisplayName: "Contagion Linchpins",
  description: "An entity or edge identified as a critical node in systemic contagion pathways.",
  primaryKeyPropertyApiName: "linchpinId",
  titlePropertyApiName: "linchpinId",
  implementsInterfaces: interfaceMapping,
  properties: {
    linchpinId: str(),
    contagionScore: dbl(),
    flaggedAt: ts(),
    isUnderReview: bool(),
    reviewTier: str(),
    observationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResilienceObservation = defineObject({
  apiName: "ResilienceObservation",
  displayName: "Resilience Observation",
  pluralDisplayName: "Resilience Observations",
  description: "A prepared observation about systemic resilience derived from graph analysis.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    observationText: str(),
    confidenceLevel: dbl(),
    emittedAt: ts(),
    isPublicationReady: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "An ingested publicly disclosed social media post used as a signal source.",
  primaryKeyPropertyApiName: "postId",
  titlePropertyApiName: "postId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postId: str(),
    platformName: str(),
    ingestedAt: ts(),
    rawContent: str(),
    isProcessed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationGate = defineObject({
  apiName: "PublicationGate",
  displayName: "Publication Gate",
  pluralDisplayName: "Publication Gates",
  description: "A governance gate that must be satisfied before outward publication of observations.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateType: str(),
    isSatisfied: bool(),
    satisfiedAt: ts(),
    requiredApprovals: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityHasSystemicEdge = defineLink({
  apiName: "entityHasSystemicEdge",
  one: {
    object: objFinancialEntity,
    metadata: {
      apiName: "outgoingEdges",
      displayName: "outgoingEdges",
      pluralDisplayName: "outgoingEdges",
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

export const linkSystemicEdgeConnectsEntity = defineLink({
  apiName: "systemicEdgeConnectsEntity",
  one: {
    object: objSystemicEdge,
    metadata: {
      apiName: "targetEntity",
      displayName: "targetEntity",
      pluralDisplayName: "targetEntity",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinancialEntity,
    metadata: {
      apiName: "incomingEdges",
      displayName: "incomingEdges",
      pluralDisplayName: "incomingEdges",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "edgeId",
});

export const linkLinchpinFlagsEntity = defineLink({
  apiName: "linchpinFlagsEntity",
  one: {
    object: objContagionLinchpin,
    metadata: {
      apiName: "flaggedEntities",
      displayName: "flaggedEntities",
      pluralDisplayName: "flaggedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinancialEntity,
    metadata: {
      apiName: "linchpinFlags",
      displayName: "linchpinFlags",
      pluralDisplayName: "linchpinFlags",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "linchpinId",
});

export const linkObservationReferencesLinchpin = defineLink({
  apiName: "observationReferencesLinchpin",
  one: {
    object: objResilienceObservation,
    metadata: {
      apiName: "referencedLinchpins",
      displayName: "referencedLinchpins",
      pluralDisplayName: "referencedLinchpins",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContagionLinchpin,
    metadata: {
      apiName: "referencingObservations",
      displayName: "referencingObservations",
      pluralDisplayName: "referencingObservations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkSocialPostInformsEdge = defineLink({
  apiName: "socialPostInformsEdge",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "informedEdges",
      displayName: "informedEdges",
      pluralDisplayName: "informedEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSystemicEdge,
    metadata: {
      apiName: "informingPost",
      displayName: "informingPost",
      pluralDisplayName: "informingPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "postId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hokorobiSystemicResilienceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hokorobiSystemicResilienceGovernedRecords",
      displayName: "hokorobiSystemicResilienceGovernedRecords",
      pluralDisplayName: "hokorobiSystemicResilienceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinancialEntity,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "hokorobiSystemicResilienceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hokorobiSystemicResilienceDomainItems",
      displayName: "hokorobiSystemicResilienceDomainItems",
      pluralDisplayName: "hokorobiSystemicResilienceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinancialEntity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterFinancialEntity = defineCreateObjectAction({
  objectType: objFinancialEntity,
  apiName: "register-financial-entity",
  displayName: "Register Financial Entity",
  description: "Register a new publicly disclosed financial entity into the systemic-finance graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    jurisdictionCode: reqStr(),
    registrationDate: reqTs(),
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
  description: "Flag an entity or edge as a critical contagion linchpin based on graph analysis.",
  status: "active",
  parameterConfiguration: {
    linchpinId: reqStr(),
    contagionScore: reqDbl(),
    flaggedAt: reqTs(),
    isUnderReview: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitResilienceObservation = defineCreateObjectAction({
  objectType: objResilienceObservation,
  apiName: "emit-resilience-observation",
  displayName: "Emit Resilience Observation",
  description: "Generate and emit a resilience observation from current graph state.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    observationText: reqStr(),
    confidenceLevel: reqDbl(),
    emittedAt: reqTs(),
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
  description: "Ingest a publicly disclosed social media post as a signal source for graph analysis.",
  status: "active",
  parameterConfiguration: {
    postId: reqStr(),
    platformName: reqStr(),
    ingestedAt: reqTs(),
    rawContent: reqStr(),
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
  description: "Record that a governance gate has been satisfied, enabling downstream publication.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateType: reqStr(),
    isSatisfied: reqBool(),
    satisfiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
