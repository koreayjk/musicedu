# 뮤직에듀 (MusicEdu)

버클리음대 졸업 한국인 음악인과 1:1 레슨 학생을 연결하는 서비스. 작업 규칙은 `CLAUDE.md`를 참고하세요.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # 필터·폼 검증 테스트
npm run typecheck
npm run build
```

환경 변수는 `.env.example`에 있습니다.

`seed/tutors.json`의 튜터는 모두 가상 인물입니다. 개발 서버와 Vercel 미리보기에서만 보이고, 운영 빌드에서는 숨겨집니다.
신청 폼은 아직 DB에 연결되지 않았습니다. 시연 환경에서는 저장 없이 완료 화면으로 넘어가고, 운영 빌드에서는 접수를 거절합니다.
