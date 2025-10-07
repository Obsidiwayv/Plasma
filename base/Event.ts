import Kernel from "../Kernel.ts";
import { EventConstructData } from "../Types.ts";

export default class<T> {
    public fn: (kernel: Kernel, ..._ctx: T[]) => unknown;
    constructor(public data: EventConstructData) {}

    public create(fn: (kernel: Kernel, ..._ctx: T[]) => unknown) {
        this.fn = fn;
        return this;
    }
}