import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 10 },
    { duration: '1m', target: 30 },
    { duration: '30s', target: 0 }
  ]
};

export default function () {
  const base = __ENV.BASE_URL || 'http://localhost:8088';
  check(http.get(`${base}/`), { '200 /': r => r.status === 200 });
  check(http.get(`${base}/payments?delay=${Math.floor(Math.random()*500)}`), { '200 /payments': r => r.status === 200 });
  if (Math.random() < 0.2) {
    http.get(`${base}/boom`);
  }
  sleep(1);
}
