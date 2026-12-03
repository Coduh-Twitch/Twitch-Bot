import { apiClient, reply } from "..";
import { ChatCommand } from "../classes/Types";
import { getBotConfig } from "../db/botconfig";
import { ensureCounter, getCounter } from "../db/counters";
import { UserRoles } from "../models/user";
import { getDeathCounterId } from "../util";

export const DeathsCommand: ChatCommand = {
  enabled: true,
  name: "deaths",
  help: "View the amount of deaths on the death counter",
  subCommands: [],
  args: [],
  userLevel: UserRoles.DEFAULT,
  run: async (client, user, content, message) => {
    const config = getBotConfig(process.env.BOT_USER_ID);

    // if (!config.show_death_count && !config.show_stuck_count)
    //   return reply(
    //     client,
    //     user,
    //     `The death counter is not currently being used.`,
    //     message,
    //   );


    const stream = await apiClient.channels.getChannelInfoById(message.channelId);
    let game: string | null = null;
    if (stream && stream?.gameName) game = stream.gameName;

    const counterId = getDeathCounterId(game);
    console.log("counter", game, counterId);

    const counter = ensureCounter(counterId);

    reply(
      client,
      user,
      `${`coduh has died ${(counter.count || 0).toLocaleString()} time${((counter.count || 0) === 1) ? "" : "s"}`}${game ? ` (${game})` : ""}`,
      message,
    );
  },
};

export default DeathsCommand;
