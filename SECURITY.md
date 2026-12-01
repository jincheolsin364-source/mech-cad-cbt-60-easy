# 보안 설계서 (Security Architecture) · 전산응용기계제도기능사 CBT 60제

- **HTTP 보안 응답 헤더 (`vercel.json`)**: `Content-Security-Policy` (인라인 스크립트·`unsafe-eval` 금지, `frame-ancestors 'none'`, `object-src 'none'`), `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`
- **CDN 공급망 무결성 (SRI)**: KaTeX 0.16.11 및 ONNX Runtime Web 1.21.0에 SHA-384 해시 고정
- **DOM XSS 방어 (`app.js`)**: `DOMParser` 기반 화이트리스트 새니타이저(`sanitizeHtml`)로 모든 문제·보기·해설 HTML 정화
- **로컬 서버 방어 (`server.py`)**: `127.0.0.1` 루프백 바인딩, 디렉터리 리스팅 및 점파일/소스파일 `403` 차단
