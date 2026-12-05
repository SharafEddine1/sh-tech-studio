import plugin from 'next-intl/plugin';
export default plugin()({
  ...(process.env.PAGES_BUILD === '1' ? {output:'export',trailingSlash:true,basePath:process.env.SITE_BASE_PATH} : {}),
  poweredByHeader: false,
  experimental: {turbopackPluginRuntimeStrategy: 'workerThreads'},
});