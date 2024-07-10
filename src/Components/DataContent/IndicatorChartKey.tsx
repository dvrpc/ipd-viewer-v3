import { Box, Typography, styled } from "@mui/material";

// const StyledBlogWrapper = styled(Box)(({ theme }) => ({
//     display: 'flex',
//     alignItems: 'center',
//     marginTop: theme.spacing(2),
//     flexDirection: 'column',
//     gap: theme.spacing(2),
//     paddingBottom: theme.spacing(4),
//     position: 'relative',
//     width: 'calc(100% - 400px)',
//     left: 400,
//     top: HEADER_HEIGHT,
//   }));

const IndicatorChartKeyWrapper = styled(Box)(({ theme }) => ({
    textAlign: 'center',
    paddingTop: theme.spacing(1),
    paddingBottom: theme.spacing(1),
    borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: theme.spacing(4)
}));

const KeyWrapper = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(1)
}));

const CIRCLE_RADIUS = 8

function IndicatorChartKey() {

    return (
        <IndicatorChartKeyWrapper>
            <KeyWrapper>
                <svg width={CIRCLE_RADIUS * 2} height={CIRCLE_RADIUS * 2}>
                    <circle r={CIRCLE_RADIUS} cx={CIRCLE_RADIUS} cy={CIRCLE_RADIUS} ></circle>
                </svg>
                <Typography variant="body1">This Community</Typography>
            </KeyWrapper>
            <KeyWrapper>
                <svg width={2} height={10}>
                    <line
                        x1={1}
                        x2={1}
                        y1={0}
                        y2={10}
                        stroke="gray"
                        strokeWidth={2}
                    />
                </svg>
                <Typography>Regional Average</Typography>
            </KeyWrapper>
        </IndicatorChartKeyWrapper>

    )
}

export default IndicatorChartKey;