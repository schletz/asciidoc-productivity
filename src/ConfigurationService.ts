import * as vscode from 'vscode';

/** Supported reasoning effort levels for LLM requests. */
export type ReasoningEffort = 'low' | 'medium' | 'high' | 'xhigh';

/** Supported reasoning effort values in ascending order. */
export const REASONING_EFFORT_LEVELS: readonly ReasoningEffort[] = [
    'low', 'medium', 'high', 'xhigh'
];

/** A resolved preset task of the "Send to AI" commands. */
export interface SystemPrompt {
    /** Label shown in the QuickPick; identifies the prompt when merging with the built-in ones. */
    name: string;
    prompt: string;
    /** Optional reasoning effort; omitted from the request when undefined. */
    reasoningEffort?: ReasoningEffort;
}

/** Raw entry from settings.json; allows partial overrides of built-in prompts. */
interface SystemPromptSetting {
    name: string;
    prompt?: string;
    /** Setting `null` explicitly clears a built-in prompt's reasoning effort. */
    reasoningEffort?: ReasoningEffort | null;
}

/**
 * Reads the settings of the section `asciidoc-productivity`. Every getter except
 * `getSystemPrompts` repeats the default declared in package.json, so both places must be
 * changed together.
 */
export default class ConfigurationService {
    constructor() { }

    /**
     * @returns The pipe-separated extension regex for copying sources, without whitespace.
     */
    public getIncludeExtensions(): string {
        const config = vscode.workspace.getConfiguration('asciidoc-productivity');
        const includeExtensions = config.get<string>(
            'includeExtensions',
            "abap|actionscript|ada|adb|ado|adoc|ads|apache|apex|apib|applescript|as|asm|aug|awk|b|bat|bbc|bf|bib|bicep|biml|bpf|brs|bsl|c|cc|ceylon|cfc|cfm|cjs|clj|cljc|cljs|cls|cmake|cmd|cmm|coffee|conf|coq|cpp|cr|cs|csproj|css|csvs|cu|cxx|cyp|cypher|d|dart|dfy|diff|dig|do|dockerfile|dot|e|ecl|edp|eex|elm|eml|epp|erb|erl|ex|exs|f|f90|factor|feature|frag|fs|fsi|fsx|gd|glsl|go|gql|gradle|graphql|groovy|gv|h|hack|haml|hbs|hcl|hcr|hh|hlsl|hocon|hpp|hql|hrl|hs|htm|html|http|hx|hy|ice|idl|idr|ijs|ini|io|ipf|irb|isbl|j2|janet|java|jinja|jl|js|jsl|json|json5|jsonnet|jsp|jsx|kt|kts|lasso|lean|lhs|liquid|lisp|litcoffee|ll|ls|lsp|lua|lus|lut|m|magik|mak|matlab|md|meson|mjs|mk|ml|mli|mm|mojo|moon|mos|mxml|mzn|ndf|nginx|nim|nix|ocl|os|p|p4|pas|patch|php|phtml|pkb|pks|pl|plist|pm|pony|pp|praat|pro|prolog|properties|proto|ps|ps1|psm1|puml|py|pyw|pyx|q|qml|r|rb|re|rego|rei|res|resi|rkt|rml|robot|rq|rs|s|sas|sass|sc|scala|scm|scpt|scss|sed|service|sh|sieve|slim|sml|sqf|sql|ss|ssh|st|stan|sv|svelte|swift|syz|tap|tcl|tex|tf|thy|tlp|toml|tpl|trigger|ts|tsx|ttcn3|ttl|twig|txt|v|vala|vb|vcl|vert|veryl|vhd|vhdl|vim|vm|vue|wlk|xml|xojo_code|xpath|xq|xquery|yaml|yang|yml|zig"
        );

        return includeExtensions.replace(/\s+/g, '');
    }

    /**
     * @returns Directory names skipped when copying sources, lowercased for case-insensitive matching.
     */
    public getExcludedDirectories(): string[] {
        const config = vscode.workspace.getConfiguration('asciidoc-productivity');

        return config.get<string[]>(
            'excludeDirectories', ['bin', 'obj', 'node_modules']
        ).map(dir => dir.toLowerCase());
    }

