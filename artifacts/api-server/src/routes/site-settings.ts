import { Router, type IRouter, type Request, type Response } from "express";
import { db, siteSettingsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { isAdmin } from "../lib/auth";

const SettingsInput = z.object({
  companyName: z.string().min(1),
  taxCode: z.string().default(""),
  hotline1: z.string().default(""),
  hotline2: z.string().default(""),
  email: z.string().default(""),
  address1: z.string().default(""),
  address2: z.string().default(""),
  workingHours: z.string().default(""),
  logoUrl: z.string().default(""),
  loadingLogoUrl: z.string().default(""),
  facebookUrl: z.string().default(""),
  facebookUrl2: z.string().default(""),
  facebookLabel1: z.string().default(""),
  facebookLabel2: z.string().default(""),
  youtubeUrl: z.string().default(""),
  instagramUrl: z.string().default(""),
  zaloPhone: z.string().default(""),
  messengerUrl: z.string().default(""),
  messengerUrl2: z.string().default(""),
  messengerLabel1: z.string().default(""),
  messengerLabel2: z.string().default(""),
  footerDescription: z.string().default(""),
  heroSlidesJson: z.string().default("[]"),
  homeCommitmentsJson: z.string().default("[]"),
  homePricingJson: z.string().default("[]"),
  homeVideoUrl: z.string().default(""),
  homeVideoLabel: z.string().default("Xem video"),
  homeAboutEyebrow: z.string().default(""),
  homeAboutTitle: z.string().default(""),
  homeAboutIntro: z.string().default(""),
  homeAboutBody: z.string().default(""),
  homeAboutPointsJson: z.string().default("[]"),
  homeAboutImageUrl: z.string().default(""),
  homeAboutExperienceLabel: z.string().default(""),
  homeAboutExperienceYears: z.string().default(""),
  homeCalculatorConfigJson: z.string().default("{}"),
  homeStatsJson: z.string().default("[]"),
  homeTestimonialsJson: z.string().default("[]"),
  homeFaqJson: z.string().default("[]"),
  homeProcessJson: z.string().default("[]"),
  categoryPagesJson: z.string().default("{}"),
  homeSectionMetaJson: z.string().default("{}"),
  homeCtaJson: z.string().default("{}"),
  homeQuoteServicesJson: z.string().default("[]"),
  homeContactJson: z.string().default("{}"),
  topBarSlogan: z.string().default("Tận tâm — Uy tín — Chất lượng"),
  gaTrackingId: z.string().default(""),
  gscVerification: z.string().default(""),
  googleMapsUrl: z.string().default(""),
  googleMapEmbed: z.string().default(""),
  navMenuJson: z.string().default("[]"),
  pageBannersJson: z.string().default("{}"),
  homeFeaturedPostsJson: z.string().default("{}"),
  opengraphImageUrl: z.string().default(""),
});

const router: IRouter = Router();

async function getOrCreate() {
  const [row] = await db
    .select()
    .from(siteSettingsTable)
    .where(eq(siteSettingsTable.id, 1))
    .limit(1);
  if (row) return row;
  const [created] = await db.insert(siteSettingsTable).values({ id: 1 }).returning();
  return created;
}

const HCM_OFFICE = "21 Đường 9B, KDC Gia Hoà, P. Phước Long, TP.HCM";
const DAK_LAK_OFFICE = "Xuân Thạnh 2, Tây Hòa, Đắk Lắk";
const TAX_CODE = "0317734955";
const CONTACT_EMAIL = "ctyxaydungsaokhue@gmail.com";
const MAPS_URL =
  "https://maps.google.com/?q=21%20%C4%90%C6%B0%E1%BB%9Dng%209B%2C%20KDC%20Gia%20Ho%C3%A0%2C%20P.%20Ph%C6%B0%E1%BB%9Bc%20Long%2C%20TP.HCM";
const MAP_EMBED =
  '<iframe src="https://maps.google.com/maps?q=21%20%C4%90%C6%B0%E1%BB%9Dng%209B%2C%20KDC%20Gia%20Ho%C3%A0%2C%20P.%20Ph%C6%B0%E1%BB%9Bc%20Long%2C%20TP.HCM&z=16&output=embed" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';

function normalizeOfficeAddress(value: string | null | undefined, branch: "hcm" | "daklak"): string {
  const raw = (value ?? "").replace(/\s+/g, " ").trim();
  if (branch === "hcm") {
    if (!raw || /245\/[58]\s*Bình Lợi|245\/[58]\s*Binh Loi|Vạn Phúc|Van Phuc/i.test(raw)) return HCM_OFFICE;
    return raw;
  }
  if (
    !raw ||
    (!/Đắk Lắk|Dak Lak/i.test(raw) &&
      /TP\.?\s*HCM|Hồ Chí Minh|Ho Chi Minh|Phước Long|Phuoc Long|Gia Hoà|Gia Hoa|Đường 9B|Duong 9B|Bình Lợi|Binh Loi|Vạn Phúc|Van Phuc/i.test(
        raw,
      ))
  ) {
    return DAK_LAK_OFFICE;
  }
  return raw;
}

function normalizeContactEmail(value: string | null | undefined): string {
  const raw = (value ?? "").trim().toLowerCase();
  if (!raw || raw === "kientrucsaokhue@gmail.com" || raw === "ctxaydungsaokhue@gmail.com") return CONTACT_EMAIL;
  return (value ?? "").trim();
}

function normalizeMapsUrl(value: string | null | undefined): string {
  const raw = (value ?? "").trim();
  if (!raw || raw.includes("XcU4ACAs2tM159TGA")) return MAPS_URL;
  return raw;
}

function normalizeMapEmbed(value: string | null | undefined): string {
  const raw = (value ?? "").trim();
  if (!raw || /Vạn Phúc|Van Phuc|XcU4ACAs2tM159TGA/i.test(raw)) return MAP_EMBED;
  return raw;
}

router.get("/site-settings", async (_req, res) => {
  try {
    const row = await getOrCreate();
    res.json({
      ...row,
      taxCode: row.taxCode?.trim() || TAX_CODE,
      email: normalizeContactEmail(row.email),
      address1: normalizeOfficeAddress(row.address1, "hcm"),
      address2: normalizeOfficeAddress(row.address2, "daklak"),
      googleMapsUrl: normalizeMapsUrl(row.googleMapsUrl),
      googleMapEmbed: normalizeMapEmbed(row.googleMapEmbed),
    });
  } catch (err) {
    console.error("[site-settings] get failed", err);
    res.status(503).json({ error: "Database unavailable. Check DATABASE_URL / Supabase connection." });
  }
});

router.put("/site-settings", async (req: Request, res: Response) => {
  if (!req.isAuthenticated() || !isAdmin(req.user)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const parsed = SettingsInput.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  await getOrCreate();
  const [row] = await db
    .update(siteSettingsTable)
    .set(parsed.data)
    .where(eq(siteSettingsTable.id, 1))
    .returning();
  res.json(row);
});

export { router as siteSettingsRouter };
