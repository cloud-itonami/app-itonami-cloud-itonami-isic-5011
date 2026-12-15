import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runRoboticHullInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    corrosionSeverity: {
      displayName: 'CorrosionSeverity';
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
    findingsSummary: {
      displayName: 'FindingsSummary';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionDate: {
      displayName: 'InspectionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requiresImmediateAction: {
      displayName: 'RequiresImmediateAction';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    structuralIntegrityScore: {
      displayName: 'StructuralIntegrityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Create a new hull inspection record by deploying a robotic inspection unit against a vessel and capturing structural findings.
   */
  export interface Params {
    readonly corrosionSeverity: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly requiresImmediateAction?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly structuralIntegrityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new hull inspection record by deploying a robotic inspection unit against a vessel and capturing structural findings.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runRoboticHullInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runRoboticHullInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new hull inspection record by deploying a robotic inspection unit against a vessel and capturing structural findings.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} corrosionSeverity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [findingsSummary]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} inspectionDate
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresImmediateAction]
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"double">} [structuralIntegrityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runRoboticHullInspection extends ActionDefinition<runRoboticHullInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runRoboticHullInspection';
    description: 'Create a new hull inspection record by deploying a robotic inspection unit against a vessel and capturing structural findings.';
    displayName: 'Run Robotic Hull Inspection';
    modifiedEntities: {
      HullInspectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: runRoboticHullInspection.ParamsDefinition;
    rid: 'ri.action.run-robotic-hull-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-robotic-hull-inspection';

    signatures: runRoboticHullInspection.Signatures;
  };
  apiName: 'runRoboticHullInspection';
  type: 'action';
  unsanitizedApiName: 'run-robotic-hull-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const runRoboticHullInspection: runRoboticHullInspection = {
  apiName: 'runRoboticHullInspection',
  type: 'action',
  unsanitizedApiName: 'run-robotic-hull-inspection',
  osdkMetadata: $osdkMetadata,
};
