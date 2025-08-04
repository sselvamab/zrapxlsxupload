sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'project6',
            componentId: 'ZC_TES_MATNR_DIPList',
            contextPath: '/ZC_TES_MATNR_DIP'
        },
        CustomPageDefinitions
    );
});