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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5011 under ADR-2608130100 and ADR-0093.",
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

export const objVesselCertificate = defineObject({
  apiName: "VesselCertificate",
  displayName: "Vessel Certificate",
  pluralDisplayName: "Vessel Certificates",
  description: "A passenger-vessel safety certification record governing a specific ferry vessel's operational scope under ISIC 5011.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuanceDate: ts(),
    expiryDate: ts(),
    vesselCapacity: int(),
    operationalScope: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFerryVessel = defineObject({
  apiName: "FerryVessel",
  displayName: "Ferry Vessel",
  pluralDisplayName: "Ferry Vessels",
  description: "A passenger ferry vessel registered for scheduled coastal or island-connectivity service under ISIC 5011.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vesselName: str(),
    imoNumber: str(),
    buildYear: int(),
    grossTonnage: dbl(),
    homePort: str(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHullInspectionRecord = defineObject({
  apiName: "HullInspectionRecord",
  displayName: "Hull Inspection Record",
  pluralDisplayName: "Hull Inspection Records",
  description: "A robotics-assisted hull or vessel inspection outcome capturing structural integrity findings and maintenance recommendations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionDate: ts(),
    robotId: str(),
    corrosionSeverity: dbl(),
    structuralIntegrityScore: dbl(),
    findingsSummary: str(),
    requiresImmediateAction: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceOrder = defineObject({
  apiName: "MaintenanceOrder",
  displayName: "Maintenance Order",
  pluralDisplayName: "Maintenance Orders",
  description: "A scheduled or emergency maintenance work order for a ferry vessel, potentially triggered by inspection findings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderDate: ts(),
    scheduledCompletionDate: ts(),
    estimatedCost: dbl(),
    priority: str(),
    isCompleted: bool(),
    assignedRobotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBookingRecord = defineObject({
  apiName: "BookingRecord",
  displayName: "Booking Record",
  pluralDisplayName: "Booking Records",
  description: "A passenger booking or ticket record for a scheduled ferry crossing under community passenger ferry operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bookingReference: str(),
    passengerName: str(),
    sailDate: ts(),
    fareAmount: dbl(),
    isReconciled: bool(),
    originPort: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "A qualified ferry operator entity holding certification and maintenance history for their fleet under the open business model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    registrationNumber: str(),
    certificationLevel: str(),
    fleetSize: int(),
    activeSince: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCertifiesVessel = defineLink({
  apiName: "certifiesVessel",
  one: {
    object: objVesselCertificate,
    metadata: {
      apiName: "certifiedVessels",
      displayName: "certifiedVessels",
      pluralDisplayName: "certifiedVessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFerryVessel,
    metadata: {
      apiName: "certifyingCertificate",
      displayName: "certifyingCertificate",
      pluralDisplayName: "certifyingCertificate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectsVessel = defineLink({
  apiName: "inspectsVessel",
  one: {
    object: objHullInspectionRecord,
    metadata: {
      apiName: "inspectedVessels",
      displayName: "inspectedVessels",
      pluralDisplayName: "inspectedVessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFerryVessel,
    metadata: {
      apiName: "inspectionRecord",
      displayName: "inspectionRecord",
      pluralDisplayName: "inspectionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriggersMaintenance = defineLink({
  apiName: "triggersMaintenance",
  one: {
    object: objHullInspectionRecord,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "triggeringInspection",
      displayName: "triggeringInspection",
      pluralDisplayName: "triggeringInspection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBooksOnVessel = defineLink({
  apiName: "booksOnVessel",
  one: {
    object: objBookingRecord,
    metadata: {
      apiName: "bookingsOnVessel",
      displayName: "bookingsOnVessel",
      pluralDisplayName: "bookingsOnVessel",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFerryVessel,
    metadata: {
      apiName: "bookedVessel",
      displayName: "bookedVessel",
      pluralDisplayName: "bookedVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatesFleet = defineLink({
  apiName: "operatesFleet",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "fleetVessels",
      displayName: "fleetVessels",
      pluralDisplayName: "fleetVessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFerryVessel,
    metadata: {
      apiName: "operatingOperator",
      displayName: "operatingOperator",
      pluralDisplayName: "operatingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIssueVesselCertificate = defineCreateObjectAction({
  objectType: objVesselCertificate,
  apiName: "issue-vessel-certificate",
  displayName: "Issue Vessel Certificate",
  description: "Issue a new passenger-vessel safety certificate for a ferry vessel, setting issuance date, expiry, and operational scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuanceDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRoboticHullInspection = defineCreateObjectAction({
  objectType: objHullInspectionRecord,
  apiName: "run-robotic-hull-inspection",
  displayName: "Run Robotic Hull Inspection",
  description: "Create a new hull inspection record by deploying a robotic inspection unit against a vessel and capturing structural findings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionDate: reqTs(),
    robotId: reqStr(),
    corrosionSeverity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateMaintenanceOrder = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "create-maintenance-order",
  displayName: "Create Maintenance Order",
  description: "Generate a maintenance work order for a vessel, optionally linked to inspection findings, with priority and scheduling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderDate: reqTs(),
    scheduledCompletionDate: reqTs(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileBooking = defineCreateObjectAction({
  objectType: objBookingRecord,
  apiName: "reconcile-booking",
  displayName: "Reconcile Booking",
  description: "Mark a passenger booking as reconciled in the accounting ledger after fare settlement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bookingReference: reqStr(),
    passengerName: reqStr(),
    sailDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewOperatorCertification = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "renew-operator-certification",
  displayName: "Renew Operator Certification",
  description: "Renew the maritime safety certification for a ferry operator, updating compliance status and certification level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    registrationNumber: reqStr(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
