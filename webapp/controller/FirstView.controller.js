sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/date/UI5Date",
    "sap/ui/unified/library",
], (Controller, JSONModel, UI5Date, unifiedLibrary) => {
    "use strict";

    return Controller.extend("com.mandeeplology.zvaccinationtracker.controller.FirstView", {

        onInit: function () {
            let that = this;
            var CalendarDayType = unifiedLibrary.CalendarDayType;
            let oModel = new JSONModel({
                "data": [
                    {
                        "vaccinationName": "Typhoid Conjugate Vaccine (TCV)",
                        "company": "Bharat Biotech",
                        "startDate": UI5Date.getInstance(2025, 7, 10, 9, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 10, 10, 0),
                        "sStartDate": "10th August 2025, 09:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type01
                    },
                    {
                        "vaccinationName": "PCV20 (Prevnar 20)",
                        "company": "Pfizer",
                        "startDate": UI5Date.getInstance(2025, 7, 10, 10, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 10, 11, 0),
                        "sStartDate": "10th August 2025, 10:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type02
                    },
                    {
                        "vaccinationName": "Influenza Vaccine",
                        "company": "GSK / Various",
                        "startDate": UI5Date.getInstance(2025, 7, 10, 11, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 10, 12, 0),
                        "sStartDate": "10th August 2025, 11:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type03
                    },
                    {
                        "vaccinationName": "RSV Vaccine",
                        "company": "GSK",
                        "startDate": UI5Date.getInstance(2025, 7, 11, 9, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 11, 10, 0),
                        "sStartDate": "11th August 2025, 09:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type04
                    },
                    {
                        "vaccinationName": "RSV Vaccine",
                        "company": "Pfizer",
                        "startDate": UI5Date.getInstance(2025, 7, 11, 10, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 11, 11, 0),
                        "sStartDate": "11th August 2025, 10:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type05
                    },
                    {
                        "vaccinationName": "RSV Monoclonal",
                        "company": "Sanofi/AstraZeneca",
                        "startDate": UI5Date.getInstance(2025, 7, 11, 11, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 11, 12, 0),
                        "sStartDate": "11th August 2025, 11:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type06
                    },
                    {
                        "vaccinationName": "Meningococcal Pentavalent",
                        "company": "Pfizer",
                        "startDate": UI5Date.getInstance(2025, 7, 12, 9, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 12, 10, 0),
                        "sStartDate": "12th August 2025, 09:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type07
                    },
                    {
                        "vaccinationName": "Meningococcal Pentavalent",
                        "company": "GSK",
                        "startDate": UI5Date.getInstance(2025, 7, 12, 10, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 12, 11, 0),
                        "sStartDate": "12th August 2025, 10:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type08
                    },
                    {
                        "vaccinationName": "Dengue Vaccine",
                        "company": "Takeda",
                        "startDate": UI5Date.getInstance(2025, 7, 12, 11, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 12, 12, 0),
                        "sStartDate": "12th August 2025, 11:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type09
                    },
                    {
                        "vaccinationName": "Dengue Vaccine",
                        "company": "Sanofi Pasteur",
                        "startDate": UI5Date.getInstance(2025, 7, 13, 9, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 13, 10, 0),
                        "sStartDate": "13th August 2025, 09:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type01
                    },
                    {
                        "vaccinationName": "COVID‑19",
                        "company": "Pfizer / Moderna",
                        "startDate": UI5Date.getInstance(2025, 7, 13, 10, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 13, 11, 0),
                        "sStartDate": "13th August 2025, 10:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type02
                    },
                    {
                        "vaccinationName": "COVID‑19",
                        "company": "Arcturus Therapeutics",
                        "startDate": UI5Date.getInstance(2025, 7, 13, 11, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 13, 12, 0),
                        "sStartDate": "13th August 2025, 11:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type03
                    },
                    {
                        "vaccinationName": "Chikungunya Vaccine",
                        "company": "Valneva",
                        "startDate": UI5Date.getInstance(2025, 7, 25, 9, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 25, 10, 0),
                        "sStartDate": "25th August 2025, 09:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type04
                    },
                    {
                        "vaccinationName": "Chikungunya Vaccine",
                        "company": "Bavarian Nordic",
                        "startDate": UI5Date.getInstance(2025, 7, 25, 10, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 25, 11, 0),
                        "sStartDate": "25th August 2025, 10:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type05
                    },
                    {
                        "vaccinationName": "Herpes Zoster Vaccine",
                        "company": "GSK",
                        "startDate": UI5Date.getInstance(2025, 7, 26, 9, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 26, 10, 0),
                        "sStartDate": "26th August 2025, 09:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type06
                    },
                    {
                        "vaccinationName": "Hepatitis E Vaccine",
                        "company": "Urhik",
                        "startDate": UI5Date.getInstance(2025, 7, 26, 10, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 26, 11, 0),
                        "sStartDate": "26th August 2025, 10:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type07
                    },
                    {
                        "vaccinationName": "Rotavirus Vaccine",
                        "company": "Bharat Biotech",
                        "startDate": UI5Date.getInstance(2025, 7, 26, 11, 0),
                        "endDate": UI5Date.getInstance(2025, 7, 26, 12, 0),
                        "sStartDate": "26th August 2025, 11:00 AM",
                        "type": "Oral",
                        "color": CalendarDayType.Type08
                    },
                    {
                        "vaccinationName": "Typhoid Vi Conjugate",
                        "company": "Bharat Biotech",
                        "startDate": UI5Date.getInstance(2025, 10, 1, 10, 0),
                        "endDate": UI5Date.getInstance(2025, 10, 1, 11, 0),
                        "sStartDate": "1st November 2025, 10:00 AM",
                        "type": "Injectable",
                        "color": CalendarDayType.Type09
                    }
                ]
            }
            );
            that.getView().setModel(oModel, "oVaccinationModel");

            let oViewConfig = {
                table: true,
                calender: false
            }
            let oViewConfigModel = new JSONModel(oViewConfig);
            that.getView().setModel(oViewConfigModel, "oViewConfigModel");
        }
    });
});