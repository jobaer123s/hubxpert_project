import { OrderlineNoteButton } from "@point_of_sale/app/screens/product_screen/control_buttons/customer_note_button/customer_note_button";
import { patch } from "@web/core/utils/patch";
import { _t } from "@web/core/l10n/translation";
import { TextInputPopup } from "@point_of_sale/app/utils/input_popups/text_input_popup";
import { SalespersonPopup } from "./message_input_popup";
import { makeAwaitable } from "@point_of_sale/app/store/make_awaitable_dialog";

patch(OrderlineNoteButton.prototype, {
     async openSalespersonPopup() {
        const partners = this.pos.models["res.partner"].getAll()
            .filter(p => p.is_salesperson);
        console.log('partners', partners)
        const buttons = partners.map(sp => ({
            id: sp.id,
            label: sp.name,
        }));

        const order = this.pos.get_order();
        const lastSalespersonId = order?.salesperson_id ? order.salesperson_id.id : null
        console.log('lastSalespersonId', order,lastSalespersonId)
        await makeAwaitable(this.dialog, SalespersonPopup, {
            title: _t("Select Salesperson"),
            buttons,
            startingValue: lastSalespersonId ? String(lastSalespersonId) : "",
        });

        // if (payload) {
        //     console.log('selected', payload)
        //     order.salesperson_id = payload.id; // attach to order object in POS
        //     this.notification.add(_t(`Salesperson set: ${payload.label}`), { type: "success" });
        // }
    },
})