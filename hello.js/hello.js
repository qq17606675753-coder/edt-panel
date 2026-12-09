export default {
  async fetch(request, env) {
    return new Response('hello edt-panel', { headers: { 'content-type': 'text/plain' } });
  }
};
