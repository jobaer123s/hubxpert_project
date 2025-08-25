import { Component, onMounted, useRef, useState } from "@odoo/owl";
import { Dialog } from "@web/core/dialog/dialog";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { _t } from "@web/core/l10n/translation";
import { useService } from "@web/core/utils/hooks";

export class SalespersonPopup extends Component {
    static template = "hubxpert_pos_custom.SalespersonPopup";
    static components = { Dialog };
    static props = {
        title: String,
        buttons: { type: Array },
        startingValue: { type: String, optional: true },
        getPayload: Function,
        close: Function,
    };

    setup() {
        this.notification = useService("notification");
        this.pos = usePos();
        this.state = useState({
            selectedId: this.props.startingValue || "",
        });
    }

    selectSalesperson(clickedButton) {
        // Always cast to string here
        this.state.selectedId = String(clickedButton.id);
    }

    confirm() {
        const selected = this.props.buttons.find(
            (b) => String(b.id) === this.state.selectedId
        );
        console.log('confirm selected', selected.id)
        const order = this.pos.get_order();
        order.update({ salesperson_id: selected.id });
        // order.salesperson_id = selected.id
        console.log('order=====', order)
        this.notification.add(_t(`Salesperson set: ${selected.label}`), { type: "success" });
        this.props.close();
    }

    close() {
        this.props.close();
    }
}
