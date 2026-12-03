import { CHAT_CONTEXTS, TASK_STATUSES } from "../services/roleProfile.js";

export const FIRESTORE_SCHEMA = Object.freeze({
  users: { document: "users/{uid}", fields: ["role", "displayName", "email", "phone", "accountStatus", "createdAt", "updatedAt", "partnerType", "verificationStatus", "operatingDistrict", "vehicleSummary"] },
  partnerApplications: { document: "partnerApplications/{applicationId}", fields: ["applicantUid", "fullName", "phone", "email", "operatingDistrict", "partnerType", "vehicle", "experienceNotes", "consentAccepted", "status", "submittedAt", "reviewedAt", "reviewedBy"] },
  orders: { document: "orders/{orderId}", owner: "customerUid" },
  tasks: { document: "tasks/{taskId}", fields: ["customerUid", "partnerUid", "orderId", "serviceType", "status", "conversationId"], statuses: TASK_STATUSES },
  conversations: { document: "conversations/{conversationId}", contexts: CHAT_CONTEXTS, participantField: "participantIds" },
  messages: { document: "conversations/{conversationId}/messages/{messageId}", sender: "senderUid", maxTextLength: 2000 },
  notifications: { document: "notifications/{notificationId}", owner: "ownerUid" },
});
