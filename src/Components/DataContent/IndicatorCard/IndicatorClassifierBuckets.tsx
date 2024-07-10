import { Fragment } from "react/jsx-runtime";
import { Classifier } from "../../../types";

interface Props {
    width: number;
    classifier: Classifier;
}

const classiferColors = ['#FFFFCC', '#A1DAB4', '#41B6C4', '#2C7FB8', '#253494'];

const classiferIndexMap = {
    'Well Below Average': 0,
    'Below Average': 1,
    Average: 2,
    'Above Average': 3,
    'Well Above Average': 4,
};


const rectHeight = 20;

function IndicatorClassifierBuckets(props: Props) {
    const { width, classifier } = props

    const classiferIndex = classiferIndexMap[classifier];
    const rectWidth = (width - 10) / 5;

    return (
        <svg width={width} height={50}>
            {[...Array(5).keys()].map((i) => {
                return (
                    <Fragment key={i}>
                        <rect
                            width={(width - 10) / 5}
                            height={rectHeight}
                            x={rectWidth * i + 5}
                            y={5}
                            fill={i === classiferIndex ? classiferColors[i] : 'white'}
                            stroke="black"
                            strokeWidth={1}
                        />
                        {i === classiferIndex && (
                            <text textAnchor="middle" x={width / 2} y={rectHeight + 20}>
                                {classifier}
                            </text>
                        )}
                    </Fragment>
                );
            })}
        </svg>
    )
}

export default IndicatorClassifierBuckets