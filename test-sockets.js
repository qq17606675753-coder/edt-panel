import { connect } from 'cloudflare:sockets';
export default {
  async fetch(request, env) {
    return new Response('sockets-git-ok', { headers: {'content-type':'text/plain'}});
  }
};
