import { Text, View } from "react-native";

import Svg, { Circle, Line, Polyline, Text as SvgText } from "react-native-svg";

import { colors, formatShortDate, fromDateKey } from "@/shared/utils";

import type { IDailyValue } from "./progress-metrics";

interface ILineChartProps {
    points: IDailyValue[];
    width: number;
}

const CHART_HEIGHT = 160;
const LEFT_AXIS_WIDTH = 32;
const BOTTOM_AXIS_HEIGHT = 26;
const TOP_PADDING = 12;
const RIGHT_PADDING = 10;
const AXIS_FONT_FAMILY = "PlusJakartaSans_500Medium";
const AXIS_FONT_SIZE = 13;
const MAX_POINTS_WITH_DOTS = 10;

export const LineChart = ({ points, width: chartWidth }: ILineChartProps) => {
    const values = points.map(({ value }) => value).filter((value): value is number => value !== null);

    if (values.length === 0) {
        return (
            <View className="h-[110px] items-center justify-center rounded-xl bg-background">
                <Text className="font-medium text-[15px] text-ink-muted">Ainda sem treino neste período.</Text>
            </View>
        );
    }

    const topValue = Math.max(...values, 1);
    const plotWidth = Math.max(chartWidth - LEFT_AXIS_WIDTH - RIGHT_PADDING, 1);
    const plotHeight = CHART_HEIGHT - TOP_PADDING - BOTTOM_AXIS_HEIGHT;
    const stepX = points.length > 1 ? plotWidth / (points.length - 1) : 0;

    const getX = (index: number) => LEFT_AXIS_WIDTH + index * stepX;
    const getY = (value: number) => TOP_PADDING + plotHeight - (value / topValue) * plotHeight;

    const plottedPoints = points
        .map((point, index) => (point.value === null ? null : { x: getX(index), y: getY(point.value) }))
        .filter((point): point is { x: number; y: number } => point !== null);

    const visibleDots = points.length <= MAX_POINTS_WITH_DOTS ? plottedPoints : plottedPoints.slice(-1);
    const ticks = [...new Set([0, Math.round(topValue / 2), topValue])];
    const labelIndexes = [...new Set([0, Math.floor((points.length - 1) / 2), points.length - 1])];

    return (
        <Svg width={chartWidth} height={CHART_HEIGHT}>
            {ticks.map((tick) => (
                <Line
                    key={`grid-${tick}`}
                    x1={LEFT_AXIS_WIDTH}
                    x2={chartWidth - RIGHT_PADDING}
                    y1={getY(tick)}
                    y2={getY(tick)}
                    stroke={colors.line}
                    strokeWidth={1}
                    strokeDasharray={tick === 0 ? undefined : "4 4"}
                />
            ))}

            {ticks.map((tick) => (
                <SvgText
                    key={`tick-${tick}`}
                    x={LEFT_AXIS_WIDTH - 8}
                    y={getY(tick) + 4}
                    fontSize={AXIS_FONT_SIZE}
                    fontFamily={AXIS_FONT_FAMILY}
                    fill={colors.ink.muted}
                    textAnchor="end"
                >
                    {String(tick)}
                </SvgText>
            ))}

            {labelIndexes.map((pointIndex) => (
                <SvgText
                    key={`label-${pointIndex}`}
                    x={getX(pointIndex)}
                    y={CHART_HEIGHT - 6}
                    fontSize={AXIS_FONT_SIZE}
                    fontFamily={AXIS_FONT_FAMILY}
                    fill={colors.ink.muted}
                    textAnchor={pointIndex === 0 ? "start" : pointIndex === points.length - 1 ? "end" : "middle"}
                >
                    {formatShortDate(fromDateKey(points[pointIndex].dateKey))}
                </SvgText>
            ))}

            {plottedPoints.length > 1 ? (
                <Polyline
                    points={plottedPoints.map(({ x, y }) => `${x},${y}`).join(" ")}
                    fill="none"
                    stroke={colors.primary[500]}
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                />
            ) : null}

            {visibleDots.map(({ x, y }) => (
                <Circle
                    key={`point-${x}`}
                    cx={x}
                    cy={y}
                    r={4.5}
                    fill={colors.surface}
                    stroke={colors.primary[500]}
                    strokeWidth={2.5}
                />
            ))}
        </Svg>
    );
};
