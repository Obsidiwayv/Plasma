import Eris from "eris";
import Event from "../base/Event.ts";

export default new Event({ name: "messageCreate" })
    .create((kernel, message: Eris.Message) => {
        
    });