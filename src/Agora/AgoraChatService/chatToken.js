import { RtmRole, RtmTokenBuilder } from "agora-access-token";

export const getChatToken = (uid) => {
  const role = RtmRole;
  const expirationTimeInSeconds = 86400;
  const currentTimeStamp = Math.floor(Date.now() / 1000);

  const privilagedExpiredTs = currentTimeStamp + expirationTimeInSeconds;
  return RtmTokenBuilder.buildToken(
    "9f69e17e20fd417fb068187410e509fe",
    "de9359650da74da9b8aafbafadb6ed22",
    uid,
    role,
    privilagedExpiredTs
  );
};
