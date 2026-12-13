import { ReactNode, useRef, useState } from "react";

import { Text, View } from "react-native";

import { ArrowRight, Check, Flag, Play } from "lucide-react-native";

import { playSuccessHaptic } from "@/lib";

import { SectionLabel } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { getGridCellWidth, useContentWidth } from "@/shared/hooks";

import { useRecordRound } from "@/services";

import {
    GameLayout,
    HeroTrio,
    RoundResult,
    StartPanel,
    getAlmostTitle,
    getSuccessTitle,
    useAdaptiveLevel,
    useGameSession,
} from "../shared";
import type { IShoppingItem } from "./shopping-items";
import { SHOPPING_LEVELS } from "./shopping-levels";
import { ShoppingListCard } from "./shopping-list-card";
import { ShoppingOptionTile, type TShoppingOptionState } from "./shopping-option-tile";
import { type IShoppingRound, buildShoppingRound } from "./shopping-round";

type TShoppingPhase = "start" | "study" | "recall" | "result";

interface IShoppingGameProps {
    savedLevelState: TGameLevelState;
}

const GRID_GAP = 10;
const WIDE_LAYOUT_MIN_WIDTH = 560;

const describeShoppingResult = (foundCount: number, wrongCount: number, listSize: number): string => {
    if (foundCount === listSize && wrongCount === 0) return `Você lembrou os ${listSize} itens da lista.`;

    const foundText = `Você achou ${foundCount} de ${listSize} itens.`;
    if (wrongCount === 0) return foundText;

    const wrongText =
        wrongCount === 1 ? "1 item marcado não estava na lista." : `${wrongCount} itens marcados não estavam na lista.`;
    return `${foundText} ${wrongText}`;
};

export const ShoppingGame = ({ savedLevelState }: IShoppingGameProps) => {
    const session = useGameSession("shopping");
    const recordRound = useRecordRound();
    const { level, registerRoundResult } = useAdaptiveLevel({
        gameId: "shopping",
        savedLevelState,
        maxLevel: SHOPPING_LEVELS.length,
    });
    const contentWidth = useContentWidth();

    const [phase, setPhase] = useState<TShoppingPhase>("start");
    const [round, setRound] = useState<IShoppingRound | null>(null);
    const [foundIds, setFoundIds] = useState<string[]>([]);
    const [wrongIds, setWrongIds] = useState<string[]>([]);
    const [finishedRounds, setFinishedRounds] = useState(0);
    const [resultTitle, setResultTitle] = useState("");
    const roundStartedAtRef = useRef(0);
    const recallStartedAtRef = useRef(0);

    const columns = contentWidth >= WIDE_LAYOUT_MIN_WIDTH ? 5 : 3;
    const tileWidth = getGridCellWidth(contentWidth, columns, GRID_GAP, 150);
    const listSize = round?.listItems.length ?? 0;

    const startRound = () => {
        setRound(buildShoppingRound(level));
        setFoundIds([]);
        setWrongIds([]);
        setPhase("study");
        roundStartedAtRef.current = Date.now();
    };

    const finishStudy = () => {
        setPhase("recall");
        recallStartedAtRef.current = Date.now();
    };

    const finishRound = (finalFoundIds: string[], finalWrongIds: string[]) => {
        if (!round) return;

        const isCorrect = finalFoundIds.length === round.listItems.length && finalWrongIds.length === 0;
        const now = Date.now();

        recordRound.mutate({
            gameId: "shopping",
            level: round.level,
            measure: round.listItems.length,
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

    const handleOptionPress = (item: IShoppingItem) => {
        if (!round || phase !== "recall") return;
        if (foundIds.includes(item.id) || wrongIds.includes(item.id)) return;

        const isOnList = round.listItems.some(({ id }) => id === item.id);

        if (!isOnList) {
            setWrongIds([...wrongIds, item.id]);
            return;
        }

        const nextFoundIds = [...foundIds, item.id];
        setFoundIds(nextFoundIds);

        if (nextFoundIds.length === round.listItems.length) finishRound(nextFoundIds, wrongIds);
    };

    const getOptionState = (item: IShoppingItem): TShoppingOptionState => {
        if (foundIds.includes(item.id)) return "found";
        if (wrongIds.includes(item.id)) return "wrong";
        if (phase !== "result") return "idle";
        return round?.listItems.some(({ id }) => id === item.id) ? "missed" : "dimmed";
    };

    const footerByPhase: Record<TShoppingPhase, ReactNode> = {
        start: (
            <Button iconRight={{ icon: Play }} onPress={startRound} testID="shopping-start">
                Começar
            </Button>
        ),
        study: (
            <Button iconRight={{ icon: Check }} onPress={finishStudy} testID="shopping-finish-study">
                Já decorei
            </Button>
        ),
        recall: (
            <Button variant="outline" iconLeft={{ icon: Flag }} onPress={() => finishRound(foundIds, wrongIds)}>
                Não lembro mais
            </Button>
        ),
        result: (
            <Button
                iconRight={{ icon: ArrowRight }}
                onPress={() => session.continueAfterRound(finishedRounds, startRound)}
                testID="shopping-continue"
            >
                {session.getContinueLabel(finishedRounds)}
            </Button>
        ),
    };

    const optionsGrid = round ? (
        <View className="flex-row flex-wrap" style={{ gap: GRID_GAP }}>
            {round.options.map((item) => (
                <ShoppingOptionTile
                    key={item.id}
                    item={item}
                    width={tileWidth}
                    state={getOptionState(item)}
                    isDisabled={phase !== "recall"}
                    onPress={handleOptionPress}
                />
            ))}
        </View>
    ) : null;

    return (
        <GameLayout
            gameId="shopping"
            roundLabel={session.getRoundLabel(finishedRounds, phase === "result")}
            level={round?.level ?? level}
            onExit={session.exitGame}
            footer={footerByPhase[phase]}
        >
            {phase === "start" ? (
                <StartPanel gameId="shopping" hero={<HeroTrio left="apple" center="basket" right="cheese" />} />
            ) : null}

            {phase === "study" && round ? (
                <View className="gap-4">
                    <View className="gap-1">
                        <SectionLabel>Guarde esta lista</SectionLabel>
                        <Text className="font-sans text-[17px] leading-6 text-ink-soft">
                            Leia com calma. Depois ela some e você vai procurar os itens.
                        </Text>
                    </View>
                    <ShoppingListCard items={round.listItems} />
                </View>
            ) : null}

            {phase === "recall" && round ? (
                <View className="gap-4">
                    <View className="gap-1">
                        <SectionLabel>Toque no que estava na lista</SectionLabel>
                        <Text className="font-semibold text-[17px] leading-6 text-accent">
                            {foundIds.length} de {listSize} encontrados
                        </Text>
                    </View>
                    {optionsGrid}
                </View>
            ) : null}

            {phase === "result" && round ? (
                <RoundResult
                    isCorrect={foundIds.length === listSize && wrongIds.length === 0}
                    title={resultTitle}
                    detail={describeShoppingResult(foundIds.length, wrongIds.length, listSize)}
                >
                    {optionsGrid}
                </RoundResult>
            ) : null}
        </GameLayout>
    );
};
