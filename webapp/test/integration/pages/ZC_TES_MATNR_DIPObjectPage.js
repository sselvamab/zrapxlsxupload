sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'project6',
            componentId: 'ZC_TES_MATNR_DIPObjectPage',
            contextPath: '/ZC_TES_MATNR_DIP'
        },
        CustomPageDefinitions
    );
});