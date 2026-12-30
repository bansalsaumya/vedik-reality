export default async (request, context) => {
  const response = await context.next();
  const url = new URL(request.url);
  if (url.hostname.endsWith('.netlify.app')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return response;
};

export const config = { path: '/*' };
