import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import { withRegionalCache } from "@opennextjs/cloudflare/overrides/incremental-cache/regional-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

// Without these overrides the Worker cannot read the pages Next.js prerenders at build time,
// so every request re-renders on Cloudflare and burns CPU (Error 1102 on the Free plan).
//  - R2 bucket (NEXT_INC_CACHE_R2_BUCKET) holds prerendered/ISR pages; `cf:deploy` uploads them.
//  - Regional cache keeps hot pages in the data centre for up to 30 minutes.
//  - Memory queue lets `revalidate = 60` pages refresh in the background (needs WORKER_SELF_REFERENCE).
//  - Cache interception answers cached pages before the Next.js server even starts.
export default defineCloudflareConfig({
  incrementalCache: withRegionalCache(r2IncrementalCache, { mode: "long-lived" }),
  queue: memoryQueue,
  enableCacheInterception: true,
});
