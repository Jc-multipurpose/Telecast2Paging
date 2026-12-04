// Sends a phone notification to the teacher whenever a student creates a request for them.
// REGION must match the location you chose for the Firestore database (Singapore = asia-southeast1).
const REGION = 'asia-southeast1';

const { setGlobalOptions } = require('firebase-functions/v2');
const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');
const { getMessaging } = require('firebase-admin/messaging');

setGlobalOptions({ region: REGION, maxInstances: 5 });
initializeApp();

exports.notifyTeacher = onDocumentCreated('requests/{id}', async event => {
  const r = event.data && event.data.data();
  if (!r) return;
  const ref = getFirestore().doc(`teacherTokens/${r.teacherId}`);
  const snap = await ref.get();
  const tokens = (snap.exists && snap.data().tokens) || [];
  if (!tokens.length) return;

  const body = r.type === 'page'
    ? `${r.student} is calling you to the faculty office.`
    : `Message from ${r.student}: ${String(r.message || '').slice(0, 100)}`;

  const res = await getMessaging().sendEachForMulticast({
    tokens,
    data: { title: 'Telecast', body, tag: event.params.id },
    webpush: { headers: { Urgency: 'high', TTL: '600' } },
  });

  // Forget phones that no longer exist (uninstalled, permission removed).
  const dead = [];
  res.responses.forEach((x, i) => {
    const code = (x.error && x.error.code) || '';
    if (!x.success && /not-registered|invalid-registration-token|invalid-argument/.test(code)) dead.push(tokens[i]);
  });
  if (dead.length) await ref.update({ tokens: FieldValue.arrayRemove(...dead) });
});
