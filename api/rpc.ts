import app from '../packages/web/src/api/index';

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const path = url.searchParams.get('rpcPath') ?? url.pathname.replace(/^\/api\/rpc\//, '');
    if (!/^[a-z]+(?:\/[a-z]+)?$/i.test(path)) return new Response('Not found', { status: 404 });
    url.pathname = `/api/rpc/${path}`;
    url.searchParams.delete('rpcPath');
    const result = await app.fetch(new Request(url, request));
    const response = new Response(result.body, result);
    response.headers.set('Cache-Control', 'no-store');
    return response;
  },
};
