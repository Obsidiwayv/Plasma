import { mod } from "./index.ts";

export default new mod.createCommand({
    names: ["ping"],
    execute: (ctx) => {
        ctx.message.channel.createMessage("h");
    }
})