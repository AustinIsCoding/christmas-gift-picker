import { shuffleArray } from "./shuffle";

export interface GiftPair {
  giver: string;
  receiver: string;
}

export function generateSecretSantaPairs(
  participants: string[],
  maxAttempts = 100
): GiftPair[] | null {
  if (participants.length < 2) return null;

  let receivers = shuffleArray(participants);
  let attempts = 0;

  while (
    attempts < maxAttempts &&
    participants.some((p, i) => p === receivers[i])
  ) {
    receivers = shuffleArray(participants);
    attempts++;
  }

  return participants.map((giver, i) => ({
    giver,
    receiver: receivers[i],
  }));
}
