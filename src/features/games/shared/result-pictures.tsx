import type { ReactNode } from "react";

import { type LayoutChangeEvent, Text, View } from "react-native";

import { AnswerBadge } from "@/shared/components";
import { useFontScale, useRememberedMeasure } from "@/shared/hooks";
import { getFittingFontSize } from "@/shared/utils";

export interface IResultPicture {
    id: string;
    name: string;
    isRight: boolean;
    picture: ReactNode;
}

interface IResultPicturesProps {
    pictures: readonly IResultPicture[];
    pictureSize: number;
}

const BADGE_SIZE_RATIO = 0.44;
const BADGE_OFFSET = -6;
const MAX_COLUMN_WIDTH = 96;
const NAME_FONT_SIZE = 16;
const NAME_SIDE_SPACE = 1;
const NAME_MAX_FONT_SCALE = 1.2;
const MOST_NAMED_PICTURES = 8;
const PICTURES_PER_ROW_WITHOUT_NAMES = 5;

/**
 * Keeps the rows even, so no picture is left alone on the last one.
 */
const getPicturesPerRow = (pictureCount: number): number => {
    if (pictureCount > MOST_NAMED_PICTURES) return PICTURES_PER_ROW_WITHOUT_NAMES;
    return pictureCount <= 4 ? pictureCount : Math.ceil(pictureCount / 2);
};

/**
 * Small pictures of what the round asked for, each with a mark that tells if it
 * was remembered. The names under them share one size, and stay away when there
 * are so many pictures that the letters would be too small to read.
 */
export const ResultPictures = ({ pictures, pictureSize }: IResultPicturesProps) => {
    const { measure: rowWidth, storeMeasure: setRowWidth } = useRememberedMeasure("result-pictures");
    const nameFontScale = useFontScale(NAME_MAX_FONT_SCALE);

    const columnWidth = Math.min((rowWidth ?? 0) / getPicturesPerRow(pictures.length), MAX_COLUMN_WIDTH);
    const hasNames = pictures.length <= MOST_NAMED_PICTURES;
    const nameFontSize = Math.min(
        ...pictures.map(({ name }) =>
            getFittingFontSize({
                text: name,
                font: "semibold",
                availableWidth: columnWidth - NAME_SIDE_SPACE * 2,
                largestFontSize: NAME_FONT_SIZE,
                fontScale: nameFontScale,
            }),
        ),
    );

    const storeRowWidth = (event: LayoutChangeEvent) => setRowWidth(event.nativeEvent.layout.width);

    return (
        <View className="w-full flex-row flex-wrap justify-center gap-y-2.5" onLayout={storeRowWidth}>
            {rowWidth === null
                ? null
                : pictures.map(({ id, name, isRight, picture }) => (
                      <View
                          key={id}
                          className="items-center gap-0.5"
                          style={{ width: Math.floor(columnWidth) }}
                          accessible
                          accessibilityLabel={`${name}: ${isRight ? "lembrou" : "não lembrou"}`}
                      >
                          <View style={{ width: pictureSize, height: pictureSize }}>
                              {picture}
                              <View className="absolute" style={{ top: BADGE_OFFSET, right: BADGE_OFFSET }}>
                                  <AnswerBadge isCorrect={isRight} size={Math.round(pictureSize * BADGE_SIZE_RATIO)} />
                              </View>
                          </View>
                          {hasNames ? (
                              <Text
                                  className="text-center font-semibold text-outline"
                                  style={{ fontSize: nameFontSize }}
                                  numberOfLines={1}
                                  maxFontSizeMultiplier={NAME_MAX_FONT_SCALE}
                              >
                                  {name}
                              </Text>
                          ) : null}
                      </View>
                  ))}
        </View>
    );
};
