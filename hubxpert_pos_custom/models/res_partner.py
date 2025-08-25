# -*- coding: utf-8 -*-
from odoo import models, fields, api

class InheritedResPartnerInheritPOSCustom(models.Model):
    _inherit = 'res.partner'

    is_salesperson = fields.Boolean(default=False)

    @api.model
    def _load_pos_data_fields(self, config_id):
        return super(InheritedResPartnerInheritPOSCustom, self)._load_pos_data_fields(config_id) + ['is_salesperson']