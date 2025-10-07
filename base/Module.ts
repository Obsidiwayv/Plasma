import { glob } from "glob";
import { CommandData, ModuleContext } from "../Types.ts";
import { forEach, importDefault } from "../Util.ts";

export class ModuleCommand {
    constructor(public module: ModuleContext, public data: CommandData) {}
}

export class Module {
    public commands: ModuleCommand[] = [];

    constructor(public module: ModuleContext) {}

    public async loadCommands() {
        forEach(await glob(`module/${this.module.name}/*.command.ts`), async (item) => {
            (await importDefault(item)).default;
        });
    }

    public createCommand(data: CommandData) {
        this.commands.push(new ModuleCommand(this.module, data));
    }
}