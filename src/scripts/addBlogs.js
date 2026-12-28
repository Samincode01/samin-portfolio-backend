import { connectDB, disconnectDB } from "../config/db.js";
import { Blog } from "../models/Blog.js";

const newBlogs = [
  {
    title: "Integrating Practical AI & LLM Workflows into Full-Stack Web Apps",
    slug: "integrating-practical-ai-llm-workflows-into-full-stack-web-apps",
    coverImage: "",
    excerpt:
      "A production-focused guide to shipping reliable AI features in Next.js and Node.js: structured JSON outputs, streaming responses, server-side key protection, rate limiting, and graceful fallbacks.",
    tags: ["AI", "LLM", "Next.js", "Node.js", "Full-Stack"],
    isPublished: true,
    content: `## Moving Beyond Chatbots to Practical AI Workflows

The most valuable AI features in modern web applications are rarely open-ended chat boxes. In production products—such as academic analytics dashboards, automated summaries, or smart form assistants—LLMs shine when they operate as predictable, typed steps inside an existing backend workflow.

When integrating AI into a Next.js and Node.js stack, reliability comes down to five engineering practices: server-side isolation, structured outputs, streaming UX, strict rate limiting, and graceful fallbacks.

## 1. Keep API Keys Strictly Server-Side

Never expose LLM provider keys to client bundles or \`NEXT_PUBLIC_*\` variables. Route every AI call through a dedicated Express endpoint or Next.js Route Handler that verifies the user's session before forwarding the request.

\`\`\`js
// Express route handler: server-side proxy with session verification
export async function generateInsights(req, res, next) {
  try {
    const { attendanceSummary, examScores } = req.body;
    const response = await fetch(process.env.LLM_API_URL, {
      method: "POST",
      headers: {
        Authorization: \`Bearer \${process.env.LLM_API_KEY}\`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.2,
        messages: [
          { role: "system", content: "Return concise JSON insights only." },
          { role: "user", content: JSON.stringify({ attendanceSummary, examScores }) },
        ],
      }),
    });

    const payload = await response.json();
    return res.json({ success: true, data: payload });
  } catch (err) {
    return next(err);
  }
}
\`\`\`

## 2. Enforce Structured Outputs with Schema Validation

Unstructured prose is difficult to render consistently in dashboards and charts. Request JSON mode or structured schema outputs from the model, and always validate the parsed response with Zod before sending it to the client.

\`\`\`js
import { z } from "zod";

const InsightSchema = z.object({
  summary: z.string().min(10),
  riskLevel: z.enum(["low", "medium", "high"]),
  actionItems: z.array(z.string()).min(1).max(5),
});

export function parseModelOutput(rawText) {
  const parsed = JSON.parse(rawText);
  return InsightSchema.parse(parsed);
}
\`\`\`

If validation fails, log the malformed response and fall back to a deterministic summary rather than breaking the UI.

## 3. Stream Long-Running Responses for Perceived Speed

Waiting 6–10 seconds for a complete LLM response feels sluggish. For long-form generation or explanations, stream tokens over Server-Sent Events (SSE) or \`ReadableStream\` so the user sees output within the first 400ms. Keep the stream cancellable with \`AbortController\` when the user navigates away.

## 4. Protect Your Budget with Rate Limiting and Caching

LLM endpoints are both latency-sensitive and cost-sensitive. Always layer:
- **Per-user rate limiting** (e.g., 10–20 AI requests per minute per authenticated session).
- **Input payload caps** to prevent prompt-stuffing or accidental oversized context windows.
- **Deterministic caching** keyed by a hash of the normalized input so repeated dashboard loads return instantaneously at zero token cost.

## 5. Design Graceful Fallbacks First

Treat external AI APIs as optional enhancements, not single points of failure. Set aggressive timeouts (e.g., 12 seconds), surface clear non-blocking retry states in the UI, and ensure core CRUD workflows continue working seamlessly even if the AI provider is down or rate-limited.`,
  },
  {
    title: "Architecting High-Performance Decoupled Web Applications",
    slug: "architecting-high-performance-decoupled-web-applications",
    coverImage: "",
    excerpt:
      "How to engineer fast, resilient decoupled web apps by separating Next.js and Express services, layering API caching, indexing MongoDB properly, and optimizing media delivery.",
    tags: ["Performance", "Architecture", "Next.js", "MongoDB", "Caching"],
    isPublished: true,
    content: `## Why Decouple the Frontend and Backend?

Separating a Next.js frontend from a dedicated Node.js + Express + MongoDB API gives each layer clear operational boundaries. Your frontend focuses on rendering, routing, and edge asset delivery, while your backend owns authentication, business rules, data validation, and database pooling—allowing both to scale and deploy independently.

## 1. Aggregate Read-Heavy Payloads

One of the fastest ways to degrade page load performance is making six sequential client-side fetches on mount. Instead, expose a single aggregated read endpoint (such as \`GET /api/portfolio\`) that fetches independent collections concurrently with \`Promise.all\` and returns a unified JSON payload in one round trip.

\`\`\`js
export async function getPortfolioBundle(req, res, next) {
  try {
    const [siteContent, projects, services, skills] = await Promise.all([
      SiteContent.findOne().lean(),
      Project.find({ isFeatured: true }).sort({ order: 1 }).limit(3).lean(),
      Service.find().sort({ order: 1 }).lean(),
      Skill.find().sort({ order: 1 }).lean(),
    ]);

    return res.json({
      success: true,
      data: { siteContent, featuredProjects: projects, services, skills },
    });
  } catch (err) {
    return next(err);
  }
}
\`\`\`

Using \`.lean()\` in Mongoose skips full document hydration, reducing memory allocation and serialization overhead significantly on read-heavy endpoints.

## 2. Layer API Caching with Explicit Invalidation

Static or infrequently updated content should rarely hit the database on every request. Add a lightweight in-memory or Redis TTL cache on public \`GET\` routes, and explicitly purge affected cache keys whenever an admin \`POST\`, \`PUT\`, or \`DELETE\` mutation succeeds. This gives you sub-10ms API responses while keeping updates immediately visible.

## 3. Index MongoDB Around Real Query Patterns

Unindexed sorts and filters silently turn into full collection scans as data grows. Define compound indexes that mirror your actual queries:

\`\`\`js
// Supports featured homepage queries sorted by display order
projectSchema.index({ isFeatured: 1, order: 1 });

// Supports fast public blog lookups by slug and publish status
blogSchema.index({ isPublished: 1, createdAt: -1 });
\`\`\`

Always verify query plans with \`.explain("executionStats")\` to confirm \`IXSCAN\` instead of \`COLLSCAN\`.

## 4. Optimize Images and Core Web Vitals with next/image

Images are typically the largest contributor to Largest Contentful Paint (LCP). Use Next.js \`<Image />\` consistently with:
- \`priority\` on above-the-fold hero images so the browser preloads them immediately.
- Accurate \`sizes\` attributes so mobile devices never download desktop-resolution assets.
- Explicit aspect-ratio containers (\`aspect-video\`, \`aspect-[16/10]\`) to eliminate Cumulative Layout Shift (CLS).
- Clean error fallbacks so broken external URLs never degrade layout stability.

## 5. Handle Traffic Spikes Cleanly

Combine Helmet security headers, gzip/brotli compression, strict rate limiters on auth and write routes, and graceful fallback defaults on the Next.js side. Even during cold starts or sudden traffic spikes, users receive a fast, stable experience without blank screens or cascading timeouts.`,
  },
];

async function run() {
  try {
    await connectDB();

    for (const blog of newBlogs) {
      const result = await Blog.updateOne(
        { slug: blog.slug },
        { $set: blog },
        { upsert: true }
      );
      console.log(
        `Upserted "${blog.title}" (slug: ${blog.slug}) -> matched=${result.matchedCount}, modified=${result.modifiedCount}, upserted=${result.upsertedCount}`
      );
    }

    const allBlogs = await Blog.find()
      .sort({ createdAt: 1 })
      .select("title slug isPublished coverImage tags")
      .lean();

    console.log(`\nTotal blogs in MongoDB: ${allBlogs.length}`);
    for (const b of allBlogs) {
      console.log(
        `- [${b.isPublished ? "PUBLISHED" : "DRAFT"}] ${b.title} (/blogs/${b.slug}) coverImage="${b.coverImage}"`
      );
    }
  } finally {
    await disconnectDB();
  }
}

run().catch((err) => {
  console.error("Failed to insert blogs:", err);
  process.exit(1);
});
