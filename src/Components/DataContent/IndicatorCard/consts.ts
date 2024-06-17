import { CensusTranslatedVariables } from "../../../../types";

export const racialMinorityBreakdown: Partial<Record<CensusTranslatedVariables, string>> = {
    rm_blk_est: 'Black or African American Alone',
    rm_aia_est: 'American Indian and Alaska Native alone',
    rm_asn_est: 'Asian alone',
    rm_hpi_est: 'Native Hawaiian and Other Pacific Islander alone',
    rm_oth_est: 'Some Other Race alone',
    rm_two_est: 'Two or More Races:',
};

export const youthBreakdown: Partial<Record<CensusTranslatedVariables, string>> = {
    y_un3_est: 'Under 3 years',
    y_3to4_est: '3 to 4 years',
    y_5_est: '5 years',
    y_6to8_est: '6 to 8 years',
    y_9to11_est: '9 to 11 years',
    y_12to14_est: '12 to 14 years',
    y_15to17_est: '15 to 17 years',
};