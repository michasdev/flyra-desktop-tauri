import { from } from 'env-var'
const env = from(import.meta.env)
export const ENVIRONMENT = {
  BASE_API_URL: env.get('VITE_BASE_API_URL').required().asUrlString(),
  VERSION_TEXT: env.get('VITE_VERSION_TEXT').default("v1.0.0-gênesis").asString(),
  MAPTILER_KEY: env.get('VITE_MAPTILER_KEY').required().asString(),
  VIDEOSTREAM_URL: env.get('VITE_VIDEOSTREAM_URL').required().asString(),
  LOAD_BALANCER_URL: env.get('VITE_LOAD_BALANCER_API_URL').asString(),
}
