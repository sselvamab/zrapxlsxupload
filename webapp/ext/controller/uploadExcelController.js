sap.ui.define([
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/core/Fragment"
], function (MessageToast, MessageBox, Fragment) {
    "use strict";

    let _pDialog = null;
    let _selectedFile = null;

    return {
        // 📌 Open Upload Dialog
        uploadExcel: function () {
            console.log("🚀 Opening Upload Dialog...");
            let that = this; // Keep reference to main controller

            if (!_pDialog) {
                console.log("📂 Loading dialog fragment...");
                _pDialog = Fragment.load({
                    id: "UploadSheetDialog",
                    name: "project6.ext.fragment.UploadExcelDialog",
                    controller: {
                        onUploadSheetChange: function (oEvent) {
                            _selectedFile = oEvent.getParameter("files")[0];
                            console.log("📂 File selected:", _selectedFile);
                        },

                        onConfirmUpload: async function () {
                            console.log("📤 Confirm Upload clicked");

                            if (!_selectedFile) {
                                return MessageToast.show("⚠ Please choose a file first!");
                            }

                            try {
                                // Convert file to Base64
                                const arrayBuffer = await _selectedFile.arrayBuffer();
                                const base64String = btoa(
                                    new Uint8Array(arrayBuffer)
                                        .reduce((data, byte) => data + String.fromCharCode(byte), "")
                                );

                                console.log("📄 Base64 Value:", base64String);
                                console.log("✅ Base64 size:", base64String.length);

                                // Call RAP Action from main controller
                                try {
                                    // 1️⃣ Get OData V4 Model
                                    var oModel;
                                    sap.ui.core.Component.registry.forEach(function (comp) {
                                        if (comp.getModel() && comp.getModel().isA("sap.ui.model.odata.v4.ODataModel")) {
                                            oModel = comp.getModel();
                                            console.log("✅ Found OData V4 Model:", comp.getMetadata().getName());
                                        }
                                    });
                    
                                    if (!oModel) {
                                        return MessageToast.show("❌ No OData V4 Model found!");
                                    }
                    
                                    // 2️⃣ Find ListReport Table
                                    var oTable;
                                    sap.ui.core.Element.registry.forEach(function (control) {
                                        if (control.isA("sap.ui.mdc.Table")) {
                                            oTable = control;
                                        }
                                    });
                    
                                    if (!oTable) {
                                        return MessageToast.show("❌ Table not found in ListReport!");
                                    }
                    
                                    // 3️⃣ Get Selected Row Context
                                    var aSelectedContexts = oTable.getSelectedContexts();
                                    if (!aSelectedContexts.length) {
                                        return MessageToast.show("⚠ Please select a row first!");
                                    }
                                    var oContext = aSelectedContexts[0];
                                    console.log("📌 Selected Context Path:", oContext.getPath());
                    
                                    // 4️⃣ Fetch Namespace dynamically
                                    var oMetaModel = oModel.getMetaModel();
                                    var sEntitySetPath = "/" + oContext.getPath().split("(")[0].replace("/", "");
                                    var oEntitySetMeta = await oMetaModel.requestObject(sEntitySetPath);
                                    console.log("📂 EntitySet Meta:", oEntitySetMeta);
                    
                                    var sNamespace = oEntitySetMeta.$Type.split(".").slice(0, -1).join(".");
                                    var sActionFullName = `${sNamespace}.FileUploader`; // Adjust name if different
                    
                                    console.log(`🚀 Calling Bound Action: ${sActionFullName}`);
                    
                                    // 5️⃣ Bind & Execute Action with Base64
                                    var oAction = oModel.bindContext(
                                        `${sActionFullName}(...)`,
                                        oContext,
                                        { $$inheritExpandSelect: true }
                                    );
                    
                                    oAction.setParameter("excelattachment", base64String); // Adjust parameter name if needed
                    
                                    await oAction.execute();
                    
                                    var oResult = oAction.getBoundContext().getObject();
                                    console.log("✅ Action Result:", oResult);
                                    MessageToast.show("✅ FileUploader executed successfully");
                    
                                } catch (err) {
                                    console.error("❌ RAP Action Error:", err);
                                    MessageBox.error("Error: " + err.message);
                                }

                            } catch (err) {
                                console.error("❌ Error:", err);
                                MessageBox.error("Error: " + err.message);
                            }
                        },

                        onCancelUpload: function () {
                            console.log("❌ Cancel clicked");
                            Fragment.byId("UploadSheetDialog", "UploadSheetDialog").close();
                        }
                    }
                }).then((oDialog) => {
                    // Attach dialog to root
                    let oComponent;
                    sap.ui.core.Component.registry.forEach((comp) => {
                        if (comp.getModel()) {
                            oComponent = comp;
                        }
                    });
                    oComponent.getRootControl().addDependent(oDialog);
                    return oDialog;
                }).catch((err) => {
                    console.error("❌ Error loading dialog:", err);
                });
            }

            _pDialog.then((oDialog) => {
                console.log("📌 Opening dialog now");
                oDialog.open();
            });
        },

        // 📌 Call RAP Bound Action
        
           
      
    };
});
