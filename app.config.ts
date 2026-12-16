/// <reference types="node" />
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

import type { ConfigContext, ExpoConfig } from "expo/config";

interface IGoogleServicesOAuthClient {
    client_id: string;
    client_type: number;
}

interface IGoogleServicesFile {
    client: { oauth_client?: IGoogleServicesOAuthClient[] }[];
}

const LOCAL_GOOGLE_SERVICES_FILE = "./google-services.json";
const WEB_OAUTH_CLIENT_TYPE = 3;

/**
 * Path of the Firebase Android config. EAS Build hands the file over in the
 * `GOOGLE_SERVICES_JSON` file environment variable, since the file stays out
 * of the public repository. Local runs use the copy in the project root.
 */
const getGoogleServicesFile = (): string => process.env.GOOGLE_SERVICES_JSON ?? LOCAL_GOOGLE_SERVICES_FILE;

/**
 * Reads the web OAuth client id that Firebase writes into
 * `google-services.json`. Google Sign-In needs it to issue an ID token that
 * Firebase Auth accepts.
 *
 * @returns `undefined` while the file has not been downloaded from Firebase.
 */
const readGoogleWebClientId = (googleServicesPath: string): string | undefined => {
    if (!existsSync(googleServicesPath)) return undefined;

    const googleServices = JSON.parse(readFileSync(googleServicesPath, "utf8")) as IGoogleServicesFile;

    return googleServices.client
        .flatMap((client) => client.oauth_client ?? [])
        .find((oauthClient) => oauthClient.client_type === WEB_OAUTH_CLIENT_TYPE)?.client_id;
};

export default ({ config, projectRoot }: ConfigContext): ExpoConfig => {
    const googleServicesFile = getGoogleServicesFile();

    return {
        ...config,
        name: config.name ?? "Lembra Comigo",
        slug: config.slug ?? "lembra-comigo",
        android: {
            ...config.android,
            googleServicesFile,
        },
        extra: {
            ...config.extra,
            googleWebClientId: readGoogleWebClientId(resolve(projectRoot, googleServicesFile)),
        },
    };
};
