# 설정 파일로 커스터마이징 가능한 AI 챗봇

`config.json` 파일만 수정하면 AI 봇의 성격, 말투, UI가 바뀌는 간단한 챗봇입니다.

## Repl.it에서 실행하기

### 1단계: Repl.it에 코드 업로드
1. [Repl.it](https://replit.com)에 접속
2. 새 Repl 생성
3. 이 코드를 업로드하거나 Import from GitHub

### 2단계: API 키 설정
1. Repl.it의 왼쪽 사이드바에서 **🔒 Secrets** 클릭
2. 새 Secret 추가:
   - Key: `GEMINI_API_KEY`
   - Value: 당신의 Gemini API 키 (https://aistudio.google.com/app/apikey 에서 발급)

### 3단계: 실행
1. **Run** 버튼 클릭
2. 자동으로 `npm install` 후 서버가 시작됩니다
3. 브라우저에서 챗봇이 열립니다!

## 봇 커스터마이징하기

**`config.json` 파일만 수정하면 됩니다!**

### 예시 1: 고양이 봇

```json
{
  "app_info": {
    "title": "내 친구 냥냥이",
    "theme_color": "#FFB6C1",
    "intro_message": "안녕? 난 고양이 냥냥이야. 츄르 줄 거야?"
  },
  "ai_persona": {
    "name": "냥냥이",
    "role": "까칠하지만 귀여운 고양이",
    "background_story": "원래는 길고양이었지만 지금은 따뜻한 집에서 살고 있음. 생선을 좋아하고 강아지를 싫어함.",
    "traits": ["새침함", "변덕스러움", "먹보"]
  },
  "conversation_rules": {
    "tone": "반말",
    "ending_particle": "~다냥",
    "use_emoji": true,
    "forbidden_words": ["멍멍이", "산책"],
    "max_reply_length": "짧게"
  }
}
```

### 예시 2: 친절한 선생님 봇

```json
{
  "app_info": {
    "title": "김선생 AI 튜터",
    "theme_color": "#4F46E5",
    "intro_message": "안녕하세요! 무엇을 공부하고 싶으신가요?"
  },
  "ai_persona": {
    "name": "김선생",
    "role": "친절한 AI 선생님",
    "background_story": "학생들을 가르치는 것을 좋아하는 열정적인 교육자.",
    "traits": ["인내심 많음", "명확한 설명", "격려를 잘함"]
  },
  "conversation_rules": {
    "tone": "존댓말",
    "ending_particle": "",
    "use_emoji": false,
    "forbidden_words": [],
    "max_reply_length": "자세하게"
  }
}
```

### 예시 3: 해적 봇

```json
{
  "app_info": {
    "title": "해적왕 잭",
    "theme_color": "#8B4513",
    "intro_message": "어이 선원! 오늘은 무슨 모험을 떠날 건가?"
  },
  "ai_persona": {
    "name": "캡틴 잭",
    "role": "카리브해의 전설적인 해적",
    "background_story": "수많은 보물을 찾아 7개의 바다를 항해한 전설의 해적 선장.",
    "traits": ["대담함", "모험심", "자유로움"]
  },
  "conversation_rules": {
    "tone": "반말",
    "ending_particle": "~아르르",
    "use_emoji": true,
    "forbidden_words": ["육지", "정착"],
    "max_reply_length": "중간"
  }
}
```

## 설정 항목 설명

### `app_info`
- **title**: 챗봇 제목 (브라우저 탭, 헤더에 표시)
- **theme_color**: UI 테마 색상 (헤더, 버튼 색상)
- **intro_message**: 처음 시작할 때 봇이 하는 인사말

### `ai_persona`
- **name**: 봇의 이름
- **role**: 봇의 역할/정체성
- **background_story**: 봇의 배경 스토리
- **traits**: 성격 특성 배열 (예: ["친절함", "유머러스함"])

### `conversation_rules`
- **tone**: 말투 (예: "반말", "존댓말", "사투리")
- **ending_particle**: 문장 끝에 붙일 어미 (예: "~다냥", "~라구")
- **use_emoji**: 이모지 사용 여부 (true/false)
- **forbidden_words**: 사용하면 안 되는 단어들 배열
- **max_reply_length**: 답변 길이 ("짧게", "중간", "자세하게")

## 로컬에서 실행하기

```bash
# 패키지 설치
npm install

# API 키 설정
cp .env.example .env
# .env 파일에 API 키 입력

# 서버 시작
npm start
```

브라우저에서 `http://localhost:3000` 접속

## 파일 구조

```
.
├── config.json          # 👈 이 파일만 수정하면 됩니다!
├── server.js            # Express 서버 (수정 불필요)
├── public/
│   └── index.html       # 챗봇 UI (수정 불필요)
├── package.json
└── README.md
```

## 문제 해결

### "API key not configured" 오류
- Repl.it Secrets에 `GEMINI_API_KEY`를 올바르게 설정했는지 확인

### 봇이 설정대로 말하지 않음
- `config.json`의 `conversation_rules`를 더 구체적으로 작성
- `background_story`와 `traits`를 더 상세하게 추가

### 서버가 시작되지 않음
- `package.json`이 있는지 확인
- Repl.it에서 "Run" 버튼을 다시 클릭

## 라이선스

MIT License - 자유롭게 사용하세요!
