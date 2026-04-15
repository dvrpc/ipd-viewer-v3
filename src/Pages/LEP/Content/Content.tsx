import { Box, useMediaQuery, ToggleButton, ToggleButtonGroup, styled, Typography } from '@mui/material';
import theme from '../../../theme';
import { ScrollableDataContent, StyledParagraphWrapper } from '../../consts';
import TractPropertiesTable from './TractPropertiesTable';
import { filterOptions, layerDescriptions } from '../consts';
import { LepLayerId, LepProperties } from '../types';

interface Props {
  selectedProperties?: LepProperties;
  selectedLayer: LepLayerId;
  onLayerChange: (layer: LepLayerId) => void;
}

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
  borderRadius: 0,
}));

// const StyledToggleButton = styled(ToggleButton)(({ theme }) => ({
//   backgroundColor: theme.palette.secondary.light,
//   color: 'white',
//   fontWeight: 700,
//   '&:hover': {
//     background: theme.palette.primary.light,
//     color: 'black',
//   },
//   width: '100%',
//   height: '40px',
// }));

const StyledToggleButton = styled(ToggleButton)(({ theme }) => ({
  flex: '1 1 calc(50% - 4px)',
  minWidth: 120,
  fontSize: '0.75rem',
  padding: theme.spacing(1),
  textTransform: 'none',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.primary.light,
  color: 'black',
  border: `1px solid ${theme.palette.divider}`,
  '&.Mui-selected': {
    backgroundColor: theme.palette.secondary.light,
    color: 'white',
    borderColor: theme.palette.secondary.light,
  },
  '&:hover:not(.Mui-selected)': {
    backgroundColor: theme.palette.primary.main,
    color: 'black',
  },
  '&:hover.Mui-selected': {
    backgroundColor: theme.palette.primary.main,
    color: 'black',
    border: `1px solid ${theme.palette.primary.main}`,
  },
  '&.MuiToggleButtonGroup-groupedHorizontal': {
    borderRadius: theme.shape.borderRadius,
    borderLeft: `1px solid ${theme.palette.divider}`,
  },
  [theme.breakpoints.up('sm')]: {
    flex: '1 1 auto',
    minWidth: 'auto',
    fontSize: '0.875rem',
  },
}));

function Content(props: Props) {
  const { selectedProperties, selectedLayer, onLayerChange } = props;
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTract = selectedLayer === 'lep-population' || selectedLayer === 'most-common-language';
  return (
    <Box width="100%" height="100%" display="flex" flexDirection="column">
      <StyledToggleButtonGroup
        value={selectedLayer}
        exclusive
        onChange={(_, newFilter) => {
          if (newFilter !== null) {
            onLayerChange(newFilter);
          }
        }}
      >
        {filterOptions.map((option) => (
          <StyledToggleButton key={option.id} value={option.id}>
            {option.label}
          </StyledToggleButton>
        ))}
      </StyledToggleButtonGroup>

      <Box flex={1} overflow={!isMobile ? 'auto' : 'none'}>
        <ScrollableDataContent>
          <Typography textAlign="center" fontStyle="italic" variant="h3" mb={2}>
            {`Select a ${isTract ? 'tract' : 'PUMA (Public Use Microdata Area)'} to view its properties.`}
          </Typography>
          <Typography variant="body1" mb={2} px={3}>
            {layerDescriptions[selectedLayer]}
          </Typography>

          {selectedProperties && <TractPropertiesTable properties={selectedProperties} />}

          <StyledParagraphWrapper>
            <Typography variant="h2">About this Map</Typography>
            <br />
            <Typography variant="body1">
              Language barriers may prohibit people who are Limited in English Proficiency (also known as LEP persons)
              from obtaining services, information or participating in public planning processes.
            </Typography>
            <br />
            <Typography variant="body1">
              In December 2005, USDOT issued a notice of guidance to recipients of federal financial assistance,
              including Metropolitan Planning Organizations (MPOs), detailing how to create a language access plan by
              undertaking a four-factor analysis and creating a five-step implementation plan. As part of this guidance,
              the U.S. DOT guidance established a clear, universal threshold of 1,000 LEP speakers or 5% of the
              population.
            </Typography>
            <br />
            <Typography variant="body1">
              To better identify LEP populations and evaluate the DVRPC’s effort to provide meaningful access to
              publications, products, communications, public input, and decision-making processes, the{' '}
              <a href="https://www.dvrpc.org/reports/tr19014.pdf" target="blank">
                Limited English Proficiency Plan
              </a>{' '}
              was created.
            </Typography>
            <br />
            <Typography variant="body1">
              Click through the different layers above to see where the different language thresholds are met in the
              region.
            </Typography>
          </StyledParagraphWrapper>
        </ScrollableDataContent>
      </Box>
    </Box>
  );
}

export default Content;
