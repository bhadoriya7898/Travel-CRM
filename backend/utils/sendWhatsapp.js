import { getTwilioClientByBranch } from "../services/twilio.service.js";
import { userStates } from "../webhooks/twilio.webhook.js";

export const sendWhatsappMessage = async (
  branchId,
  itinerariesFound,
  to,
  dest
) => {
  userStates[to] = {};
  userStates[to].destination = dest;
  userStates[to].branchId = branchId;
  userStates[to].foundIts = itinerariesFound;
  const { client } = await getTwilioClientByBranch(branchId);
  const msg = await client.messages.create({
    from: "whatsapp:+14155238886",
    to: to,
    body:
      itinerariesFound.length === 0
        ? `We didn't found any itineraries for ${dest}.Contact our support team`
        : `We found ${itinerariesFound.length} itineraries for ${dest}.\nHow many passengers are traveling? (e.g. 2 pax)`,
  });
};
