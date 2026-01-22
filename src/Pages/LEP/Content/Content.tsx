import { Box, useMediaQuery, ToggleButton, ToggleButtonGroup, styled } from '@mui/material';
import theme from '../../../theme';
import { ScrollableDataContent } from '../../consts';
import TractPropertiesTable from './TractPropertiesTable';
import { filterOptions } from '../consts';
import { LepLayerId, LepProperties } from '../types';

interface Props {
  selectedProperties?: LepProperties;
  selectedLayer: string;
  onLayerChange: (layer: LepLayerId) => void;
}

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
  padding: theme.spacing(2),
  borderBottom: `1px solid ${theme.palette.divider}`,
  backgroundColor: theme.palette.background.paper,
}));

const StyledToggleButton = styled(ToggleButton)(({ theme }) => ({
  flex: '1 1 calc(50% - 4px)',
  minWidth: 120,
  fontSize: '0.75rem',
  padding: theme.spacing(1),
  textTransform: 'none',
  [theme.breakpoints.up('sm')]: {
    flex: '1 1 auto',
    minWidth: 'auto',
    fontSize: '0.875rem',
  },
}));

function Content(props: Props) {
  const { selectedProperties, selectedLayer, onLayerChange } = props;
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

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
          {selectedProperties && <TractPropertiesTable properties={selectedProperties} />}
        </ScrollableDataContent>
      </Box>
    </Box>
  );
}

export default Content;
