import { kirimKebutuhanKeBridge } from "./needMetadataBridge";

export function buildProfileRoomContext(profile, user) {
  return {
    entityId: profile?.uid || profile?.entity_id || user?.uid || user?.email || "pel-guest",
    role: (profile?.role || "customer").toLowerCase(),
    accountStatus: (profile?.accountStatus || "active").toLowerCase(),
    displayName: profile?.displayName || profile?.nama || user?.displayName || "",
    phone: profile?.phone || profile?.kontak || "",
    operatingDistrict: profile?.operatingDistrict || profile?.kecamatan || "",
    partnerType: profile?.partnerType || null,
    vehicleSummary: profile?.vehicleSummary || null,
  };
}

export async function syncProfileAndNeedToBridge({
  user,
  profileResult,
  metadataKebutuhan,
  paymentMethod = "tunai",
  grossAmount = 0,
}) {
  const ctx = buildProfileRoomContext(profileResult?.profile, user);

  const notifItem = profileResult?.ok
    ? {
        id: `notif-profil-${Date.now()}`,
        room: "notif",
        title: "Profil tersimpan",
        detail: `Wilayah: ${ctx.operatingDistrict || "Belum tersedia"} • Status: ${ctx.accountStatus}`,
        status: ctx.accountStatus,
      }
    : {
        id: `notif-profil-warn-${Date.now()}`,
        room: "notif",
        title: "Profil menunggu verifikasi",
        detail: "Akses profil masih terbatas atau belum tersedia.",
        status: profileResult?.state || "unavailable",
      };

  let bridgeResult = null;
  if (metadataKebutuhan) {
    bridgeResult = await kirimKebutuhanKeBridge({
      user,
      profile: {
        ...profileResult?.profile,
        role: ctx.role,
        entity_id: ctx.entityId,
        kecamatan: ctx.operatingDistrict,
        nama: ctx.displayName,
        kontak: ctx.phone,
      },
      metadataKebutuhan: {
        ...metadataKebutuhan,
        kecamatan: metadataKebutuhan?.kecamatan || ctx.operatingDistrict,
      },
      paymentMethod,
      grossAmount,
    });
  }

  return { ctx, notifItem, bridgeResult };
}
