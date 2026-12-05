export const SHIPIT_API_URL = import.meta.env.SHIPIT_API_URL;
export const SHIPIT_PUBLIC_API_URL = import.meta.env.SHIPIT_PUBLIC_API_URL;
export const DEPLOYMENT_BRANCH = import.meta.env.DEPLOYMENT_BRANCH;

const configs = import.meta.glob('./configs/*.js', {
  eager: true,
  import: 'default',
});
const config = configs[`./configs/${DEPLOYMENT_BRANCH}.js`];

if (!config) {
  throw new Error(`Unknown deployment branch: ${DEPLOYMENT_BRANCH}`);
}

export default config;
