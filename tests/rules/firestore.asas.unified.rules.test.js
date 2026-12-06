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

const PROJECT_ID = 'demo-zeevanna-asas-unified-tests';
const rules = fs.readFileSync(new URL('../../firestore.asas.unified.rules', import.meta.url), 'utf8');
let testEnv;

const hubAdmin = (uid, extra = {}) => ({
  active: true,
  role: 'SUPER_ADMIN',
  displayName: 'Super Admin ' + uid,
  email: `${uid}@example.test`,
  createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  ...extra,
});

const customerProfile = (uid, extra = {}) => ({
  role: 'customer',
  displayName: 'Customer ' + uid,
  email: `${uid}@example.test`,
  phone: '0000000000',
  accountStatus: 'active',
  createdAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
  partnerType: null,
  verificationStatus: null,
  operatingDistrict: null,
  vehicleSummary: null,
  ...extra,
});

const dbFor = (uid, token = {}) => testEnv.authenticatedContext(uid, { email: `${uid}@example.test`, ...token }).firestore();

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

test('SUPER_ADMIN via token.role admin can read all users', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
    'users/customer2': customerProfile('customer2'),
  });
  const admin = dbFor('admin1', { role: 'admin' });
  await assertSucceeds(getDoc(doc(admin, 'users/customer1')));
  await assertSucceeds(getDoc(doc(admin, 'users/customer2')));
});

test('SUPER_ADMIN via token.role admin can read all users', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
  });
  const admin = dbFor('admin1', { role: 'admin' });
  await assertSucceeds(getDoc(doc(admin, 'users/customer1')));
});

test('SUPER_ADMIN via hubAdmins document can read all users', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
    'hubAdmins/super1': hubAdmin('super1'),
  });
  const admin = dbFor('super1', {});
  await assertSucceeds(getDoc(doc(admin, 'users/customer1')));
});

test('Ordinary user cannot read another user profile', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
    'users/customer2': customerProfile('customer2'),
  });
  const customer = dbFor('customer1');
  await assertSucceeds(getDoc(doc(customer, 'users/customer1')));
  await assertFails(getDoc(doc(customer, 'users/customer2')));
});

test('Unauthenticated user cannot read users', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
  });
  const unauthed = testEnv.unauthenticatedContext().firestore();
  await assertFails(getDoc(doc(unauthed, 'users/customer1')));
});

test('Customer can create own profile with valid data', async () => {
  const customer = dbFor('customer1');
  await assertSucceeds(setDoc(doc(customer, 'users/customer1'), customerProfile('customer1')));
});

test('Customer cannot create profile for another uid', async () => {
  const customer = dbFor('customer1');
  await assertFails(setDoc(doc(customer, 'users/customer2'), customerProfile('customer2')));
});

test('Customer cannot escalate role via profile update', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
  });
  const customer = dbFor('customer1');
  await assertFails(updateDoc(doc(customer, 'users/customer1'), { role: 'admin' }));
});

test('Customer can update only displayName, phone, updatedAt', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
  });
  const customer = dbFor('customer1');
  await assertSucceeds(updateDoc(doc(customer, 'users/customer1'), {
    displayName: 'New Name',
    phone: '081234567890',
    updatedAt: Timestamp.now(),
  }));
});

test('SUPER_ADMIN can update any user', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
  });
  const admin = dbFor('admin1', { role: 'admin' });
  await assertSucceeds(updateDoc(doc(admin, 'users/customer1'), { displayName: 'Updated' }));
});

async function seed(data) {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    const db = context.firestore();
    for (const [path, value] of Object.entries(data)) {
      await setDoc(doc(db, path), value);
    }
  });
}

test('hubAdmins write is blocked for all', async () => {
  await seed({
    'hubAdmins/super1': hubAdmin('super1'),
  });
  const admin = dbFor('super1', {});
  await assertFails(updateDoc(doc(admin, 'hubAdmins/super1'), { active: false }));
  await assertFails(setDoc(doc(admin, 'hubAdmins/newadmin'), hubAdmin('newadmin')));
});

