/**
 * ElizaOS plugin for SIGCHAIN.
 *
 * Written against the classic ElizaOS Plugin shape ({ name, description, actions, providers })
 * with no import from @elizaos/core, so it type-checks on its own. ElizaOS 3 on the develop
 * branch is written in .vibe modules; check this shape against the ElizaOS version you run
 * before submitting. The zero-code route for any ElizaOS agent is the MCP config in README.md.
 */
type Callback = (content: {
    text: string;
    data?: unknown;
}) => Promise<unknown> | unknown;
interface Memory {
    content?: {
        text?: string;
    };
}
interface State {
    [k: string]: unknown;
}
export interface Action {
    name: string;
    similes: string[];
    description: string;
    validate: (runtime: unknown, message: Memory, state?: State) => Promise<boolean>;
    handler: (runtime: unknown, message: Memory, state?: State, options?: Record<string, unknown>, callback?: Callback) => Promise<unknown>;
    examples: {
        user: string;
        content: {
            text: string;
        };
    }[][];
}
export declare const sigchainOutageStatus: Action;
export declare const sigchainSearch: Action;
export declare const sigchainPassport: Action;
export declare const sigchainPlugin: {
    name: string;
    description: string;
    actions: Action[];
    providers: never[];
    evaluators: never[];
    services: never[];
};
export default sigchainPlugin;