    /**
     * @returns File names skipped when copying sources, lowercased for case-insensitive matching.
     */
    public getExcludedFiles(): string[] {
        const config = vscode.workspace.getConfiguration('asciidoc-productivity');

        return config.get<string[]>(
            'excludeFiles', ["package-lock.json"]
        ).map(file => file.toLowerCase());
    }

    /**
     * @returns The full chat completions URL of an OpenAI-compatible endpoint, or the base URL
     *   (e.g. `https://api.anthropic.com/v1/`) for the Anthropic Messages API.
     */
    public getCompletionsUrl(): string {
        const config = vscode.workspace.getConfiguration('asciidoc-productivity');

        return config.get<string>(
            'completionsUrl', "http://localhost:1234/v1/chat/completions"
        );
    }

    /**
     * @returns The model identifier sent in every LLM request.
     */
    public getLlm(): string {
        const config = vscode.workspace.getConfiguration('asciidoc-productivity');

        return config.get<string>(
            'llm', "lmstudio-community/Qwen3.6-35B-A3B-GGUF"
        );
    }

    /**
     * @returns The `max_tokens` value of LLM requests.
     */
    public getMaxOutputTokens(): number {
        const config = vscode.workspace.getConfiguration('asciidoc-productivity');

        return config.get<number>(
            'maxOutputTokens', 4096
        );
    }

    /**
     * @returns The language prefilled in the input box of the translate command.
     */
    public getDefaultTargetLanguage(): string {
        const config = vscode.workspace.getConfiguration('asciidoc-productivity');

        return config.get<string>(
            'defaultLanguage', "en-US"
        );
    }

    /**
     * @returns The API key for cloud endpoints; empty for local servers.
     */
    public getApiKey(): string {
        const config = vscode.workspace.getConfiguration('asciidoc-productivity');
        return config.get<string>('apiKey', "");
    }

    /**
     * Returns the user's prompts merged with the built-in defaults declared in `package.json`.
     * Matching by `name` lets a user entry override only `reasoningEffort` (or clear it with
     * `null`) while inheriting the built-in `prompt` text. Unoverridden built-in prompts follow
     * in declaration order.
     * @returns The resolved prompts in QuickPick order.
     */
    public getSystemPrompts(): SystemPrompt[] {
        const config = vscode.workspace.getConfiguration('asciidoc-productivity');
        const configValue = config.inspect<SystemPromptSetting[]>('systemPrompts');

        // Read built-in prompts from package.json so they exist in only one place.
        const defaultPrompts = new Map<string, SystemPrompt>();
        for (const entry of configValue?.defaultValue ?? []) {
            if (typeof entry.prompt === 'string') {
                defaultPrompts.set(entry.name, {
                    name: entry.name,
                    prompt: entry.prompt,
                    reasoningEffort: entry.reasoningEffort ?? undefined
                });
            }
        }

        // The workspace list is only used if no global list exists; the two are not merged.
        const userPrompts = configValue?.globalValue || configValue?.workspaceValue || [];
        const combinedPrompts: SystemPrompt[] = [];
        const handledNames = new Set<string>();

        for (const userEntry of userPrompts) {
            const builtIn = defaultPrompts.get(userEntry.name);
            const hasPrompt = userEntry.prompt !== undefined;
            const hasEffort = userEntry.reasoningEffort !== undefined;

            if (builtIn) {
                handledNames.add(userEntry.name);
                const prompt = hasPrompt ? userEntry.prompt! : builtIn.prompt;
                const reasoningEffort = hasEffort
                    ? (userEntry.reasoningEffort ?? undefined)
                    : (hasPrompt ? undefined : builtIn.reasoningEffort);
                combinedPrompts.push({ name: userEntry.name, prompt, reasoningEffort });
            } else if (hasPrompt) {
                combinedPrompts.push({
                    name: userEntry.name,
                    prompt: userEntry.prompt!,
                    reasoningEffort: userEntry.reasoningEffort ?? undefined
                });
            }
        }

        for (const [name, defaultPrompt] of defaultPrompts) {
            if (!handledNames.has(name)) {
                combinedPrompts.push(defaultPrompt);
            }
        }

        return combinedPrompts;
    }
}
