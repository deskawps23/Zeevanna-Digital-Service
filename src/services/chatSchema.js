export const CHAT_CONTEXTS = Object.freeze(["support", "order", "task"]);
export const CHAT_CONVERSATION_STATUSES = Object.freeze(["open", "closed"]);
export const CHAT_MESSAGE_TYPES = Object.freeze(["text", "system"]);

/**
 * @typedef {Object} ConversationRecord
 * @property {"support"|"order"|"task"} type
 * @property {string[]} participantIds
 * @property {string=} customerUid
 * @property {string=} partnerUid
 * @property {string=} orderId
 * @property {string=} taskId
 * @property {"open"|"closed"} status
 * @property {unknown} createdAt Firestore Timestamp when a future backend is enabled.
 * @property {unknown} updatedAt Firestore Timestamp when a future backend is enabled.
 * @property {unknown|null} lastMessageAt Firestore Timestamp or null before a message exists.
 */

/**
 * @typedef {Object} ConversationMessageRecord
 * @property {string} senderUid
 * @property {"text"|"system"} type
 * @property {string} text
 * @property {unknown} createdAt Firestore Timestamp when a future backend is enabled.
 * @property {string[]} readBy UID list maintained by trusted backend logic.
 */

export const CHAT_SCHEMA = Object.freeze({
  conversations: Object.freeze({
    path: "conversations/{conversationId}",
    fields: Object.freeze([
      "type", "participantIds", "customerUid", "partnerUid", "orderId", "taskId",
      "status", "createdAt", "updatedAt", "lastMessageAt",
    ]),
    optionalFields: Object.freeze(["customerUid", "partnerUid", "orderId", "taskId"]),
  }),
  messages: Object.freeze({
    path: "conversations/{conversationId}/messages/{messageId}",
    fields: Object.freeze(["senderUid", "type", "text", "createdAt", "readBy"]),
  }),
});

/**
 * Structural validation only; this does not authorize users or access Firestore.
 * Authorization must be enforced by trusted backend code and Firestore Rules.
 * @param {unknown} value
 * @returns {value is ConversationRecord}
 */
export function isConversationRecord(value) {
  return Boolean(
    value && typeof value === "object" &&
    CHAT_CONTEXTS.includes(value.type) &&
    Array.isArray(value.participantIds) &&
    value.participantIds.every((uid) => typeof uid === "string" && uid.length > 0) &&
    CHAT_CONVERSATION_STATUSES.includes(value.status) &&
    "createdAt" in value && "updatedAt" in value && "lastMessageAt" in value
  );
}

/**
 * Structural validation only; caller must separately ensure senderUid is auth.uid.
 * System messages must only be created by trusted backend/admin code.
 * @param {unknown} value
 * @returns {value is ConversationMessageRecord}
 */
export function isConversationMessageRecord(value) {
  return Boolean(
    value && typeof value === "object" &&
    typeof value.senderUid === "string" && value.senderUid.length > 0 &&
    CHAT_MESSAGE_TYPES.includes(value.type) &&
    typeof value.text === "string" && value.text.length <= 2000 &&
    "createdAt" in value &&
    Array.isArray(value.readBy) &&
    value.readBy.every((uid) => typeof uid === "string" && uid.length > 0)
  );
}

/**
 * Describe the required authorization policy for future trusted implementations.
 * This is documentation, not an authorization check.
 */
export const CHAT_AUTHORIZATION_POLICY = Object.freeze([
  "Customers may access only conversations whose customerUid equals auth.uid.",
  "Partners may access task conversations only when the referenced task is assigned to auth.uid.",
  "Clients may not add or modify participantIds; participants come from trusted order/task context.",
  "Message senderUid must be derived from auth.uid, never accepted from an untrusted client payload.",
  "Do not trust senderRole supplied by a client.",
  "System messages may only be created by trusted backend/admin code.",
  "Do not provide user search or arbitrary user-to-user conversations.",
]);
