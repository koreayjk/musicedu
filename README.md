# 뮤직에듀 (MusicEdu)

버클리음대 졸업 한국인 음악인과 1:1 레슨 학생을 연결하는 서비스. 작업 규칙은 `CLAUDE.md`를 참고하세요.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # 필터·폼 검증 테스트
npm run typecheck
npm run build
```

## Supabase

1. 빈 프로젝트의 SQL Editor에서 `supabase/schema.sql`을 실행합니다.
2. `npm run --silent seed:sql > seed.sql` 결과를 SQL Editor에서 실행하면 샘플 튜터가 들어갑니다. 다시 실행해도 됩니다.
3. `.env.example`을 `.env.local`로 복사해 값을 채웁니다. 빌드할 때도 필요합니다.

실제 튜터로 교체할 때는 샘플을 삭제합니다: `delete from tutors where is_sample;`

샘플 튜터는 모두 가상 인물입니다. 개발 서버와 Vercel 미리보기에서만 보이고, 운영 빌드에서는 숨겨집니다.
신청 폼은 아직 DB에 연결되지 않았습니다. 시연 환경에서는 저장 없이 완료 화면으로 넘어가고, 운영 빌드에서는 접수를 거절합니다.
