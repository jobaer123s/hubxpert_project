# -*- coding: utf-8 -*-
from odoo import models, fields, api

class InheritedPosOrderInheritPosCustomGeneric(models.Model):
    _inherit = 'pos.order'

    salesperson_id = fields.Many2one('res.partner', string='Salesperson')
