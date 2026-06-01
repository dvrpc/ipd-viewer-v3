import { forwardRef, Fragment } from 'react';
import { useAppSelector } from '../../../redux/hooks';
import { Box, Grid, Typography } from '@mui/material';
import TractSummary from '../../../Pages/IPD/DataContent/TractSummary';
import IndicatorChartGrid from '../../../Pages/IPD/DataContent/IndicatorChartGrid';
import '../../../index.css';
import TractIndicatorTable from '../../../Pages/IPD/DataContent/TractIndicatorTable';
import { indicatorAbbreviationsMap } from '../../../consts';
import { Entries } from '../../../types';
import printoutMapUrl from '../../../assets/images/printout_map.png';
import MunicipalitySummary from '../../../Pages/IPD/DataContent/MunicipalitySummary';
import CountySummary from '../../../Pages/IPD/DataContent/CountySummary';
import { useGetBoundaryTractDataQuery } from '../../../redux/services/ipd';

export const ComponentToPrint = forwardRef(function ComponentToPrint(_props, ref) {
  const tractData = useAppSelector((state) => state.data.selectedTractData);
  const selectedLayer = useAppSelector((state) => state.data.selectedLayer);
  const selectedId = useAppSelector((state) => state.data.selectedId);

  const { data } = useGetBoundaryTractDataQuery(selectedId);

  const summaryMap = {
    tract: <TractSummary tractData={tractData} print={true} />,
    municipality: <MunicipalitySummary print={true} />,
    county: <CountySummary print={true} />,
  };

  const isTract = selectedLayer === 'tract';
  const tableData = isTract ? [tractData] : data;

  if (selectedId === '' || !tableData) return <></>;

  return (
    <Box ref={ref} className="print-container" margin={0} padding={0}>
      <img src={printoutMapUrl} alt="title vi map" width="100%" height={450} />
      <Box textAlign="center" margin={2}>
        <Box textAlign="left" margin={2}>
          <Typography variant="body1">
            The Title VI Compliance analysis identifies populations of interest under Title VI using U.S. Census
            American Community Survey (ACS) 2020-2024 five-year estimates data and maps these populations in each of the
            census tracts in the region via GIS. Each population group is an “indicator” in the analysis and includes
            the following:{' '}
          </Typography>
        </Box>
        <Grid container spacing={2}>
          {(Object.entries(indicatorAbbreviationsMap) as Entries<typeof indicatorAbbreviationsMap>).map(
            ([id, label]) => (
              <Grid key={id} item xs={4}>
                <Typography fontSize={15} variant="body1">
                  &#x2023;{` ${label}`}
                </Typography>
              </Grid>
            ),
          )}
        </Grid>
      </Box>
      <br />
      {summaryMap[selectedLayer]}
      <div className="page-break" />
      {selectedLayer === 'tract' && (
        <>
          <IndicatorChartGrid tractData={tractData} expandable={false} />
          <div className="page-break" />
        </>
      )}
      {/* <TractTableGroup tractData={tractData} print={true} /> */}
      {tableData.map((tract, index) => (
        <Fragment key={index}>
          <Box key={index + '_' + tract.geoid} paddingBottom={1}>
            <Box paddingX={1} display="flex" justifyContent="space-between">
              <Box display="flex">
                <Typography variant="h3" fontWeight={700}>
                  {`${index + 1}/${tableData.length}`}&nbsp;
                </Typography>
                <Typography variant="h3">{`| Census Tract: ${tract.name}`}</Typography>
              </Box>

              <Typography variant="body1">{`Population: ${tract.tot_pop ? tract.tot_pop.toLocaleString() : 'N/A'}`}</Typography>
            </Box>
            <TractIndicatorTable tractData={tract} />
          </Box>
          <div className="page-break" />
        </Fragment>
      ))}
      <Typography paddingTop={1} paddingX={4} variant="body1" fontStyle="italic">
        Data Source: U.S. Census, ACS 2020-2024 5-Year Estimates. ACS data are derived from a survey and are subject to
        sampling variability.{' '}
      </Typography>
    </Box>
  );
});
