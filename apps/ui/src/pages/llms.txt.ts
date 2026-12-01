import type { APIRoute } from 'astro';
import { buildLlmsTxt } from '@/features/catalog/catalog.llms';

export const GET: APIRoute = () =>
  new Response(buildLlmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
