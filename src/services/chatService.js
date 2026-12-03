import { CHAT_CONTEXTS, CHAT_CONVERSATION_STATUSES, CHAT_MESSAGE_TYPES, CHAT_SCHEMA } from "./chatSchema.js";

// Contract-only service. Firestore reads/writes intentionally remain disabled until
// restrictive rules and trusted authorization are implemented and reviewed.
export const CHAT_SERVICE_ENABLED = false;
export const CHAT_SERVICE_UNAVAILABLE = "Chat belum diaktifkan; backend dan aturan akses belum siap.";

export const CHAT_SERVICE_CONTRACT = Object.freeze({
  collections: CHAT_SCHEMA,
  conversationTypes: CHAT_CONTEXTS,
  conversationStatuses: CHAT_CONVERSATION_STATUSES,
  messageTypes: CHAT_MESSAGE_TYPES,
  methods: Object.freeze([
    "listMyConversations(authenticatedUser)",
    "listConversationMessages(authenticatedUser, conversationId)",
    "sendTextMessage(authenticatedUser, conversationId, text)",
  ]),
  security: Object.freeze([
    "Derive the actor UID from the verified authentication context; never accept senderUid or senderRole from the client.",
    "Resolve participants from trusted order/task records; never let a customer or partner add participants.",
    "Authorize task conversations only for the assigned partner UID.",
    "Reject client-created system messages and unrestricted user search.",
  ]),
});

const unavailable = () => Promise.resolve({ ok: false, reason: CHAT_SERVICE_UNAVAILABLE });

// These are deliberately inert interface placeholders. No Firestore SDK or network
// operation is imported or called from this module.
export const chatService = Object.freeze({
  listMyConversations: unavailable,
  listConversationMessages: unavailable,
  sendTextMessage: unavailable,
});
