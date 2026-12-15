export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5011" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-501-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitypassengerferryoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5011" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Passenger Ferry Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 5011 sea and coastal passenger water transport covering vessel certification, robotics-assisted hull inspection, maintenance scheduling, and booking reconciliation for communit" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-passenger-ferry-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VesselCertificate": "entityId",
  "FerryVessel": "entityId",
  "HullInspectionRecord": "entityId",
  "MaintenanceOrder": "entityId",
  "BookingRecord": "entityId",
  "OperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "issue-vessel-certificate": {
    "objectType": "VesselCertificate",
    "primaryKey": "entityId"
  },
  "run-robotic-hull-inspection": {
    "objectType": "HullInspectionRecord",
    "primaryKey": "entityId"
  },
  "create-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "entityId"
  },
  "reconcile-booking": {
    "objectType": "BookingRecord",
    "primaryKey": "entityId"
  },
  "renew-operator-certification": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
