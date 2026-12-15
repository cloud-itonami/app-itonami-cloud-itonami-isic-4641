import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyForcedLabor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditTrailDepth: {
      displayName: 'AuditTrailDepth';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isForcedLaborCleared: {
      displayName: 'IsForcedLaborCleared';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    originCountryCode: {
      displayName: 'OriginCountryCode';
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
    verificationDate: {
      displayName: 'VerificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Executes forced-labor supply-chain verification and updates isForcedLaborCleared and verificationDate.
   */
  export interface Params {
    readonly auditTrailDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isForcedLaborCleared: ActionParam.PrimitiveType<'boolean'>;

    readonly originCountryCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDate: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes forced-labor supply-chain verification and updates isForcedLaborCleared and verificationDate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyForcedLabor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyForcedLabor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes forced-labor supply-chain verification and updates isForcedLaborCleared and verificationDate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [auditTrailDepth]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isForcedLaborCleared
 * @param {ActionParam.PrimitiveType<"string">} originCountryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verificationDate
 */
export interface verifyForcedLabor extends ActionDefinition<verifyForcedLabor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyForcedLabor';
    description: 'Executes forced-labor supply-chain verification and updates isForcedLaborCleared and verificationDate.';
    displayName: 'Verify Forced Labor';
    modifiedEntities: {
      SupplyChainRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyForcedLabor.ParamsDefinition;
    rid: 'ri.action.verify-forced-labor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-forced-labor';

    signatures: verifyForcedLabor.Signatures;
  };
  apiName: 'verifyForcedLabor';
  type: 'action';
  unsanitizedApiName: 'verify-forced-labor';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyForcedLabor: verifyForcedLabor = {
  apiName: 'verifyForcedLabor',
  type: 'action',
  unsanitizedApiName: 'verify-forced-labor',
  osdkMetadata: $osdkMetadata,
};
