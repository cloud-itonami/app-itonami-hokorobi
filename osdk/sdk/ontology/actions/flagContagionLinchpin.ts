import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagContagionLinchpin {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contagionScore: {
      displayName: 'ContagionScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flaggedAt: {
      displayName: 'FlaggedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isUnderReview: {
      displayName: 'IsUnderReview';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    linchpinId: {
      displayName: 'LinchpinId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewTier: {
      displayName: 'ReviewTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Flag an entity or edge as a critical contagion linchpin based on graph analysis.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contagionScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUnderReview: ActionParam.PrimitiveType<'boolean'>;

    readonly linchpinId: ActionParam.PrimitiveType<'string'>;

    readonly observationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag an entity or edge as a critical contagion linchpin based on graph analysis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagContagionLinchpin.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagContagionLinchpin.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flag an entity or edge as a critical contagion linchpin based on graph analysis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} contagionScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} flaggedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isUnderReview
 * @param {ActionParam.PrimitiveType<"string">} linchpinId
 * @param {ActionParam.PrimitiveType<"string">} [observationId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [reviewTier]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagContagionLinchpin extends ActionDefinition<flagContagionLinchpin.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagContagionLinchpin';
    description: 'Flag an entity or edge as a critical contagion linchpin based on graph analysis.';
    displayName: 'Flag Contagion Linchpin';
    modifiedEntities: {
      ContagionLinchpin: {
        created: true;
        modified: false;
      };
    };
    parameters: flagContagionLinchpin.ParamsDefinition;
    rid: 'ri.action.flag-contagion-linchpin';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-contagion-linchpin';

    signatures: flagContagionLinchpin.Signatures;
  };
  apiName: 'flagContagionLinchpin';
  type: 'action';
  unsanitizedApiName: 'flag-contagion-linchpin';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagContagionLinchpin: flagContagionLinchpin = {
  apiName: 'flagContagionLinchpin',
  type: 'action',
  unsanitizedApiName: 'flag-contagion-linchpin',
  osdkMetadata: $osdkMetadata,
};
