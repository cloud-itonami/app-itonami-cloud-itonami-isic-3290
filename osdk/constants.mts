export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3290" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-329-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.writinginstrumentplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3290" as const;
export const ONTOLOGY_DISPLAY_NAME = "Writing Instrument Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 3290 writing-instrument plant operations coordination covering production batches, equipment maintenance, safety flags, and shipment tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/writing-instrument-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "PlantEquipment": "equipmentId",
  "MaintenanceSchedule": "scheduleId",
  "SafetyConcernFlag": "flagId",
  "ShipmentOrder": "shipmentId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "flagId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "shipmentId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