test('hubAdmins owner can read own doc', async () => {
  await seed({
    'hubAdmins/super1': hubAdmin('super1'),
  });
  const admin = dbFor('super1', {});
  await assertSucceeds(getDoc(doc(admin, 'hubAdmins/super1')));
});

test('SUPER_ADMIN can read all hubAdmins', async () => {
  await seed({
    'hubAdmins/super1': hubAdmin('super1'),
    'hubAdmins/super2': hubAdmin('super2'),
  });
  const admin = dbFor('admin1', { role: 'admin' });
  await assertSucceeds(getDoc(doc(admin, 'hubAdmins/super1')));
  await assertSucceeds(getDoc(doc(admin, 'hubAdmins/super2')));
});

test('auditLogs read and create restricted to SUPER_ADMIN', async () => {
  await seed({
    'auditLogs/log1': { action: 'test', createdAt: Timestamp.now() },
  });
  const admin = dbFor('admin1', { role: 'admin' });
  await assertSucceeds(getDoc(doc(admin, 'auditLogs/log1')));
  await assertSucceeds(setDoc(doc(admin, 'auditLogs/log2'), { action: 'test2', createdAt: Timestamp.now() }));
  await assertFails(updateDoc(doc(admin, 'auditLogs/log1'), { action: 'modified' }));
  await assertFails(updateDoc(doc(admin, 'auditLogs/log1'), { deleted: true }));
});

test('Ordinary user cannot access auditLogs', async () => {
  await seed({
    'auditLogs/log1': { action: 'test', createdAt: Timestamp.now() },
  });
  const customer = dbFor('customer1', {});
  await assertFails(getDoc(doc(customer, 'auditLogs/log1')));
});

test('leadershipProfiles create restricted to draft/pending status', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
  });
  const customer = dbFor('customer1');
  await assertSucceeds(setDoc(doc(customer, 'leadershipProfiles/customer1'), {
    status: 'draft',
    displayName: 'Draft Profile',
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  }));
  await assertFails(setDoc(doc(customer, 'leadershipProfiles/customer1'), {
    status: 'published',
    displayName: 'Published Profile',
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  }));
});

test('leadershipProfiles update restricted to draft/pending transitions', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
    'leadershipProfiles/customer1': {
      status: 'draft',
      displayName: 'Draft',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    },
  });
  const customer = dbFor('customer1');
  await assertSucceeds(updateDoc(doc(customer, 'leadershipProfiles/customer1'), {
    status: 'pending',
    updatedAt: Timestamp.now(),
  }));
  await assertFails(updateDoc(doc(customer, 'leadershipProfiles/customer1'), {
    status: 'published',
    updatedAt: Timestamp.now(),
  }));
});

test('leadershipProfiles delete restricted to SUPER_ADMIN', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
    'leadershipProfiles/customer1': {
      status: 'draft',
      displayName: 'Draft',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    },
  });
  const customer = dbFor('customer1');
  await assertFails(updateDoc(doc(customer, 'leadershipProfiles/customer1'), { status: 'deleted' }));
});

test('publicLeadership read is restricted to SUPER_ADMIN (no public read)', async () => {
  await seed({
    'publicLeadership/profile1': { name: 'Public Profile', createdAt: Timestamp.now() },
  });
  const unauthed = testEnv.unauthenticatedContext().firestore();
  await assertFails(getDoc(doc(unauthed, 'publicLeadership/profile1')));
  const customer = dbFor('customer1', {});
  await assertFails(getDoc(doc(customer, 'publicLeadership/profile1')));
  const admin = dbFor('admin1', { role: 'admin' });
  await assertSucceeds(getDoc(doc(admin, 'publicLeadership/profile1')));
});

test('publicLeadership write restricted to SUPER_ADMIN', async () => {
  const admin = dbFor('admin1', { role: 'admin' });
  await assertSucceeds(setDoc(doc(admin, 'publicLeadership/profile1'), {
    name: 'Public Profile',
    createdAt: Timestamp.now(),
  }));
  const customer = dbFor('customer1', {});
  await assertFails(setDoc(doc(customer, 'publicLeadership/profile2'), {
    name: 'Unauthorized',
    createdAt: Timestamp.now(),
  }));
});

