import { connect } from 'cloudflare:sockets';
import * as crypto from 'node:crypto';
export default {
  async fetch(request, env) {
    const h = crypto.createHash('sha256').update('test').digest('hex');
    return new Response('sockets-ok ' + h.slice(0, 8), { headers: { 'content-type': 'text/plain' } });
  }
};
