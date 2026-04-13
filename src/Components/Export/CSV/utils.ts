import { IpdTractData } from '../../../types';

const variablesToExport: Array<keyof IpdTractData> = [
  'geoid',
  'namelsad',
  'co_name',
  'state',
  'year',
  'tot_pop',
  'd_class',
  'd_est',
  'd_pct',
  'em_est',
  'em_pct',
  'f_class',
  'f_est',
  'f_pct',
  'fb_class',
  'fb_est',
  'fb_pct',
  'le_class',
  'le_est',
  'le_pct',
  'li_class',
  'li_est',
  'li_pct',
  'oa_class',
  'oa_est',
  'oa_pct',
  'rm_class',
  'rm_est',
  'rm_pct',
  'y_class',
  'y_est',
  'y_pct',
  'comp_score',
];

function formatData(data: IpdTractData[]) {
  let str = '';

  function addLine(values: string[]) {
    let line = '';

    for (let i = 0; i < values.length; i++) {
      if (line !== '') line += ',';
      line += values[i];
    }

    str += line + '\r\n';
  }

  //headers
  addLine(variablesToExport);

  data.forEach((tract) => {
    const values: string[] = [];
    variablesToExport.forEach((variable) => values.push(tract[variable] + ''));
    addLine(values);
  });

  return str;
}

export const downloadCSV = (data: IpdTractData[], geoid: string) => {
  const csvData = new Blob([formatData(data)], { type: 'text/csv' });
  const csvURL = URL.createObjectURL(csvData);
  const link = document.createElement('a');
  link.href = csvURL;

  const date = new Date().toLocaleDateString('en-CA');
  link.download = `${geoid}_${date}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
