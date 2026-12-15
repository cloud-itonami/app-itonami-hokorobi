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
    contagionRadius: {
      displayName: 'ContagionRadius';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    flaggedAt: {
      displayName: 'FlaggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMonitored: {
      displayName: 'IsMonitored';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    linchpinType: {
      displayName: 'LinchpinType';
      multiplicity: false;
      nullable: false;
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
   * Mark a financial entity as a contagion linchpin based on graph analysis of contagion pathways.
   */
  export interface Params {
    readonly contagionRadius: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMonitored: ActionParam.PrimitiveType<'boolean'>;

    readonly linchpinType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a financial entity as a contagion linchpin based on graph analysis of contagion pathways.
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
 * Mark a financial entity as a contagion linchpin based on graph analysis of contagion pathways.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} contagionRadius
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [flaggedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMonitored
 * @param {ActionParam.PrimitiveType<"string">} linchpinType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagContagionLinchpin extends ActionDefinition<flagContagionLinchpin.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagContagionLinchpin';
    description: 'Mark a financial entity as a contagion linchpin based on graph analysis of contagion pathways.';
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
