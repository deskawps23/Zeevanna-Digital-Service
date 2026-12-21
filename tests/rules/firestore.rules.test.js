import fs from 'node:fs';
import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  collection,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';

const PROJECT_ID = 'demo-zeevanna-role-tests';
const rules = fs.readFileSync(new URL('../../firestore.rules', import.meta.url), 'utf8');
let testEnv;

const userProfile = (role, extra = {}) => ({
  role,
  displayName: role,
  email: `${role}@example.test`,
  phone: '0000000000',
  accountStatus: 'active',
  createdAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
  partnerType: role === 'partner' ? 'courier' : null,
  verificationStatus: role === 'partner' ? 'verified' : null,
  operatingDistrict: role === 'partner' ? 'central' : null,
  vehicleSummary: role === 'partner' ? 'bike' : null,
  ...extra,
});

const task = (partnerUid = 'partner1', extra = {}) => ({
  customerUid: 'customer1',
  partnerUid,
  orderId: 'order1',
  conversationId: 'conversation-task',
  serviceType: 'setrika',
  status: 'assigned',
  pickup: { address: 'Pickup' },
  destination: { address: 'Destination' },
  ...extra,
});

const conversation = (participantIds, extra = {}) => ({
  type: 'task',
  participantIds,
  customerUid: 'customer1',
  partnerUid: 'partner1',
  taskId: 'task1',
  status: 'open',
  createdAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
  lastMessageAt: null,
  ...extra,
});

const dbFor = (uid, token = {}) => testEnv.authenticatedContext(uid, token).firestore();

before(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: { rules },
  });
});

afterEach(async () => {
  await testEnv.clearFirestore();
});

after(async () => {
  await testEnv.cleanup();
});

async function seed(data) {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    const db = context.firestore();
    for (const [path, value] of Object.entries(data)) {
      await setDoc(doc(db, path), value);
    }
  });
}

test('Super Admin retains existing broad access while ordinary users cannot escalate', async () => {
  await seed({
    'users/customer1': userProfile('customer'),
    'users/partner1': userProfile('partner'),
    'users/other': userProfile('customer'),
    'orders/order1': { customerUid: 'customer1' },
    'tasks/task1': task(),
    'conversations/conversation-task': conversation(['partner1']),
    'conversations/conversation-task/messages/message1': {
      senderUid: 'partner1', type: 'text', text: 'seed',
      createdAt: Timestamp.now(), readBy: [],
    },
    'partnerApplications/application1': { applicantUid: 'customer1' },
  });

  const admin = dbFor('admin1', { role: 'admin' });
  await assertSucceeds(getDoc(doc(admin, 'users/other')));
  await assertSucceeds(getDoc(doc(admin, 'orders/order1')));
  await assertSucceeds(getDoc(doc(admin, 'tasks/task1')));
  await assertSucceeds(getDoc(doc(admin, 'conversations/conversation-task')));
  await assertSucceeds(getDoc(doc(admin, 'conversations/conversation-task/messages/message1')));
  await assertSucceeds(getDoc(doc(admin, 'partnerApplications/application1')));

  await assertFails(updateDoc(doc(dbFor('customer1'), 'users/customer1'), { role: 'admin' }));
  await assertFails(updateDoc(doc(dbFor('partner1'), 'users/partner1'), { role: 'admin' }));
});

test('Customer can read only the customer-owned profile, order, and task', async () => {
  await seed({
    'users/customer1': userProfile('customer'),
    'users/customer2': userProfile('customer'),
    'orders/order1': { customerUid: 'customer1' },
    'orders/order2': { customerUid: 'customer2' },
    'tasks/task1': task('partner1', { customerUid: 'customer1' }),
    'tasks/task2': task('partner1', { customerUid: 'customer2' }),
  });

  const customer = dbFor('customer1');
  await assertSucceeds(getDoc(doc(customer, 'users/customer1')));
  await assertFails(getDoc(doc(customer, 'users/customer2')));
  await assertSucceeds(getDoc(doc(customer, 'orders/order1')));
  await assertFails(getDoc(doc(customer, 'orders/order2')));
  await assertSucceeds(getDoc(doc(customer, 'tasks/task1')));
  await assertFails(getDoc(doc(customer, 'tasks/task2')));
  await assertFails(updateDoc(doc(customer, 'users/customer1'), { role: 'partner' }));
});

