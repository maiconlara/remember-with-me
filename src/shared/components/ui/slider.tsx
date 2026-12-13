import { useRef, useState } from "react";

import { type AccessibilityActionEvent, type GestureResponderEvent, type LayoutChangeEvent, View } from "react-native";

interface ISliderProps {
    value: number;
    onChange: (value: number) => void;
    onChangeEnd: (value: number) => void;
    accessibilityLabel: string;
    accessibilityValueText: string;
    step?: number;
    testID?: string;
}

const THUMB_SIZE = 48;
const TOUCH_AREA_HEIGHT = 64;
const TRACK_HEIGHT = 20;
const TRACK_BORDER_WIDTH = 3;
const ACCESSIBILITY_STEP = 0.1;
const SLIDER_ACCESSIBILITY_ACTIONS = [{ name: "increment" }, { name: "decrement" }];

const clampToSliderRange = (value: number) => Math.min(1, Math.max(0, value));

const roundToStep = (value: number, step: number) =>
    Math.round(Math.round(clampToSliderRange(value) / step) * step * 100) / 100;

const isTouchHandler = () => true;
const keepDragging = () => false;

/**
 * Cartoon slider for a value from 0 to 1. Touching anywhere on the track jumps
 * the thumb there, and dragging moves it along with the finger.
 *
 * @param value - Current value, from 0 to 1.
 * @param onChange - Called with each new value while the thumb moves.
 * @param onChangeEnd - Called with the final value when the finger lifts.
 * @param step - Values snap to multiples of it.
 */
export const Slider = ({
    value,
    onChange,
    onChangeEnd,
    accessibilityLabel,
    accessibilityValueText,
    step = 0.05,
    testID,
}: ISliderProps) => {
    const [trackWidth, setTrackWidth] = useState(0);
    const [draggedValue, setDraggedValue] = useState<number | null>(null);
    const dragRef = useRef({ startPageX: 0, startValue: 0, lastValue: 0, isDragging: false });

    const shownValue = draggedValue ?? value;
    const thumbTravel = Math.max(0, trackWidth - THUMB_SIZE);
    const thumbLeft = shownValue * thumbTravel;

    const storeTrackWidth = (event: LayoutChangeEvent) => setTrackWidth(event.nativeEvent.layout.width);

    const moveThumbTo = (nextValue: number) => {
        const snappedValue = roundToStep(nextValue, step);
        if (snappedValue === dragRef.current.lastValue) return;

        dragRef.current.lastValue = snappedValue;
        setDraggedValue(snappedValue);
        onChange(snappedValue);
    };

    const startDrag = (event: GestureResponderEvent) => {
        if (thumbTravel === 0) return;

        const touchedValue = clampToSliderRange((event.nativeEvent.locationX - THUMB_SIZE / 2) / thumbTravel);
        dragRef.current = {
            startPageX: event.nativeEvent.pageX,
            startValue: touchedValue,
            lastValue: shownValue,
            isDragging: true,
        };
        moveThumbTo(touchedValue);
    };

    const followDrag = (event: GestureResponderEvent) => {
        if (!dragRef.current.isDragging) return;

        const { startPageX, startValue } = dragRef.current;
        moveThumbTo(startValue + (event.nativeEvent.pageX - startPageX) / thumbTravel);
    };

    const endDrag = () => {
        if (!dragRef.current.isDragging) return;

        dragRef.current.isDragging = false;
        setDraggedValue(null);
        onChangeEnd(dragRef.current.lastValue);
    };

    const changeByAccessibilityAction = (event: AccessibilityActionEvent) => {
        const { actionName } = event.nativeEvent;
        if (actionName !== "increment" && actionName !== "decrement") return;

        const direction = actionName === "increment" ? 1 : -1;
        const nextValue = roundToStep(value + direction * ACCESSIBILITY_STEP, step);
        onChange(nextValue);
        onChangeEnd(nextValue);
    };

    return (
        <View
            onLayout={storeTrackWidth}
            onStartShouldSetResponder={isTouchHandler}
            onMoveShouldSetResponder={isTouchHandler}
            onResponderTerminationRequest={keepDragging}
            onResponderGrant={startDrag}
            onResponderMove={followDrag}
            onResponderRelease={endDrag}
            onResponderTerminate={endDrag}
            accessible
            accessibilityRole="adjustable"
            accessibilityLabel={accessibilityLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(value * 100)}
            aria-valuetext={accessibilityValueText}
            accessibilityActions={SLIDER_ACCESSIBILITY_ACTIONS}
            onAccessibilityAction={changeByAccessibilityAction}
            className="justify-center"
            style={{ height: TOUCH_AREA_HEIGHT, pointerEvents: "box-only" }}
            testID={testID}
        >
            <View
                className="overflow-hidden rounded-full border-outline bg-[#F3E6CF]"
                style={{ height: TRACK_HEIGHT, borderWidth: TRACK_BORDER_WIDTH }}
            >
                <View
                    className="h-full rounded-full bg-jade"
                    style={{ width: thumbLeft + THUMB_SIZE / 2 - TRACK_BORDER_WIDTH }}
                />
            </View>

            <View
                className="absolute items-center justify-center rounded-full border-[3px] border-outline bg-[#FFF8EC]"
                style={{
                    left: thumbLeft,
                    top: (TOUCH_AREA_HEIGHT - THUMB_SIZE) / 2,
                    width: THUMB_SIZE,
                    height: THUMB_SIZE,
                }}
            >
                <View className="h-4 w-4 rounded-full bg-jade" />
            </View>
        </View>
    );
};
