import { ReactNode, useRef, useState } from "react";

import { Animated, Easing, Text, View } from "react-native";

import { playSuccessHaptic } from "@/lib";

import { SectionLabel } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useScheduledTimeouts } from "@/shared/hooks";
import { colors, shadows } from "@/shared/utils";

import { useRecordRound } from "@/services";

import {
    FreePlayResultActions,
    GameLayout,
    LevelPicker,
    RoundResult,
    StartPanel,
    getAlmostTitle,
    getSuccessTitle,
    useGameLevel,
    useGameSession,
} from "../shared";
import { PhoneDigits } from "./phone-digits";
import { PhoneKeypad } from "./phone-keypad";
import { PHONE_LEVELS } from "./phone-levels";
import { type IPhoneRound, buildPhoneRound } from "./phone-number";
import { getPhoneRoundStars } from "./phone-stars";

type TPhonePhase = "start" | "study" | "recall" | "result";

interface IPhoneGameProps {
    savedLevelState: TGameLevelState;
}

const CHECK_DELAY_MS = 400;

const countDigitsInPlace = (typedDigits: number[], digits: number[]) =>
    digits.filter((digit, index) => typedDigits[index] === digit).length;

export const PhoneGame = ({ savedLevelState }: IPhoneGameProps) => {
    const session = useGameSession("phone");
    const isFreePlay = !session.isSessionMode;
    const recordRound = useRecordRound();
    const { level, levelState, chooseLevel, registerRoundResult } = useGameLevel({
        gameId: "phone",
        savedLevelState,
        maxLevel: PHONE_LEVELS.length,
        canChooseLevel: isFreePlay,
    });
    const { scheduleTimeout, clearScheduledTimeouts } = useScheduledTimeouts();

    const [phase, setPhase] = useState<TPhonePhase>("start");
    const [round, setRound] = useState<IPhoneRound | null>(null);
    const [typedDigits, setTypedDigits] = useState<number[]>([]);
    const [finishedRounds, setFinishedRounds] = useState(0);
    const [resultTitle, setResultTitle] = useState("");
    const [remainingView] = useState(() => new Animated.Value(1));
    const roundStartedAtRef = useRef(0);
    const recallStartedAtRef = useRef(0);

    const digitCount = round?.digits.length ?? 0;
    const digitsInPlace = round ? countDigitsInPlace(typedDigits, round.digits) : 0;
    const isRoundCorrect = round !== null && digitsInPlace === digitCount;
    const roundStars = getPhoneRoundStars(digitCount, digitsInPlace);

    const showLevelPicker = () => setPhase("start");

    const finishStudy = () => {
        clearScheduledTimeouts();
        remainingView.stopAnimation();
        setPhase("recall");
        recallStartedAtRef.current = Date.now();
    };

    const startRound = () => {
        const nextRound = buildPhoneRound(level);

        setRound(nextRound);
        setTypedDigits([]);
        setPhase("study");
        roundStartedAtRef.current = Date.now();

        remainingView.setValue(1);
        Animated.timing(remainingView, {
            toValue: 0,
            duration: nextRound.viewMs,
            easing: Easing.linear,
            useNativeDriver: false,
        }).start();
        scheduleTimeout(finishStudy, nextRound.viewMs);
    };

    const finishRound = (finalTypedDigits: number[]) => {
        if (!round) return;

        const finalDigitsInPlace = countDigitsInPlace(finalTypedDigits, round.digits);
        const isCorrect = finalDigitsInPlace === round.digits.length;
        const now = Date.now();

        recordRound.mutate({
            gameId: "phone",
            level: round.level,
            measure: round.digits.length,
            isCorrect,
            responseMs: now - recallStartedAtRef.current,
            durationMs: now - roundStartedAtRef.current,
        });
        registerRoundResult(getPhoneRoundStars(round.digits.length, finalDigitsInPlace));
        setFinishedRounds((count) => count + 1);
        setResultTitle(isCorrect ? getSuccessTitle() : getAlmostTitle());
        setPhase("result");

        if (isCorrect) playSuccessHaptic();
    };

    const handleDigitPress = (digit: number) => {
        if (phase !== "recall" || typedDigits.length >= digitCount) return;

        const nextTypedDigits = [...typedDigits, digit];
        setTypedDigits(nextTypedDigits);

        if (nextTypedDigits.length === digitCount) {
            scheduleTimeout(() => finishRound(nextTypedDigits), CHECK_DELAY_MS);
        }
    };

    const footerByPhase: Record<TPhonePhase, ReactNode> = {
        start: (
            <Button onPress={startRound} testID="phone-start">
                {isFreePlay ? `Jogar nível ${level}` : "Começar"}
            </Button>
        ),
        study: (
            <Button onPress={finishStudy} testID="phone-finish-study">
                Já decorei
            </Button>
        ),
        recall: null,
        result: isFreePlay ? (
            <FreePlayResultActions
                gameId="phone"
                playedLevel={round?.level ?? level}
                nextLevel={level}
                wasRoundCorrect={isRoundCorrect}
                onPlayNextLevel={startRound}
                onShowLevelPicker={showLevelPicker}
            />
        ) : (
            <Button onPress={() => session.continueAfterRound(finishedRounds, startRound)} testID="phone-continue">
                {session.getContinueLabel(finishedRounds)}
            </Button>
        ),
    };

    return (
        <GameLayout
            gameId="phone"
            roundLabel={
                isFreePlay && phase === "start" ? undefined : session.getRoundLabel(finishedRounds, phase === "result")
            }
            level={phase === "start" ? level : (round?.level ?? level)}
            onExit={session.exitGame}
            footer={footerByPhase[phase]}
            dock={
                phase === "recall" ? (
                    <PhoneKeypad
                        isDisabled={typedDigits.length >= digitCount}
                        onDigitPress={handleDigitPress}
                        onDeletePress={() => setTypedDigits(typedDigits.slice(0, -1))}
                        onClearPress={() => setTypedDigits([])}
                    />
                ) : null
            }
        >
            {phase === "start" ? (
                <StartPanel
                    gameId="phone"
                    levelPicker={
                        isFreePlay ? (
                            <LevelPicker
                                gameId="phone"
                                levelState={levelState}
                                selectedLevel={level}
                                onSelectLevel={chooseLevel}
                            />
                        ) : undefined
                    }
                />
            ) : null}

            {phase === "study" && round ? (
                <View className="gap-4">
                    <View className="gap-1">
                        <SectionLabel>Guarde este número</SectionLabel>
                        <Text className="font-sans text-[17px] leading-6 text-ink-soft">
                            Ele some em alguns segundos. Se já tiver guardado, toque em Já decorei.
                        </Text>
                    </View>

                    <View
                        className="items-center gap-6 rounded-[28px] border-[3px] border-outline bg-[#FFF8EC] px-4 py-8"
                        style={shadows.card}
                    >
                        <PhoneDigits
                            digitCount={digitCount}
                            getDigitText={(digitIndex) => String(round.digits[digitIndex])}
                        />

                        <View className="h-3 w-full overflow-hidden rounded-full bg-cream">
                            <Animated.View
                                style={{
                                    height: "100%",
                                    borderRadius: 999,
                                    backgroundColor: colors.brick,
                                    width: remainingView.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: ["0%", "100%"],
                                    }),
                                }}
                            />
                        </View>
                    </View>
                </View>
            ) : null}

            {phase === "recall" && round ? (
                <View className="flex-1 items-center justify-center gap-4 py-6">
                    <SectionLabel>Digite o número</SectionLabel>
                    <PhoneDigits
                        isLarge
                        hasPlaceholderDigits
                        digitCount={digitCount}
                        getDigitText={(digitIndex) =>
                            typedDigits[digitIndex] === undefined ? "_" : String(typedDigits[digitIndex])
                        }
                        getDigitClassName={(digitIndex) =>
                            typedDigits[digitIndex] === undefined ? "text-ink-muted" : "text-ink"
                        }
                    />
                    <Text className="font-medium text-[15px] text-ink-soft">
                        {typedDigits.length} de {digitCount} dígitos
                    </Text>
                </View>
            ) : null}

            {phase === "result" && round ? (
                <RoundResult
                    isCorrect={isRoundCorrect}
                    title={resultTitle}
                    level={round.level}
                    stars={roundStars}
                    detail={
                        isRoundCorrect
                            ? `Você lembrou os ${digitCount} dígitos.`
                            : `Você acertou ${digitsInPlace} de ${digitCount} dígitos no lugar certo.`
                    }
                >
                    <View className="gap-4 rounded-2xl bg-surface p-5" style={shadows.card}>
                        <View className="items-center gap-1">
                            <SectionLabel>O número era</SectionLabel>
                            <PhoneDigits
                                digitCount={digitCount}
                                getDigitText={(digitIndex) => String(round.digits[digitIndex])}
                            />
                        </View>

                        {isRoundCorrect ? null : (
                            <>
                                <View className="h-px bg-line" />
                                <View className="items-center gap-1">
                                    <SectionLabel>Você digitou</SectionLabel>
                                    <PhoneDigits
                                        digitCount={digitCount}
                                        getDigitText={(digitIndex) => String(typedDigits[digitIndex] ?? "_")}
                                        getDigitClassName={(digitIndex) =>
                                            typedDigits[digitIndex] === round.digits[digitIndex]
                                                ? "text-green-400"
                                                : "text-red-400 bg-red-200"
                                        }
                                    />
                                </View>
                            </>
                        )}
                    </View>
                </RoundResult>
            ) : null}
        </GameLayout>
    );
};