test('Verified partner can read only assigned tasks', async () => {
  await seed({
    'users/partner1': userProfile('partner'),
    'tasks/task1': task('partner1'),
    'tasks/task2': task('partner2'),
  });

  const partner = dbFor('partner1');
  await assertSucceeds(getDoc(doc(partner, 'tasks/task1')));
  await assertFails(getDoc(doc(partner, 'tasks/task2')));
});

test('Partner cannot change assignment or operational task fields', async () => {
  await seed({ 'users/partner1': userProfile('partner'), 'tasks/task1': task() });

  await assertFails(updateDoc(doc(dbFor('partner1'), 'tasks/task1'), {
    customerUid: 'customer2',
    partnerUid: 'partner2',
    orderId: 'order2',
    conversationId: 'conversation-other',
    serviceType: 'jek',
    pickup: { address: 'Changed' },
    destination: { address: 'Changed' },
  }));
});

test('Partner follows the allowed setrika transition graph only', async () => {
  await seed({ 'users/partner1': userProfile('partner'), 'tasks/task1': task() });
  const partner = dbFor('partner1');
  const taskRef = doc(partner, 'tasks/task1');

  await assertFails(updateDoc(taskRef, { status: 'cancelled' }));
  for (const status of [
    'accepted', 'heading_to_pickup', 'picked_up', 'in_service',
    'heading_to_delivery', 'completed',
  ]) {
    await assertSucceeds(updateDoc(taskRef, { status }));
  }
  await assertFails(updateDoc(taskRef, { status: 'heading_to_delivery' }));
});

test('Conversation participants can read, but non-participants cannot', async () => {
  await seed({
    'users/customer1': userProfile('customer'),
    'users/customer2': userProfile('customer'),
    'users/partner1': userProfile('partner'),
    'tasks/task1': task(),
    'conversations/conversation-task': conversation(['customer1', 'partner1']),
  });

  await assertSucceeds(getDoc(doc(dbFor('customer1'), 'conversations/conversation-task')));
  await assertSucceeds(getDoc(doc(dbFor('partner1'), 'conversations/conversation-task')));
  await assertFails(getDoc(doc(dbFor('customer2'), 'conversations/conversation-task')));
});

test('Customer and partner messages must use auth.uid and cannot be system messages', async () => {
  await seed({
    'users/customer1': userProfile('customer'),
    'users/partner1': userProfile('partner'),
    'tasks/task1': task(),
    'conversations/conversation-task': conversation(['customer1', 'partner1']),
  });

  const customerMessage = doc(collection(dbFor('customer1'), 'conversations/conversation-task/messages'));
  await assertSucceeds(setDoc(customerMessage, {
    senderUid: 'customer1', type: 'text', text: 'hello',
    createdAt: serverTimestamp(), readBy: [],
  }));

  const forgedMessage = doc(collection(dbFor('customer1'), 'conversations/conversation-task/messages'));
  await assertFails(setDoc(forgedMessage, {
    senderUid: 'partner1', type: 'text', text: 'forged',
    createdAt: serverTimestamp(), readBy: [],
  }));

  const systemMessage = doc(collection(dbFor('partner1'), 'conversations/conversation-task/messages'));
  await assertFails(setDoc(systemMessage, {
    senderUid: 'partner1', type: 'system', text: 'not allowed',
    createdAt: serverTimestamp(), readBy: [],
  }));
});

test('Customer and partner cannot alter conversation participants', async () => {
  await seed({
    'users/customer1': userProfile('customer'),
    'users/partner1': userProfile('partner'),
    'tasks/task1': task(),
    'conversations/conversation-task': conversation(['customer1', 'partner1']),
  });

  await assertFails(updateDoc(doc(dbFor('customer1'), 'conversations/conversation-task'), {
    participantIds: ['customer1', 'partner1', 'customer2'],
  }));
  await assertFails(updateDoc(doc(dbFor('partner1'), 'conversations/conversation-task'), {
    participantIds: ['partner1'],
  }));
});
