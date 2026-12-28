import { useRef, useState } from "react";

import { Animated, Easing, Platform, Text, View } from "react-native";

import { GlossyFill, StripedMeter, WoodenFrame } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useScheduledTimeouts } from "@/shared/hooks";

import { useRecordRound } from "@/services";

import { MascotSpeech } from "@/features/mascot";

import { GameLayout, GameStartScreen, RoundResult, useGameLevel, useGameSession } from "../shared";
import { PhoneDigits } from "./phone-digits";
import { PhoneKeypad } from "./phone-keypad";
import { PHONE_LEVELS } from "./phone-levels";
import { type IPhoneContact, type IPhoneRound, buildPhoneRound } from "./phone-number";
import { getPhoneRoundStars } from "./phone-stars";

type TPhonePhase = "start" | "study" | "recall" | "result";

interface IPhoneGameProps {
    savedLevelState: TGameLevelState;
}

const CHECK_DELAY_MS = 450;
const DIGITS_FONT_SIZE = 58;
const RESULT_DIGITS_FONT_SIZE = 40;
const TIME_BAR_HEIGHT = 24;

const countDigitsInPlace = (typedDigits: number[], digits: number[]) =>
    digits.filter((digit, index) => typedDigits[index] === digit).length;

const addArticle = ({ name, gender }: IPhoneContact) => `${gender === "female" ? "a" : "o"} ${name}`;

/**
 * Phone number: the player looks at the number of someone for a few seconds,
 * then types it on the keys of a phone.
 */
