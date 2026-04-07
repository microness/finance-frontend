# Finance Frontend

AWS 이중화(2a,2c) 3-Tier 아키텍처 샘플 애플리케이션의 프론트엔드 프로젝트입니다.  
React 18 + Vite 기반의 SPA로, Nginx 웹 서버에서 정적 파일로 서빙됩니다.

## 기술 스택

- React 18
- Vite 6
- React Router DOM 6
- Nginx (리버스 프록시 + 정적 파일 서빙)

## 사전 요구사항

- Node.js 18 이상
- npm

## 빌드

```bash
# 의존성 설치
npm install

# 프로덕션 빌드
npm run build
```

빌드 결과물은 `dist/` 디렉토리에 생성됩니다.

## 로컬 개발

```bash
npm run dev
```

개발 서버는 포트 `3000`에서 시작되며, `/api` 요청은 `localhost:8080`으로 프록시됩니다.

## Nginx 배포

### 1. 빌드 결과물 배포

빌드된 `dist/` 디렉토리의 파일을 Nginx 웹 루트에 복사합니다.

```bash
cp -r dist/* /usr/share/nginx/html/
```

### 2. Nginx 설정 적용

프로젝트에 포함된 Nginx 설정 파일을 사용합니다.

```bash
cp nginx/default.conf /etc/nginx/conf.d/default.conf
```

### 3. Nginx 설정 검증 및 재시작

```bash
sudo nginx -t
sudo nginx -s reload
```

### Nginx 설정 요약

`nginx/default.conf` 파일은 다음 기능을 제공합니다:

| 경로 | 동작 |
|------|------|
| `/` | React 정적 파일 서빙 (SPA 폴백 포함) |
| `/api/` | Spring Boot 백엔드(`localhost:8080`)로 리버스 프록시 |
| `/health` | ALB 헬스 체크 응답 (HTTP 200) |

## EC2 배포 참고

```bash
# 1. 프로젝트 클론
git clone <repository-url>
cd finance-frontend

# 2. 빌드
npm install
npm run build# finance-frontend
