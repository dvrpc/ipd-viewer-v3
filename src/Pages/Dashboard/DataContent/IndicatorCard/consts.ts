import { CensusTranslatedVariables } from '../../../../types';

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

export const olderAdultsBreakdown: Partial<Record<CensusTranslatedVariables, string>> = {
  oa_65to69_est: '65 to 69 years',
  oa_70to74_est: '70 to 74 years',
  oa_75to79_est: '75 to 79 years',
  oa_80to84_est: '80 to 84 years',
  oa_ov85_est: 'Over 85 years',
};

export const lowIncomeBreakdown: Partial<Record<CensusTranslatedVariables, string>> = {
  li_50pl_est: 'Below 50% of poverty level',
  li_125pl_est: 'Below 125% of poverty level',
  li_150pl_est: 'Below 150% of poverty level',
  li_185pl_est: 'Below 185% of poverty level',
  li_200pl_est: 'Below 200% of poverty level',
};

export const disabilityBreakdown: Partial<Record<CensusTranslatedVariables, string>> = {
  d_hearing_est: 'With a hearing difficulty',
  d_vision_est: 'With a vision difficulty',
  d_cognitive_est: 'With a cognitive difficulty',
  d_ambulatory_est: 'With a ambulatory difficulty',
  d_self_est: 'With a self-care difficulty',
  d_ind_est: 'With a independent living difficulty',
};

export const ethnicityDescription = `This indicator uses ethnicity data from the ACS and includes all persons in the region who identified themselves as being of Hispanic, Latino, Spanish, Mexican, Chicano, Cuban, Puerto Rican, or Other Hispanic origin.`;
export const disabilityDescription = `This indicator uses disability data from the ACS and includes all persons in the region who indicated they experience one or more physical and/or mental disabilities.`;
export const foreignBornDescription = `This indicator uses national origin data from the ACS and includes all persons in the region who indicated they were born outside of the United States in their Census form.`;
export const genderDescription = `This indicator uses sex data from the ACS and captures the Census Bureau's estimate of all persons identifying as female when given the choice of male or female on the survey form.`;
export const lepDescription = `This indicator uses language data from the ACS and includes all persons in the region who indicated they speak English less than “very well”.`;
export const lowIncomeDescription = `This indicator uses income data from the ACS and includes all persons in the region who have a household income below 200% of the national poverty level.`;
export const olderAdultsDescription = `This indicator uses age data from the ACS and includes all persons in the region 65 years and older.`;
export const raceDescription = `This indicator uses race data from the ACS and includes all persons in the region who identified themselves as one or more of the following races in their Census form: Black or African American, American Indian, Alaskan Native, Asian Indian, Japanese, Native Hawaiian, Chinese, Korean, Guamanian or Chamorro, Filipino, Vietnamese, Samoan, Other Asian, and/or Other Pacific Islander.`;
export const youthDescription = `This indicator uses age data from the ACS and includes all persons in the region under 18 years old.`;
