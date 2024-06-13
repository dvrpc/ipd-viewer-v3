const scaleEdgeLength = 7;
const strokeWidth = 1;
const buffer = 50;
const height = 75;

interface Props {
    width: number;
    value: number;
    regionalAverage: number;
    min: number;
    max: number;
}

function IndicatorScale(props: Props) {
    const { width, value, regionalAverage, min, max } = props;

    const centerY = height / 2;
    const scaleWidth = width - buffer * 2;
    const valueX = (value * scaleWidth) / 100 + buffer;
    const regionalAverageX = (regionalAverage * scaleWidth) / 100 + buffer;

    return (
        <svg width={width} height={height} style={{ transition: 'all 0.5s' }}>
            <line
                x1={buffer}
                y1={centerY - scaleEdgeLength}
                x2={buffer}
                y2={centerY + scaleEdgeLength}
                stroke="black"
                strokeWidth={strokeWidth}
            />
            <text textAnchor="end" x={buffer - 5} y={centerY}>{`${min}%`}</text>
            <text textAnchor="end" x={buffer - 5} y={centerY + 12}>
                Min
            </text>

            <line x1={buffer} y1={centerY} x2={width - buffer} y2={centerY} stroke="black" strokeWidth={strokeWidth} />
            <line
                x1={width - buffer}
                y1={centerY - scaleEdgeLength}
                x2={width - buffer}
                y2={centerY + scaleEdgeLength}
                stroke="black"
                strokeWidth={strokeWidth}
            />
            <text textAnchor="start" x={width - buffer + 5} y={centerY}>{`${max}%`}</text>
            <text textAnchor="start" x={width - buffer + 5} y={centerY + 12}>
                Max
            </text>

            <circle cx={valueX} cy={centerY} r={8} />
            <text textAnchor="middle" x={valueX} y={centerY - 12}>{`${value.toFixed(1)}%`}</text>
            <line
                x1={regionalAverageX}
                x2={regionalAverageX}
                y1={centerY - 5}
                y2={centerY + 5}
                stroke="gray"
                strokeWidth={strokeWidth}
            />
            <text textAnchor="middle" x={regionalAverageX} y={centerY + 20}>{`${regionalAverage}%`}</text>
        </svg>
    )
}

export default IndicatorScale