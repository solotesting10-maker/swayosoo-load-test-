import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 20 },  // ramp-up to 20 VUs
    { duration: '3m', target: 20 },  // steady state
    { duration: '1m', target: 0 },   // ramp-down
  ],
  thresholds: {
    http_req_failed:   ['rate<0.01'],          // error rate must stay below 1%
    http_req_duration: ['p(95)<2000'],         // 95th percentile under 2 s
    http_req_duration: ['p(99)<4000'],         // 99th percentile under 4 s
  },
};

const BASE_URL = __ENV.TARGET_URL || 'https://swayosoo.com';

export default function () {
  // --- Homepage ---
  const homeRes = http.get(`${BASE_URL}/`, {
    tags: { name: 'homepage' },
  });

  check(homeRes, {
    'homepage status is 200':        (r) => r.status === 200,
    'homepage body is not empty':    (r) => r.body && r.body.length > 0,
    'homepage response time < 2s':   (r) => r.timings.duration < 2000,
  });

  sleep(Math.random() * 2 + 1); // think time 1–3 s
}