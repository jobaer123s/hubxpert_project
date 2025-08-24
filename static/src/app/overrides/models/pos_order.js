import { PosOrder } from "@point_of_sale/app/models/pos_order";
import { patch } from "@web/core/utils/patch";

patch(PosOrder.prototype, {
    setup(vals) {
        super.setup(...arguments);
        console.log('vals====', vals)
        this.salesperson_id = vals.salesperson_id || null;
    },

    export_as_JSON() {
        const json = super.export_as_JSON(...arguments);
        json.salesperson_id = this.salesperson_id || false;
        return json;
    },

    init_from_JSON(json) {
        super.init_from_JSON(...arguments);
        this.salesperson_id = json.salesperson_id || null;
    },

    preparePreparationOrder(order, orderline) {
        const preparationOrder = super.preparePreparationOrder(...arguments);
        preparationOrder.salesperson_id = order.salesperson_id;

        return preparationOrder;
    },
});