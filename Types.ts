import type Eris from "eris";

export interface EventConstructData {
    name: keyof Eris.ClientEvents;
}

export interface ModuleContext {
    name: string;
    enabled: boolean;
}

export interface CommandContext {
    message: Eris.Message;
    args: string[];
}

export interface CommandData {
    names: string[];
    execute(ctx: CommandContext): unknown;
}