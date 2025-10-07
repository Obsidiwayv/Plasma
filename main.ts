import Event from "./base/Event.ts";
import Kernel from "./Kernel.ts";
import { glob } from "glob";
import { forEach, importDefault } from "./Util.ts";
import { Module } from "./base/Module.ts";

const kernel = new Kernel();

forEach(await glob("event/*.ts"), async (file) => {
    const event: Event<unknown> = await importDefault(file);
    kernel.client.on(event.data.name, (...args: unknown[]) => event.fn(kernel, ...args));
});

forEach(await glob("module/**/index.ts"), async (file) => {
    const { mod }: { mod: Module } = await import(`./${file}`);
    mod.loadCommands();
    for (const command of mod.commands) {
        for (const name of command.data.names) 
            kernel.command_map.set(name, command);
    }
});

kernel.client.connect();