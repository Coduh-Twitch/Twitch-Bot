import { apiClient, reply } from "..";
import { ChatCommand } from "../classes/Types";
import { decrementCounter, getCounter, incrementCounter } from "../db/counters";
import { UserRoles } from "../models/user";
import { getDeathCounterId } from "../util";

const DiedCommand: ChatCommand = {
  enabled: true,
  name: "died",
  help: "Increment the death counter",
  userLevel: UserRoles.MOD,
  run: async (client, user, content, message) => {
    const stream = await apiClient.channels.getChannelInfoById(message.channelId);
    let game: string | null = null;
    if (stream && stream?.gameName) game = stream.gameName;

    const counterId = getDeathCounterId(game);

    let counter = getCounter(counterId);
    if (content.includes("-1")) {
      counter = decrementCounter(counterId);
      await reply(client, user, `Removed -1 death. New count: ${(counter?.count || 0).toLocaleString()}`);

    } else {
      counter = incrementCounter(counterId);
      await reply(client, user, `Added +1 death. New count: ${(counter?.count || 0).toLocaleString()}`);
    }
  },
}

export default DiedCommand;
