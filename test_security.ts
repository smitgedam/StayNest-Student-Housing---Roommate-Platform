import jwt from 'jsonwebtoken';

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

interface TestResult {
  suite: string;
  test: string;
  passed: boolean;
  error?: string;
}

const results: TestResult[] = [];

function record(suite: string, test: string, passed: boolean, error?: string) {
  results.push({ suite, test, passed, error });
  const icon = passed ? '✅ PASS' : '❌ FAIL';
  console.log(`${icon} [${suite}] ${test} ${error ? `(${error})` : ''}`);
}

async function runSecurityTests() {
  console.log('=== RUNNING SECURITY REGRESSION TEST SUITE ===\n');

  let studentToken = '';
  let ownerToken = '';
  let adminToken = '';

  // 1. Auth Logins
  try {
    const sRes = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'rahul@college.edu', password: 'password123' }),
    });
    const sData = await sRes.json() as any;
    studentToken = sData.token;
    record('Auth', 'Student Login', sRes.status === 200 && Boolean(studentToken));
  } catch (e: any) {
    record('Auth', 'Student Login', false, e.message);
  }

  try {
    const oRes = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'vikram@staynest.com', password: 'password123' }),
    });
    const oData = await oRes.json() as any;
    ownerToken = oData.token;
    record('Auth', 'Owner Login', oRes.status === 200 && Boolean(ownerToken));
  } catch (e: any) {
    record('Auth', 'Owner Login', false, e.message);
  }

  try {
    const aRes = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@staynest.com', password: 'password123' }),
    });
    const aData = await aRes.json() as any;
    adminToken = aData.token;
    record('Auth', 'Admin Login', aRes.status === 200 && Boolean(adminToken));
  } catch (e: any) {
    record('Auth', 'Admin Login', false, e.message);
  }

  // 2. JWT & Token Hardening
  try {
    const res = await fetch(`${BASE_URL}/api/maintenance`, {
      headers: { Authorization: 'Bearer forged-invalid-token-12345' },
    });
    record('JWT Hardening', 'Reject invalid / forged JWT token', res.status === 401);
  } catch (e: any) {
    record('JWT Hardening', 'Reject invalid / forged JWT token', false, e.message);
  }

  try {
    const noneToken = jwt.sign({ id: 'usr_student_1', role: 'student' }, '', { algorithm: 'none' as any });
    const res = await fetch(`${BASE_URL}/api/maintenance`, {
      headers: { Authorization: `Bearer ${noneToken}` },
    });
    record('JWT Hardening', 'Reject algorithm: none token (confusion attack)', res.status === 401);
  } catch (e: any) {
    record('JWT Hardening', 'Reject algorithm: none token (confusion attack)', false, e.message);
  }

  // 3. Privilege Escalation Prevention
  try {
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Hacker Admin',
        email: `hacker_${Date.now()}@evil.com`,
        password: 'password123',
        role: 'admin',
        phone: '9999999999',
      }),
    });
    record('Access Control', 'Guard: Disallow public admin self-registration', res.status === 403);
  } catch (e: any) {
    record('Access Control', 'Guard: Disallow public admin self-registration', false, e.message);
  }

  try {
    const res = await fetch(`${BASE_URL}/api/admin/verifications`, {
      headers: { Authorization: `Bearer ${studentToken}` },
    });
    record('Access Control', 'Guard: Student forbidden from admin routes', res.status === 403);
  } catch (e: any) {
    record('Access Control', 'Guard: Student forbidden from admin routes', false, e.message);
  }

  // 4. SSRF & Database Guard
  try {
    const res = await fetch(`${BASE_URL}/api/db/connect`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uri: 'http://169.254.169.254/latest/meta-data/' }),
    });
    record('Database Security', 'Reject invalid non-mongodb URI schemes (SSRF protection)', res.status === 400);
  } catch (e: any) {
    record('Database Security', 'Reject invalid non-mongodb URI schemes (SSRF protection)', false, e.message);
  }

  // 5. BOLA / IDOR Prevention in Maintenance
  try {
    // Student tries to patch a ticket that belongs to someone else
    const res = await fetch(`${BASE_URL}/api/maintenance/maint_fake_unauthorized_id/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify({ status: 'resolved' }),
    });
    record('BOLA Protection', 'Guard: Return 404/403 for unauthorized maintenance ticket', res.status === 404 || res.status === 403);
  } catch (e: any) {
    record('BOLA Protection', 'Guard: Return 404/403 for unauthorized maintenance ticket', false, e.message);
  }

  // 6. Expense Settlement Authorization
  try {
    const res = await fetch(`${BASE_URL}/api/expenses/exp_fake_id/settle`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify({ participantId: 'usr_other_person', settled: true }),
    });
    record('BOLA Protection', 'Guard: Reject unauthorized expense settlement on non-existent or foreign expense', res.status === 404 || res.status === 403);
  } catch (e: any) {
    record('BOLA Protection', 'Guard: Reject unauthorized expense settlement on non-existent or foreign expense', false, e.message);
  }

  // 7. Chat Security
  try {
    // Cannot send message to self
    const sUserRes = await fetch(`${BASE_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${studentToken}` },
    });
    const sUserData = await sUserRes.json() as any;
    const myId = sUserData.user?.id;

    const selfMsgRes = await fetch(`${BASE_URL}/api/chat/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify({
        recipientId: myId,
        text: 'Hello me',
      }),
    });
    record('Chat Security', 'Guard: Prevent self-messaging', selfMsgRes.status === 400);
  } catch (e: any) {
    record('Chat Security', 'Guard: Prevent self-messaging', false, e.message);
  }

  try {
    const nonExistMsgRes = await fetch(`${BASE_URL}/api/chat/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify({
        recipientId: 'usr_non_existent_random_id',
        text: 'Hello phantom',
      }),
    });
    record('Chat Security', 'Guard: Reject message to non-existent user', nonExistMsgRes.status === 404);
  } catch (e: any) {
    record('Chat Security', 'Guard: Reject message to non-existent user', false, e.message);
  }

  // 8. Mess Security
  try {
    const res = await fetch(`${BASE_URL}/api/mess/fake_mess_provider_id/vote`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify({ mealType: 'lunch', vote: 'up' }),
    });
    record('Input Validation', 'Guard: Reject vote for non-existent mess provider', res.status === 404);
  } catch (e: any) {
    record('Input Validation', 'Guard: Reject vote for non-existent mess provider', false, e.message);
  }

  // 9. Security Headers
  try {
    const hRes = await fetch(`${BASE_URL}/api/health`);
    const nosniff = hRes.headers.get('x-content-type-options');
    const xss = hRes.headers.get('x-xss-protection');
    const poweredBy = hRes.headers.get('x-powered-by');

    record('Security Headers', 'Header: X-Content-Type-Options: nosniff present', nosniff === 'nosniff');
    record('Security Headers', 'Header: X-XSS-Protection enabled', Boolean(xss && xss.includes('1')));
    record('Security Headers', 'Header: X-Powered-By is hidden/omitted', poweredBy === null);
  } catch (e: any) {
    record('Security Headers', 'Security header verification', false, e.message);
  }

  // 10. Rate Limiting Headers
  try {
    const rlRes = await fetch(`${BASE_URL}/api/health`);
    const limitHeader = rlRes.headers.get('x-ratelimit-limit');
    record('Rate Limiting', 'Headers: X-RateLimit-Limit active on API endpoints', Boolean(limitHeader));
  } catch (e: any) {
    record('Rate Limiting', 'Rate limiting headers active', false, e.message);
  }

  // Summary
  const total = results.length;
  const passed = results.filter(r => r.passed).length;
  const failed = results.filter(r => !r.passed).length;

  console.log('\n=== SECURITY TEST SUITE SUMMARY ===');
  console.log(`TOTAL TESTS: ${total} | PASSED: ${passed} | FAILED: ${failed}`);

  if (failed > 0) {
    console.error('❌ Some security tests failed.');
    process.exit(1);
  } else {
    console.log('✅ ALL SECURITY TESTS PASSED!');
    process.exit(0);
  }
}

runSecurityTests();