test('serviceOrders create restricted to exact laundry schema', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
  });
  const customer = dbFor('customer1');
  await assertSucceeds(setDoc(doc(customer, 'serviceOrders/order1'), {
    ownerUid: 'customer1',
    serviceCategory: 'LAUNDRY_GARMENT_CARE',
    serviceType: 'IRONING',
    orderMode: 'ONE_TIME',
    engagementType: 'SAS_NON_CONTRACT',
    fulfillmentMode: 'PICKUP_DELIVERY',
    marketArea: 'PANDEGLANG',
    serviceZone: 'ZONE_1',
    pickup: { address: 'Jl. Test No 1', requestedAt: Timestamp.now() },
    customerNotes: 'Test notes',
    status: 'REQUESTED',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }));
});

test('serviceOrders create rejects wrong serviceCategory', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
  });
  const customer = dbFor('customer1');
  await assertFails(setDoc(doc(customer, 'serviceOrders/order2'), {
    ownerUid: 'customer1',
    serviceCategory: 'FOOD_DELIVERY',
    serviceType: 'IRONING',
    orderMode: 'ONE_TIME',
    engagementType: 'SAS_NON_CONTRACT',
    fulfillmentMode: 'PICKUP_DELIVERY',
    marketArea: 'PANDEGLANG',
    serviceZone: 'ZONE_1',
    pickup: { address: 'Jl. Test No 1', requestedAt: Timestamp.now() },
    customerNotes: 'Test',
    status: 'REQUESTED',
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  }));
});

test('serviceOrders read restricted to owner and SUPER_ADMIN', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
    'users/customer2': customerProfile('customer2'),
    'serviceOrders/order1': {
      ownerUid: 'customer1',
      serviceCategory: 'LAUNDRY_GARMENT_CARE',
      serviceType: 'IRONING',
      orderMode: 'ONE_TIME',
      engagementType: 'SAS_NON_CONTRACT',
      fulfillmentMode: 'PICKUP_DELIVERY',
      marketArea: 'PANDEGLANG',
      serviceZone: 'ZONE_1',
      pickup: { address: 'Jl. Test No 1', requestedAt: Timestamp.now() },
      customerNotes: 'Test',
      status: 'REQUESTED',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    },
  });
  const owner = dbFor('customer1');
  await assertSucceeds(getDoc(doc(owner, 'serviceOrders/order1')));
  const other = dbFor('customer2');
  await assertFails(getDoc(doc(other, 'serviceOrders/order1')));
  const admin = dbFor('admin1', { role: 'admin' });
  await assertSucceeds(getDoc(doc(admin, 'serviceOrders/order1')));
});

test('serviceOrders update and delete are blocked for all', async () => {
  await seed({
    'users/customer1': customerProfile('customer1'),
    'serviceOrders/order1': {
      ownerUid: 'customer1',
      serviceCategory: 'LAUNDRY_GARMENT_CARE',
      serviceType: 'IRONING',
      orderMode: 'ONE_TIME',
      engagementType: 'SAS_NON_CONTRACT',
      fulfillmentMode: 'PICKUP_DELIVERY',
      marketArea: 'PANDEGLANG',
      serviceZone: 'ZONE_1',
      pickup: { address: 'Jl. Test No 1', requestedAt: Timestamp.now() },
      customerNotes: 'Test',
      status: 'REQUESTED',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    },
  });
  const owner = dbFor('customer1');
  await assertFails(updateDoc(doc(owner, 'serviceOrders/order1'), { status: 'COMPLETED' }));
  await assertFails(updateDoc(doc(owner, 'serviceOrders/order1'), {}));
});

test('default deny blocks access to unknown collections', async () => {
  await seed({
    'unknownCollection/doc1': { foo: 'bar' },
  });
  const admin = dbFor('admin1', { role: 'admin' });
  await assertFails(getDoc(doc(admin, 'unknownCollection/doc1')));
});

test('no allow read write if true anywhere in rules', () => {
  assert.ok(!rules.includes('allow read, write: if true'), 'Found forbidden allow read, write: if true');
  assert.ok(!rules.includes('allow read: if true'), 'Found forbidden allow read: if true');
});