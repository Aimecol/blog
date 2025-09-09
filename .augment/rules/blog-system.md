---
type: "manual"
---

# Blog System Development Rules

## Architecture
- Use a modular architecture (separate concerns: frontend, backend, database).
- Expose APIs (REST or GraphQL) for frontend-backend communication.
- Implement caching (Redis or CDN) for blog posts and assets.
- Design for horizontal scaling (load balancers + stateless services).

## Backend
- Recommended stack: Node.js with Express/NestJS.
- Store blog posts, users, comments, and metadata in MySQL.
- Use Redis for caching and rate-limiting.
- Provide authentication & authorization via JWT or OAuth 2.0.
- Implement RBAC (roles: admin, editor, author, reader).

## Frontend
- Use a modern framework (Next.js) with SSR/SSG for SEO.
- Apply responsive, mobile-first design.
- Implement lazy loading for images and infinite scroll/pagination.
- Provide a Markdown for authors.

## Security
- Enforce HTTPS everywhere.
- Prevent SQL injection, XSS, CSRF, and brute force attacks.
- Hash passwords with bcrypt/argon2.
- Enable 2FA for admin accounts.
- Moderate comments with spam filters (Akismet, CAPTCHA, etc.).

## Content & SEO
- Support drafts, scheduling, and version history for posts.
- Add tagging, categorization, and related post recommendations.
- Implement meta tags, OpenGraph, and structured schema markup.
- Generate sitemap.xml and robots.txt automatically.
- Optimize Core Web Vitals for page ranking.

## Engagement & Analytics
- Provide likes, shares, and commenting functionality.
- Track post views and user interactions with analytics.
- Integrate email newsletter or push notification system.
- Recommend trending or related posts for higher engagement.

## Testing & Deployment
- Write unit and integration tests (Jest, Cypress, Playwright).
- Use CI/CD pipelines (GitHub Actions, GitLab CI).
- Deploy using Docker + Kubernetes for scalability.
- Monitor logs, metrics, and errors with centralized tools.

## Performance
- Cache frequently accessed posts and homepage.
- Optimize database queries with indexes and pagination.
- Use a CDN (Cloudflare, AWS CloudFront) for assets.
- Pre-render popular pages where possible.