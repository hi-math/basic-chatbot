# Basic Chatbot

Vite를 사용한 간단한 ChatGPT 챗봇입니다.

## 설치 및 실행

1. 의존성 설치:
```bash
npm install
```

2. `.env` 파일 생성 및 API 키 설정:
```bash
# .env 파일을 열고 VITE_OPENAI_API_KEY에 실제 API 키를 입력하세요
VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
```

3. 개발 서버 실행:
```bash
npm run dev
```

4. 빌드:
```bash
npm run build
```

## 파일 구조

- `basicChatbot.html` - HTML 구조
- `basicChatbotStyles.css` - 스타일시트
- `basicChatbotMain.js` - 메인 JavaScript 로직
- `.env` - 환경 변수 (API 키)

## 주의사항

⚠️ **보안 경고**: 이 프로젝트는 프록시 없이 프론트엔드에서 직접 OpenAI API를 호출합니다. API 키가 브라우저 번들에 포함되므로 프로덕션 환경에서는 사용하지 마세요. 개발 및 테스트 목적으로만 사용하세요.

## API 키 얻기

1. https://platform.openai.com/account/api-keys 방문
2. 새 API 키 생성
3. `.env` 파일에 `VITE_OPENAI_API_KEY=sk-...` 형식으로 저장
