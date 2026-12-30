import serverless from 'serverless-http';
import app from '../../server/index.js';

const serverlessHandler = serverless(app);

/**
 * Netlify Function entrypoint wrapping the Express API.
 * Normalizes `/.netlify/functions/api/*` paths back to `/api/*` so all
 * existing Express route mounts work identically on Netlify and Vercel.
 */
export const handler = async (event, context) => {
  const normalizedEvent = {
    ...event,
    path: event.path?.startsWith('/.netlify/functions/api')
      ? event.path.replace(/^\/\.netlify\/functions\/api/, '/api')
      : event.path
  };
  return serverlessHandler(normalizedEvent, context);
};
