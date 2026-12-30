import { FRAMEWORKS_PROFILES } from "./frameworks";
import { INDUSTRY_PROFILES } from "./industry";
import { ISO_27001_PROFILE } from "./iso-27001";
import { PRIVACY_APPSEC_OTHER_PROFILES } from "./privacy-appsec-other";
import type { StandardProfileData } from "./types";

export const STANDARD_PROFILES: Record<string, StandardProfileData> = {
  "iso-27001": ISO_27001_PROFILE,
  ...FRAMEWORKS_PROFILES,
  ...INDUSTRY_PROFILES,
  ...PRIVACY_APPSEC_OTHER_PROFILES,
};

export type { DisclosureLevel, StandardProfileData } from "./types";