export const PhoneGame = ({ savedLevelState }: IPhoneGameProps) => {
    const session = useGameSession("phone");
    const recordRound = useRecordRound();
    const { level, levelState, chooseLevel, registerRoundResult } = useGameLevel({
        gameId: "phone",
        savedLevelState,
        maxLevel: PHONE_LEVELS.length,
        canChooseLevel: !session.isTraining,
    });
    const { scheduleTimeout, clearScheduledTimeouts } = useScheduledTimeouts();

    const [phase, setPhase] = useState<TPhonePhase>("start");
    const [round, setRound] = useState<IPhoneRound | null>(null);
    const [typedDigits, setTypedDigits] = useState<number[]>([]);
    const [remainingView] = useState(() => new Animated.Value(1));
    const pausedRemainingViewRef = useRef(1);
    const roundStartedAtRef = useRef(0);
    const recallStartedAtRef = useRef(0);

    const showLevels = () => {
        clearScheduledTimeouts();
        remainingView.stopAnimation();
        setPhase("start");
    };

    const finishStudy = () => {
        clearScheduledTimeouts();
        remainingView.stopAnimation();
        setPhase("recall");
        recallStartedAtRef.current = Date.now();
    };

    const runViewCountdown = (remainingRatio: number, viewMs: number) => {
        const remainingMs = remainingRatio * viewMs;

        remainingView.setValue(remainingRatio);
        Animated.timing(remainingView, {
            toValue: 0,
            duration: remainingMs,
            easing: Easing.linear,
            useNativeDriver: Platform.OS !== "web",
        }).start();
        scheduleTimeout(finishStudy, remainingMs);
    };

    const playLevel = (levelToPlay: number) => {
        const nextRound = buildPhoneRound(levelToPlay);

        chooseLevel(levelToPlay);
        setRound(nextRound);
        setTypedDigits([]);
        setPhase("study");
        roundStartedAtRef.current = Date.now();
        runViewCountdown(1, nextRound.viewMs);
    };

    if (phase === "start" || !round) {
        return (
            <GameStartScreen
                gameId="phone"
                session={session}
                levelState={levelState}
                selectedLevel={level}
                onSelectLevel={chooseLevel}
                onStart={() => playLevel(level)}
            />
        );
    }

    const digitCount = round.digits.length;
    const digitsInPlace = countDigitsInPlace(typedDigits, round.digits);
    const personWithArticle = addArticle(round.contact);
    const spokenNumber = round.digits.join(" ");

    if (phase === "result") {
        return (
            <RoundResult
                gameId="phone"
                session={session}
                playedLevel={round.level}
                nextLevel={level}
                stars={getPhoneRoundStars(digitCount, digitsInPlace)}
                detail={
                    digitsInPlace === digitCount
                        ? "Você lembrou o número todo."
                        : `Você acertou ${digitsInPlace} dos ${digitCount} números.`
                }
                onPlayLevel={playLevel}
                onShowLevels={showLevels}
            >
                <View className="w-full gap-1.5">
                    <Text className="text-center font-medium text-base leading-5 text-outline">
                        O telefone d{personWithArticle} era
                    </Text>
                    <PhoneDigits
                        digitCount={digitCount}
                        largestFontSize={RESULT_DIGITS_FONT_SIZE}
                        accessibilityLabel={spokenNumber}
                        getDigitText={(digitIndex) => String(round.digits[digitIndex])}
                        getDigitCellClassName={(digitIndex) =>
                            typedDigits[digitIndex] === round.digits[digitIndex] ? "bg-[#CFEBC6]" : "bg-[#EAD3B4]"
                        }
                    />
                </View>
            </RoundResult>
        );
    }

    const pauseStudyWhileHelpIsOpen = (isHelpOpen: boolean) => {
        if (phase !== "study") return;

        if (isHelpOpen) {
            clearScheduledTimeouts();
            remainingView.stopAnimation((remainingRatio) => {
                pausedRemainingViewRef.current = remainingRatio;
            });
            return;
        }
        runViewCountdown(pausedRemainingViewRef.current, round.viewMs);
    };

    const finishRound = (finalTypedDigits: number[]) => {
        const finalDigitsInPlace = countDigitsInPlace(finalTypedDigits, round.digits);
        const now = Date.now();

        recordRound.mutate({
            gameId: "phone",
            level: round.level,
            measure: digitCount,
            isCorrect: finalDigitsInPlace === digitCount,
            responseMs: now - recallStartedAtRef.current,
            durationMs: now - roundStartedAtRef.current,
        });
        registerRoundResult(getPhoneRoundStars(digitCount, finalDigitsInPlace));
        session.countFinishedRound();
        setPhase("result");
    };

    const typeDigit = (digit: number) => {
        if (phase !== "recall" || typedDigits.length >= digitCount) return;

        const nextTypedDigits = [...typedDigits, digit];
        setTypedDigits(nextTypedDigits);

        if (nextTypedDigits.length === digitCount) {
            scheduleTimeout(() => finishRound(nextTypedDigits), CHECK_DELAY_MS);
        }
    };

    return (
        <GameLayout
            gameId="phone"
            subtitle={session.describeRound(round.level)}
            level={round.level}
            isTraining={session.isTraining}
            isRoundRunning
            phaseKey={phase}
            onGoBack={session.isTraining ? session.exitGame : showLevels}
            goBackLabel={session.isTraining ? "Sair do treino" : "Voltar às fases"}
            onHelpOpenChange={pauseStudyWhileHelpIsOpen}
            shelf={
                phase === "study" ? (
                    <Button onPress={finishStudy} testID="phone-finish-study">
                        Já decorei
                    </Button>
                ) : null
            }
            dock={
                phase === "recall" ? (
                    <PhoneKeypad
                        isDisabled={typedDigits.length >= digitCount}
                        onDigitPress={typeDigit}
                        onDeletePress={() => setTypedDigits(typedDigits.slice(0, -1))}
                        onClearPress={() => setTypedDigits([])}
                    />
                ) : null
            }
        >
            {phase === "study" ? (
                <View className="gap-4">
                    <MascotSpeech pose="pointingUp">Guarde este número. Ele some logo.</MascotSpeech>

                    <View className="w-full max-w-[520px] self-center">
                        <WoodenFrame size="board" paperStyle={{ padding: 16, gap: 10 }}>
                            <Text className="text-center font-semibold text-xl text-outline">
                                Ligue para {personWithArticle}
                            </Text>
                            <PhoneDigits
                                digitCount={digitCount}
                                largestFontSize={DIGITS_FONT_SIZE}
                                accessibilityLabel={spokenNumber}
                                getDigitText={(digitIndex) => String(round.digits[digitIndex])}
                            />
                            <StripedMeter
                                height={TIME_BAR_HEIGHT}
                                renderFill={(trackWidth) => (
                                    <GlossyFill
                                        fullWidth={trackWidth}
                                        renderSlide={(content, direction) => (
                                            <Animated.View
                                                style={{
                                                    width: trackWidth,
                                                    height: "100%",
                                                    transform: [
                                                        {
                                                            translateX: remainingView.interpolate({
                                                                inputRange: [0, 1],
                                                                outputRange: [direction * trackWidth, 0],
                                                            }),
                                                        },
                                                    ],
                                                }}
                                            >
                                                {content}
                                            </Animated.View>
                                        )}
                                    />
                                )}
                            />
                        </WoodenFrame>
                    </View>
                </View>
            ) : (
                <View className="flex-1 justify-evenly gap-3">
                    <MascotSpeech pose="thinking">Qual era o número d{personWithArticle}?</MascotSpeech>

                    <View className="w-full max-w-[520px] self-center">
                        <WoodenFrame size="board" paperStyle={{ paddingHorizontal: 16, paddingVertical: 18 }}>
                            <PhoneDigits
                                digitCount={digitCount}
                                largestFontSize={DIGITS_FONT_SIZE}
                                accessibilityLabel={`${typedDigits.length} de ${digitCount} números digitados: ${typedDigits.join(" ")}`}
                                getDigitText={(digitIndex) =>
                                    typedDigits[digitIndex] === undefined ? null : String(typedDigits[digitIndex])
                                }
                            />
                        </WoodenFrame>
                    </View>
                </View>
            )}
        </GameLayout>
    );
};
