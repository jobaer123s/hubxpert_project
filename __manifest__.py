# -*- coding: utf-8 -*-
{
    'name': 'Custom Point of Generic hubxpert',
    'version': '1.0.0',
    'category': 'Sales/Point of Sale',
    'sequence': 1,
    'summary': 'This will help to inherit POS Base feature and functionality'
               'Inherited: Kitchen note set to multiple order line, Date filter in POS' ,
    'depends': ['base', 'point_of_sale'],
    'data': [
        'views/res_partner_inherited_view.xml',
        'views/pos_order_inherited_view.xml',
    ],
    'demo': [],
    'installable': True,
    'application': True,
    'author': "Hubxpert Ltd..",
    'website': "https://www.hubxpert.com",
    'assets': {
        # Main PoS assets, they are loaded in the PoS UI
        'point_of_sale._assets_pos': [
            'hubxpert_pos_custom/static/src/**/*',
        ],
    },
    'license': 'LGPL-3',
}
