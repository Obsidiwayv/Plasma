import { Client } from "eris";
import Redis from "redis";
import MariaDB from "mariadb";
import * as toml from "@std/toml";
import { ModuleCommand } from "./base/Module.ts";

export default class {
    client: Client;
    redis: Redis.RedisClientType;
    database: MariaDB.Connection;

    config = toml.parse(Deno.readTextFileSync("config.toml"));

    command_map: Map<string, ModuleCommand> = new Map();

    constructor() {
        this.client = new Client(this.config["core"]["token"], {
            intents: ["all"]
        });
        this.initDatabases();
    }

    private async initDatabases() {
        try {
            this.database = await MariaDB.createConnection(this.config["maria_db"]);
            this.redis = Redis.createClient(this.config["redis_url"]);
        } catch (e) {
            console.log("Could not start databases!");
            console.log(e);
        }
    }
}