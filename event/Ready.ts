import Event from "../base/Event.ts";

export default new Event({ name: "ready" })
    .create(() => {
        console.log("Ready");
    });