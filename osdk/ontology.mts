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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4641 under ADR-2608130100 and ADR-0093.",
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

export const objTextileOrder = defineObject({
  apiName: "TextileOrder",
  displayName: "Textile Order",
  pluralDisplayName: "Textile Orders",
  description: "A purchase order received by the wholesale trader for textiles, clothing or footwear goods.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    orderDate: ts(),
    totalAmount: dbl(),
    isApproved: bool(),
    lineItemCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCounterpartyEntity = defineObject({
  apiName: "CounterpartyEntity",
  displayName: "Counterparty Entity",
  pluralDisplayName: "Counterparty Entitys",
  description: "A trading counterparty (buyer or supplier) subject to per-jurisdiction diligence and sanctions screening.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    jurisdictionCode: str(),
    sanctionsScreeningDate: ts(),
    isSanctionsCleared: bool(),
    creditScore: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyChainRecord = defineObject({
  apiName: "SupplyChainRecord",
  displayName: "Supply Chain Record",
  pluralDisplayName: "Supply Chain Records",
  description: "A supply-chain traceability record supporting forced-labor rebuttable-presumption verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originCountryCode: str(),
    verificationDate: ts(),
    isForcedLaborCleared: bool(),
    auditTrailDepth: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGoodsDispatch = defineObject({
  apiName: "GoodsDispatch",
  displayName: "Goods Dispatch",
  pluralDisplayName: "Goods Dispatchs",
  description: "A shipment record for dispatched textile, apparel or footwear goods from the warehouse.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchNumber: str(),
    dispatchDate: ts(),
    shippingWeightKg: dbl(),
    isDelivered: bool(),
    carrierCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvoiceSettlement = defineObject({
  apiName: "InvoiceSettlement",
  displayName: "Invoice Settlement",
  pluralDisplayName: "Invoice Settlements",
  description: "An invoice issued and settled against a dispatched order for payment collection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    issueDate: ts(),
    dueDate: ts(),
    settledAmount: dbl(),
    isFullySettled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An automated or operator decision record produced by the Textile Trading Governor for a given trade phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    decisionTimestamp: ts(),
    phaseName: str(),
    isApproved: bool(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderHasCounterparty = defineLink({
  apiName: "orderHasCounterparty",
  one: {
    object: objTextileOrder,
    metadata: {
      apiName: "counterparty",
      displayName: "counterparty",
      pluralDisplayName: "counterparty",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCounterpartyEntity,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCounterpartyHasSupplyChain = defineLink({
  apiName: "counterpartyHasSupplyChain",
  one: {
    object: objCounterpartyEntity,
    metadata: {
      apiName: "supplyChainRecords",
      displayName: "supplyChainRecords",
      pluralDisplayName: "supplyChainRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyChainRecord,
    metadata: {
      apiName: "counterparty",
      displayName: "counterparty",
      pluralDisplayName: "counterparty",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderHasDispatch = defineLink({
  apiName: "orderHasDispatch",
  one: {
    object: objTextileOrder,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGoodsDispatch,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchHasInvoice = defineLink({
  apiName: "dispatchHasInvoice",
  one: {
    object: objGoodsDispatch,
    metadata: {
      apiName: "invoice",
      displayName: "invoice",
      pluralDisplayName: "invoice",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvoiceSettlement,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecidedOnOrder = defineLink({
  apiName: "governorDecidedOnOrder",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTextileOrder,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveTextileOrder = defineCreateObjectAction({
  objectType: objTextileOrder,
  apiName: "approve-textile-order",
  displayName: "Approve Textile Order",
  description: "Sets isApproved to true on a textile order after all governor gates have passed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    orderDate: reqTs(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSanctionsScreening = defineCreateObjectAction({
  objectType: objCounterpartyEntity,
  apiName: "run-sanctions-screening",
  displayName: "Run Sanctions Screening",
  description: "Triggers a sanctions screening run and updates sanctionsScreeningDate and isSanctionsCleared.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    jurisdictionCode: reqStr(),
    sanctionsScreeningDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyForcedLabor = defineCreateObjectAction({
  objectType: objSupplyChainRecord,
  apiName: "verify-forced-labor",
  displayName: "Verify Forced Labor",
  description: "Executes forced-labor supply-chain verification and updates isForcedLaborCleared and verificationDate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originCountryCode: reqStr(),
    verificationDate: reqTs(),
    isForcedLaborCleared: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchGoods = defineCreateObjectAction({
  objectType: objGoodsDispatch,
  apiName: "dispatch-goods",
  displayName: "Dispatch Goods",
  description: "Creates or updates a goods dispatch record and sets dispatchDate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchNumber: reqStr(),
    dispatchDate: reqTs(),
    shippingWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleInvoice = defineCreateObjectAction({
  objectType: objInvoiceSettlement,
  apiName: "settle-invoice",
  displayName: "Settle Invoice",
  description: "Records a payment against an invoice and updates settledAmount and isFullySettled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    issueDate: reqTs(),
    dueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
