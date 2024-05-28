import { IndicatorIds, IndicatorLabels } from "./types";

export const headerHeight = 60;

export const IndicatorOptionMap = {
    "ipd_default": "Indicators of Potential Disadvantage",
    "youth": "Youth",
    "older_adults": "Older Adults",
    "female": "Female",
    "racial_minority": "Racial Minority",
    "ethnic_minority": "Ethnic Minority",
    "foreign_born": "Foreign-Born",
    "lep": "Limited English Proficiency (LEP)",
    "disabled": "Disabled",
    "low_income": "Low Income"
} as Record<IndicatorIds, IndicatorLabels>