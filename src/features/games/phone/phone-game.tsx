import { ReactNode, useRef, useState } from "react";

import { Animated, Easing, Text, View } from "react-native";

import { ArrowRight, Check, Phone, Play } from "lucide-react-native";

import { playSuccessHaptic } from "@/lib";

import { SectionLabel } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useContentWidth, useScheduledTimeouts } from "@/shared/hooks";
import { colors, shadows } from "@/shared/utils";

import { useRecordRound } from "@/services";

import {
    GameLayout,
    RoundResult,
    StartPanel,
    getAlmostTitle,
    getSuccessTitle,
    useAdaptiveLevel,
    useGameSession,
} from "../shared";
import { PhoneDigits } from "./phone-digits";
import { PhoneKeypad } from "./phone-keypad";
import { PHONE_LEVELS } from "./phone-levels";
import { type IPhoneRound, buildPhoneRound } from "./phone-number";

type TPhonePhase = "start" | "study" | "recall" | "result";

interface IPhoneGameProps {
    savedLevelState: TGameLevelState;
}

const CHECK_DELAY_MS = 400;
const MAX_KEYPAD_WIDTH = 420;

const countDigitsInPlace = (typedDigits: number[], digits: number[]) =>
    digits.filter((digit, index) => typedDigits[index] === digit).length;

export const PhoneGame = ({ savedLevelState }: IPhoneGameProps) => {
    const session = useGameSession("phone");
    const recordRound = useRecordRound();
    const { level, registerRoundResult } = useAdaptiveLevel({
        gameId: "phone",
        savedLevelState,
        maxLevel: PHONE_LEVELS.length,
    });
    const { scheduleTimeout, clearScheduledTimeouts } = useScheduledTimeouts();
    const contentWidth = useContentWidth();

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

        const isCorrect = countDigitsInPlace(finalTypedDigits, round.digits) === round.digits.length;
        const now = Date.now();

        recordRound.mutate({
            gameId: "phone",
            level: round.level,
            measure: round.digits.length,
            isCorrect,
            responseMs: now - recallStartedAtRef.current,
            durationMs: now - roundStartedAtRef.current,
        });
        registerRoundResult(isCorrect);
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
            <Button iconRight={{ icon: Play }} onPress={startRound} testID="phone-start">
                Começar
            </Button>
        ),
        study: (
            <Button iconRight={{ icon: Check }} onPress={finishStudy} testID="phone-finish-study">
                Já decorei
            </Button>
        ),
        recall: null,
        result: (
            <Button
                iconRight={{ icon: ArrowRight }}
                onPress={() => session.continueAfterRound(finishedRounds, startRound)}
                testID="phone-continue"
            >
                {session.getContinueLabel(finishedRounds)}
            </Button>
        ),
    };

    return (
        <GameLayout
            gameId="phone"
            roundLabel={session.getRoundLabel(finishedRounds, phase === "result")}
            level={round?.level ?? level}
            onExit={session.exitGame}
            footer={footerByPhase[phase]}
        >
            {phase === "start" ? <StartPanel gameId="phone" /> : null}

            {phase === "study" && round ? (
                <View className="gap-4">
                    <View className="gap-1">
                        <SectionLabel>Guarde este número</SectionLabel>
                        <Text className="font-sans text-[17px] leading-6 text-ink-soft">
                            Ele some em alguns segundos. Se já tiver guardado, toque em Já decorei.
                        </Text>
                    </View>

                    <View className="items-center gap-6 rounded-2xl bg-surface px-4 py-8" style={shadows.card}>
                        <View className="h-16 w-16 items-center justify-center rounded-2xl bg-primary-500">
                            <Phone size={28} color="#FFFFFF" strokeWidth={1.8} />
                        </View>

                        <PhoneDigits
                            digitCount={digitCount}
                            getDigitText={(digitIndex) => String(round.digits[digitIndex])}
                        />

                        <View className="h-2.5 w-full overflow-hidden rounded-full bg-cream">
                            <Animated.View
                                style={{
                                    height: "100%",
                                    borderRadius: 999,
                                    backgroundColor: colors.primary[500],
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
                <View className="gap-5">
                    <View className="items-center gap-3 rounded-2xl bg-surface px-4 py-6" style={shadows.card}>
                        <SectionLabel>Digite o número</SectionLabel>
                        <PhoneDigits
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

                    <PhoneKeypad
                        width={Math.min(contentWidth, MAX_KEYPAD_WIDTH)}
                        isDisabled={typedDigits.length >= digitCount}
                        onDigitPress={handleDigitPress}
                        onDeletePress={() => setTypedDigits(typedDigits.slice(0, -1))}
                        onClearPress={() => setTypedDigits([])}
                    />
                </View>
            ) : null}

            {phase === "result" && round ? (
                <RoundResult
                    isCorrect={isRoundCorrect}
                    title={resultTitle}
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
                                                : "text-yellow-400 bg-yellow-200"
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
