import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchShipmentOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationRegion: {
      displayName: 'DestinationRegion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    quantityUnits: {
      displayName: 'QuantityUnits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippingStatus: {
      displayName: 'ShippingStatus';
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
   * Mark a shipment order as dispatched and record the dispatch timestamp.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationRegion: ActionParam.PrimitiveType<'string'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly quantityUnits: ActionParam.PrimitiveType<'integer'>;

    readonly shipmentId: ActionParam.PrimitiveType<'string'>;

    readonly shippingStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a shipment order as dispatched and record the dispatch timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchShipmentOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchShipmentOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a shipment order as dispatched and record the dispatch timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationRegion
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} quantityUnits
 * @param {ActionParam.PrimitiveType<"string">} shipmentId
 * @param {ActionParam.PrimitiveType<"string">} shippingStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchShipmentOrder extends ActionDefinition<dispatchShipmentOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchShipmentOrder';
    description: 'Mark a shipment order as dispatched and record the dispatch timestamp.';
    displayName: 'Dispatch Shipment Order';
    modifiedEntities: {
      ShipmentOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchShipmentOrder.ParamsDefinition;
    rid: 'ri.action.dispatch-shipment-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-shipment-order';

    signatures: dispatchShipmentOrder.Signatures;
  };
  apiName: 'dispatchShipmentOrder';
  type: 'action';
  unsanitizedApiName: 'dispatch-shipment-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchShipmentOrder: dispatchShipmentOrder = {
  apiName: 'dispatchShipmentOrder',
  type: 'action',
  unsanitizedApiName: 'dispatch-shipment-order',
  osdkMetadata: $osdkMetadata,
};
