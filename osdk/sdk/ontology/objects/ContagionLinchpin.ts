import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FinancialEntity } from './FinancialEntity.js';
import type { ResilienceObservation } from './ResilienceObservation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ContagionLinchpin {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'contagionScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'flaggedAt'
    | 'governanceStatus'
    | 'isUnderReview'
    | 'linchpinId'
    | 'observationId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'reviewTier'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly flaggedEntities: FinancialEntity.ObjectSet;
    readonly referencingObservations: $SingleLinkAccessor<ResilienceObservation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContagionScore'
     */
    readonly contagionScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlaggedAt'
     */
    readonly flaggedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsUnderReview'
     */
    readonly isUnderReview: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinchpinId'
     */
    readonly linchpinId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ObservationId'
     */
    readonly observationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewTier'
     */
    readonly reviewTier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ContagionLinchpin, ContagionLinchpin.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContagionLinchpin.Props = keyof ContagionLinchpin.Props,
  > = $Osdk.Instance<ContagionLinchpin, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContagionLinchpin.Props = keyof ContagionLinchpin.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ContagionLinchpin extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ContagionLinchpin';
  primaryKeyApiName: 'linchpinId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ContagionLinchpin.ObjectSet;
    props: ContagionLinchpin.Props;
    linksType: ContagionLinchpin.Links;
    strictProps: ContagionLinchpin.StrictProps;
    requiredProps: 'linchpinId';
    apiName: 'ContagionLinchpin';
    description: 'An entity or edge identified as a critical node in systemic contagion pathways.';
    displayName: 'Contagion Linchpin';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      flaggedEntities: $ObjectMetadata.Link<FinancialEntity, true>;
      referencingObservations: $ObjectMetadata.Link<ResilienceObservation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'linchpinId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContagionScore'
       */
      contagionScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlaggedAt'
       */
      flaggedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsUnderReview'
       */
      isUnderReview: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinchpinId'
       */
      linchpinId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationId'
       */
      observationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewTier'
       */
      reviewTier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ContagionLinchpin';
    status: 'ACTIVE';
    titleProperty: 'linchpinId';
    type: 'object';
    visibility: undefined;
  };
}

export const ContagionLinchpin = {
  type: 'object',
  apiName: 'ContagionLinchpin',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'linchpinId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ContagionLinchpin',
  },
} satisfies ContagionLinchpin & { internalDoNotUseMetadata: { rid: string } } as ContagionLinchpin;
