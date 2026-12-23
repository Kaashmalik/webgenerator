import { siteWorker } from '@mtk/connect/cloudflare';
import { defineSiteFile, type SiteFile } from './config.ts';

/** The Worker of a client site. Its folder has a worker.ts of two lines that passes its config here. */
export const workerFor = (file: SiteFile) => siteWorker(defineSiteFile(file).site);
