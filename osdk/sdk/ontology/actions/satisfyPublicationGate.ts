import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace satisfyPublicationGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateSequence: {
      displayName: 'GateSequence';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    gateType: {
      displayName: 'GateType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSatisfied: {
      displayName: 'IsSatisfied';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    satisfiedAt: {
      displayName: 'SatisfiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Record that a governance gate has been satisfied for a pending observation, maintaining the audit trail.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateSequence: ActionParam.PrimitiveType<'integer'>;

    readonly gateType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSatisfied: ActionParam.PrimitiveType<'boolean'>;

    readonly satisfiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record that a governance gate has been satisfied for a pending observation, maintaining the audit trail.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: satisfyPublicationGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<satisfyPublicationGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record that a governance gate has been satisfied for a pending observation, maintaining the audit trail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} gateSequence
 * @param {ActionParam.PrimitiveType<"string">} gateType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSatisfied
 * @param {ActionParam.PrimitiveType<"timestamp">} [satisfiedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface satisfyPublicationGate extends ActionDefinition<satisfyPublicationGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'satisfyPublicationGate';
    description: 'Record that a governance gate has been satisfied for a pending observation, maintaining the audit trail.';
    displayName: 'Satisfy Publication Gate';
    modifiedEntities: {
      PublicationGate: {
        created: true;
        modified: false;
      };
    };
    parameters: satisfyPublicationGate.ParamsDefinition;
    rid: 'ri.action.satisfy-publication-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'satisfy-publication-gate';

    signatures: satisfyPublicationGate.Signatures;
  };
  apiName: 'satisfyPublicationGate';
  type: 'action';
  unsanitizedApiName: 'satisfy-publication-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const satisfyPublicationGate: satisfyPublicationGate = {
  apiName: 'satisfyPublicationGate',
  type: 'action',
  unsanitizedApiName: 'satisfy-publication-gate',
  osdkMetadata: $osdkMetadata,
};
