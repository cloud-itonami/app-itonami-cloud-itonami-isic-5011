import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingReference: {
      displayName: 'BookingReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    fareAmount: {
      displayName: 'FareAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originPort: {
      displayName: 'OriginPort';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    passengerName: {
      displayName: 'PassengerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sailDate: {
      displayName: 'SailDate';
      multiplicity: false;
      nullable: false;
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
   * Mark a passenger booking as reconciled in the accounting ledger after fare settlement.
   */
  export interface Params {
    readonly bookingReference: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fareAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReconciled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originPort?: ActionParam.PrimitiveType<'string'> | null;

    readonly passengerName: ActionParam.PrimitiveType<'string'>;

    readonly sailDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a passenger booking as reconciled in the accounting ledger after fare settlement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a passenger booking as reconciled in the accounting ledger after fare settlement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bookingReference
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [fareAmount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReconciled]
 * @param {ActionParam.PrimitiveType<"string">} [originPort]
 * @param {ActionParam.PrimitiveType<"string">} passengerName
 * @param {ActionParam.PrimitiveType<"timestamp">} sailDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcileBooking extends ActionDefinition<reconcileBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileBooking';
    description: 'Mark a passenger booking as reconciled in the accounting ledger after fare settlement.';
    displayName: 'Reconcile Booking';
    modifiedEntities: {
      BookingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileBooking.ParamsDefinition;
    rid: 'ri.action.reconcile-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-booking';

    signatures: reconcileBooking.Signatures;
  };
  apiName: 'reconcileBooking';
  type: 'action';
  unsanitizedApiName: 'reconcile-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileBooking: reconcileBooking = {
  apiName: 'reconcileBooking',
  type: 'action',
  unsanitizedApiName: 'reconcile-booking',
  osdkMetadata: $osdkMetadata,
};
