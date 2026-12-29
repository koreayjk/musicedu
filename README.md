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

## 운영자

`/admin`에서 레슨 신청, 튜터 지원, 튜터 프로필, 소식을 관리합니다. 운영자를 추가하려면:

1. Supabase 대시보드의 Authentication > Users에서 "Add user"로 이메일과 비밀번호를 만듭니다(Auto Confirm 선택).
2. SQL Editor에서 권한을 줍니다: `insert into admins (user_id) select id from auth.users where email = '운영자 이메일';`

`admins`에 없는 계정은 로그인해도 아무 정보도 볼 수 없습니다(RLS).

## 소식

글은 `posts` 테이블에 있습니다. 기사나 사진을 옮기지 않고 직접 요약하며, 입시·유학과 학교 소식은 원문 주소와 확인한 날짜가 있어야 공개됩니다. 샘플 글은 개발 서버와 미리보기에서만 보입니다.

## 신청·지원 접수

- 개발 서버에서는 항상 저장됩니다(시험 접수).
- Vercel 미리보기는 고객 시연용이라 완료 화면까지 넘어가지만 저장하거나 업로드하지 않습니다.
- 배포된 사이트는 `ACCEPT_SUBMISSIONS=true`와 `PRIVACY_RETENTION`(개인정보 보유 기간)을 모두 설정해야 접수합니다.
- 졸업 증빙은 비공개 `proofs` 버킷에 저장되며 `admins`에 등록된 운영자만 볼 수 있습니다.

## 사진

`public/photos`의 흑백 사진은 모두 AI로 만든 이미지입니다. 실제 장소나 튜터를 찍은 사진이 아니며, 사람은 넣지 않았습니다.
