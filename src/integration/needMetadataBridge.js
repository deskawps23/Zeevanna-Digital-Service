import { zeevannaBridge } from "./zeevannaBridge";

export async function kirimKebutuhanKeBridge({
  user,
  profile,
  metadataKebutuhan,
  paymentMethod = "tunai",
  grossAmount = 0,
}) {
  return await zeevannaBridge({
    user,
    roleContext: profile?.role || "pelanggan",
    entityId:
      metadataKebutuhan?.actor_entity_id ||
      profile?.entity_id ||
      user?.uid ||
      user?.email ||
      "pel-guest",
    recordId: metadataKebutuhan?.record_id,
    zone: "pandeglang-z1",
    kecamatan: metadataKebutuhan?.kecamatan || profile?.kecamatan || "",
    servicePillar: metadataKebutuhan?.service_pillar || null,
    subService: metadataKebutuhan?.sub_service || null,
    subSubService: metadataKebutuhan?.sub_sub_service || null,
    needNote: metadataKebutuhan?.raw_need_note || profile?.kebutuhan || "",
    actorName: profile?.nama || profile?.displayName || "",
    actorPhone: profile?.kontak || profile?.phone || "",
    paymentMethod,
    grossAmount,
    status: "active",
  });
}
