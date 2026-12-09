import { connect } from 'cloudflare:sockets';
export default {
  async fetch(request, env) {
    return new Response('sockets-only-ok', { headers: { 'content-type': 'text/plain' } });
  }
};
