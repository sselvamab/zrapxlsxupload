sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'project6/test/integration/FirstJourney',
		'project6/test/integration/pages/ZC_TES_MATNR_DIPList',
		'project6/test/integration/pages/ZC_TES_MATNR_DIPObjectPage'
    ],
    function(JourneyRunner, opaJourney, ZC_TES_MATNR_DIPList, ZC_TES_MATNR_DIPObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('project6') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheZC_TES_MATNR_DIPList: ZC_TES_MATNR_DIPList,
					onTheZC_TES_MATNR_DIPObjectPage: ZC_TES_MATNR_DIPObjectPage
                }
            },
            opaJourney.run
        );
    }
);