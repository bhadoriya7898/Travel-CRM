import { Itinerary } from "../models/Itinerary/itinerary.js";
import { getTwilioClientByBranch } from "../services/twilio.service.js";

export const userStates = {};

export async function findItinerariesByDestination(destination) {
  const itineraries = await Itinerary.find({});
  return itineraries.filter(
    ({ destination: dest }) => dest.toLowerCase() === destination.toLowerCase()
  );
}

function getItineraryChoices(itineraryList) {
  return itineraryList
    .map(
      (it, idx) =>
        `*${idx + 1}.* ${it.itineraryName} | *Days*: ${
          it.build.length
        } | *Price*: ₹${it.priceDetails?.totalPrice}`
    )
    .join("\n");
}

export const twilioWebhook = async (req, res) => {
  try {
    const from = req.body.From;
    const userMsg = req.body.Body.trim();
    if (!userStates[from]) userStates[from] = {};
    const session = userStates[from];
    const { client, contentSid: confirmBtnSid } = await getTwilioClientByBranch(
      session.branchId
    );

    if (
      session.destination &&
      !session.pax &&
      /^\s*(\d+)\s*pax\s*$/i.test(userMsg)
    ) {
      const paxNum = parseInt(userMsg.match(/^\s*(\d+)\s*pax\s*$/i)[1], 10);
      session.pax = paxNum;
      return res.send(
        `<Response><Message>Great! How many days do you wish to travel? (e.g. 3 days)</Message></Response>`
      );
    } else if (
      session.destination &&
      session.pax &&
      !session.days &&
      /^\s*(\d+)\s*days?\s*$/i.test(userMsg)
    ) {
      const daysNum = parseInt(userMsg.match(/^\s*(\d+)\s*days?\s*$/i)[1], 10);
      session.days = daysNum;
      session.matchingIts = session.foundIts.filter(
        (it) => it.build.length === session.days
      );
      if (session.matchingIts.length === 0) {
        session.days = null;
        return res.send(
          `<Response><Message>No itineraries found for _${session.destination}_ with ${session.pax} pax and ${daysNum} days. Try another day count.</Message></Response>`
        );
      }
      return res.send(
        `<Response><Message>Here are your options:\n${getItineraryChoices(
          session.matchingIts
        )}\n_Reply with the number to select option._</Message></Response>`
      );
    } else if (
      session.matchingIts &&
      !session.selectedIdx &&
      /^\d+$/.test(userMsg)
    ) {
      const idx = parseInt(userMsg, 10) - 1;
      if (idx < 0 || idx >= session.matchingIts.length) {
        return res.send(
          `<Response><Message>Please select a valid option number from the list above.</Message></Response>`
        );
      }
      session.selectedIdx = idx;
      const chosen = session.matchingIts[idx];
      await client.messages.create({
        from: "whatsapp:+14155238886",
        to: from,
        body: `*${chosen.itineraryName}* itinerary PDF is attached below.`,
        mediaUrl: [
          "https://www.aeee.in/wp-content/uploads/2020/08/Sample-pdf.pdf",
        ],
      });
      await client.messages.create({
        from: "whatsapp:+14155238886",
        to: from,
        contentSid: confirmBtnSid,
        contentVariables: JSON.stringify({
          1: chosen.itineraryName,
        }),
      });
      return res.send("<Response></Response>");
    } else if (
      session.selectedIdx !== undefined &&
      /confirm|cancel/i.test(userMsg)
    ) {
      if (/confirm/i.test(userMsg)) {
        res.send(
          `<Response><Message>*Confirmed!* Thank you for booking _${
            session.matchingIts[session.selectedIdx].itineraryName
          }_.\nContact our travel expert at +91-XXXXXXXXX 📞 to finalize details.</Message></Response>`
        );
      } else {
        res.send(
          `<Response><Message>Your booking was cancelled. Feel free to start a new search anytime.</Message></Response>`
        );
      }
      delete userStates[from];
      return;
    } else {
      return res.send(
        `<Response><Message>Please begin by sending your destination as 'QUERY:destination' (e.g. QUERY:indore).</Message></Response>`
      );
    }
  } catch (error) {
    console.log(error);
    return res.send(
      `<Response><Message>Please begin by sending your destination as 'QUERY:destination' (e.g. QUERY:indore).</Message></Response>`
    );
  }
};
