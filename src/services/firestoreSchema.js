import { CHAT_CONTEXTS, TASK_STATUSES } from "../services/roleProfile.js";
import { CHAT_CONVERSATION_STATUSES, CHAT_MESSAGE_TYPES, CHAT_SCHEMA } from "./chatSchema.js";

export const FIRESTORE_SCHEMA = Object.freeze({
  users: { document: "users/{uid}", fields: ["role", "displayName", "email", "phone", "accountStatus", "createdAt", "updatedAt", "partnerType", "verificationStatus", "operatingDistrict", "vehicleSummary"] },
  partnerApplications: { document: "partnerApplications/{applicationId}", fields: ["applicantUid", "fullName", "phone", "email", "operatingDistrict", "partnerType", "vehicle", "experienceNotes", "createdAt", "status"] },
  orders: { document: "orders/{orderId}", owner: "customerUid" },
  tasks: { document: "tasks/{taskId}", fields: ["customerUid", "partnerUid", "orderId", "serviceType", "status", "conversationId"], statuses: TASK_STATUSES },
  conversations: { ...CHAT_SCHEMA.conversations, contexts: CHAT_CONTEXTS, statuses: CHAT_CONVERSATION_STATUSES, participantField: "participantIds" },
  messages: { ...CHAT_SCHEMA.messages, types: CHAT_MESSAGE_TYPES, sender: "senderUid", maxTextLength: 2000 },
  notifications: { document: "notifications/{notificationId}", owner: "ownerUid" },
});
