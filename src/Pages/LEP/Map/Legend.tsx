import { Box, styled, Typography } from '@mui/material';
import { LepLayerId } from '../types';
import { ReactNode } from 'react';

const StyledLegendWrapper = styled(Box)({
  zIndex: 1,
  backgroundColor: 'white',
  position: 'relative',
  marginLeft: 'auto',
  marginRight: 12,
  width: '250px',
  boxShadow: '0 0 10px 2px rgba(0, 0, 0, 0.1)',
  borderRadius: '4px',
  display: 'flex',
  bacground: 'white',
  flexDirection: 'column',
});

interface Props {
  selectedLayer: LepLayerId;
}

const layerIdLegendMap: Record<LepLayerId, ReactNode> = {
  'lep-population': (
    <Box marginTop={1} display="flex" flexDirection="column" gap={1} paddingLeft={2} paddingBottom={2}>
      <Box display="flex" alignItems="center">
        <svg width={24} height={24}>
          <circle r={12} cx={12} cy={12} fill="#4B7E98"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          {'> 299'}
        </Typography>
      </Box>
      <Box display="flex" alignItems="center">
        <svg width={24} height={24}>
          <circle r={12} cx={12} cy={12} fill="#82B6BC"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          {'100 - 299'}
        </Typography>
      </Box>
      <Box display="flex" alignItems="center">
        <svg width={24} height={24}>
          <circle r={12} cx={12} cy={12} fill="#CDE0CA"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          {'< 100'}
        </Typography>
      </Box>
    </Box>
  ),
  'spanish-threshold': (
    <Box>
      <Box display="flex" alignItems="center" py={2} px={1}>
        <svg width={24} height={24}>
          <circle r={12} cx={12} cy={12} fill="#4F58E3"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          {'> 1,000 or > 5% of population'}
        </Typography>
      </Box>
    </Box>
  ),
  'chinese-threshold': (
    <Box>
      <Box display="flex" alignItems="center" py={2} px={1}>
        <svg width={24} height={24}>
          <circle r={12} cx={12} cy={12} fill="#8400A8"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          {'> 1,000 or > 5% of population'}
        </Typography>
      </Box>
    </Box>
  ),
  'vietnamese-threshold': (
    <Box>
      <Box display="flex" alignItems="center" py={2} px={1}>
        <svg width={24} height={24}>
          <circle r={12} cx={12} cy={12} fill="#38A800"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          {'> 1,000 or > 5% of population'}
        </Typography>
      </Box>
    </Box>
  ),
  'russian-threshold': (
    <Box>
      <Box display="flex" alignItems="center" py={2} px={1}>
        <svg width={24} height={24}>
          <circle r={12} cx={12} cy={12} fill="#E60000"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          {'> 1,000 or > 5% of population'}
        </Typography>
      </Box>
    </Box>
  ),
  'korean-threshold': (
    <Box>
      <Box display="flex" alignItems="center" py={2} px={1}>
        <svg width={24} height={24}>
          <circle r={12} cx={12} cy={12} fill="#FFAA00"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          {'> 1,000 or > 5% of population'}
        </Typography>
      </Box>
    </Box>
  ),
  'most-common-language': (
    <Box marginTop={1} display="grid" gridTemplateColumns="1fr 1fr" paddingLeft={2} paddingBottom={2}>
      <Box display="flex" alignItems="center">
        <svg width={16} height={16}>
          <circle r={8} cx={8} cy={8} fill="#4F58E3"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          Spanish
        </Typography>
      </Box>
      <Box display="flex" alignItems="center">
        <svg width={16} height={16}>
          <circle r={8} cx={8} cy={8} fill="#8400A8"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          Chinese
        </Typography>
      </Box>
      <Box display="flex" alignItems="center">
        <svg width={16} height={16}>
          <circle r={8} cx={8} cy={8} fill="#38A800"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          Vietnamese
        </Typography>
      </Box>
      <Box display="flex" alignItems="center">
        <svg width={16} height={16}>
          <circle r={8} cx={8} cy={8} fill="#E60000"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          Russian
        </Typography>
      </Box>
      <Box display="flex" alignItems="center">
        <svg width={16} height={16}>
          <circle r={8} cx={8} cy={8} fill="#FFAA00"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          Korean
        </Typography>
      </Box>
      <Box display="flex" alignItems="center">
        <svg width={16} height={16}>
          <circle r={8} cx={8} cy={8} fill="#CCCCCC"></circle>
        </svg>
        <Typography paddingLeft={1} variant="body1">
          Other
        </Typography>
      </Box>
    </Box>
  ),
};

const legendTitleMap: Record<LepLayerId, string> = {
  'lep-population': 'LEP Population',
  'spanish-threshold': 'Spanish LEP Threshold',
  'chinese-threshold': 'Chinese LEP Threshold',
  'vietnamese-threshold': 'Vietnamese LEP Threshold',
  'russian-threshold': 'Russian LEP Threshold',
  'korean-threshold': 'Korean LEP Threshold',
  'most-common-language': 'Most Common Language',
};

function Legend(props: Props) {
  const { selectedLayer } = props;
  return (
    <Box position="absolute" left={`calc(60% - 262px)`} bottom={24} zIndex={1}>
      <StyledLegendWrapper>
        <Box
          borderBottom="1px solid rgba(0, 0, 0, 0.12)"
          width="100%"
          textAlign="center"
          marginTop={1}
          paddingBottom={1}
        >
          <Typography variant="h3">{legendTitleMap[selectedLayer]}</Typography>
        </Box>
        {layerIdLegendMap[selectedLayer]}
      </StyledLegendWrapper>
    </Box>
  );
}

export default Legend;
