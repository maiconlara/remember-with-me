import type { ReactNode } from "react";

import { ScrollViewStyleReset, useServerDocumentContext } from "expo-router/html";

import { MAX_BROWSER_GAME_WIDTH } from "@/shared/hooks";

interface IRootHtmlProps {
    children: ReactNode;
}

const GAME_NAME = "Lembra Comigo";
const GAME_DESCRIPTION = "Jogos para treinar a memória com um elefante simpático.";
const GAME_URL = "https://lembracomigo.maiconlara.com.br";
const LINK_PREVIEW_URL = `${GAME_URL}/link-preview.jpg`;
const PAGE_COLOR = "#F8C39A";

/**
 * Wide windows show wooden planks around the game, in the wood of its bottom
 * bar. Texts cannot be selected, or dragging the volume with a mouse would
 * select them and stop halfway.
 */
const PAGE_STYLE = `
html, body { background-color: ${PAGE_COLOR}; }
body { -webkit-user-select: none; user-select: none; }
@media (min-width: ${MAX_BROWSER_GAME_WIDTH + 1}px) {
    html, body { background-color: #6A2A04; }
    body { background-image: url("/wood-planks.svg"); background-position: center top; }
}
`;

/**
 * Page that holds the game on the web. It only runs while the site is
 * exported, and gives the browser the name, the language, the icons and the
 * color around the game. The files of the game itself come from Expo, through
 * the server document.
 */
export default function RootHtml({ children }: IRootHtmlProps) {
    const { htmlAttributes, headNodes, bodyAttributes, bodyNodes } = useServerDocumentContext();

    return (
        <html {...htmlAttributes} lang="pt-BR">
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
                <title>{GAME_NAME}</title>
                <meta name="description" content={GAME_DESCRIPTION} />
                <meta name="theme-color" content={PAGE_COLOR} />
                <meta name="apple-mobile-web-app-title" content={GAME_NAME} />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
                <link rel="manifest" href="/manifest.webmanifest" />
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="pt_BR" />
                <meta property="og:title" content={GAME_NAME} />
                <meta property="og:description" content={GAME_DESCRIPTION} />
                <meta property="og:url" content={GAME_URL} />
                <meta property="og:image" content={LINK_PREVIEW_URL} />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta name="twitter:card" content="summary_large_image" />
                <ScrollViewStyleReset />
                <style dangerouslySetInnerHTML={{ __html: PAGE_STYLE }} />
                {headNodes}
            </head>
            <body {...bodyAttributes}>
                {children}
                {bodyNodes}
            </body>
        </html>
    );
}
