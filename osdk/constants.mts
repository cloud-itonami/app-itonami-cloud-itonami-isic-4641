export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4641" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-464-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.textilewholesaletrade" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4641" as const;
export const ONTOLOGY_DISPLAY_NAME = "Textile Wholesale Trade Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4641 wholesale of textiles, clothing and footwear covering order intake, counterparty diligence, sanctions screening, forced-labor supply-chain verification, goods dispatch and" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/textile-wholesale-trade-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TextileOrder": "entityId",
  "CounterpartyEntity": "entityId",
  "SupplyChainRecord": "entityId",
  "GoodsDispatch": "entityId",
  "InvoiceSettlement": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-textile-order": {
    "objectType": "TextileOrder",
    "primaryKey": "entityId"
  },
  "run-sanctions-screening": {
    "objectType": "CounterpartyEntity",
    "primaryKey": "entityId"
  },
  "verify-forced-labor": {
    "objectType": "SupplyChainRecord",
    "primaryKey": "entityId"
  },
  "dispatch-goods": {
    "objectType": "GoodsDispatch",
    "primaryKey": "entityId"
  },
  "settle-invoice": {
    "objectType": "InvoiceSettlement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
