# jeongtae blog

지정태의 개인 블로그 · 포트폴리오. Astro + MDX.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # dist/
```

글 쓰는 법과 규칙은 [CLAUDE.md](./CLAUDE.md).

## 배포 (Cloudflare Pages)
Workers & Pages → Create → Pages → Connect to Git → 이 레포 선택
- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
