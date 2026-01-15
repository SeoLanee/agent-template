# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

이 프로젝트는 **설정 파일(`config.json`)만 수정하면 AI 챗봇의 성격, 말투, UI가 바뀌는 간단한 웹 챗봇**입니다. Repl.it에서 바로 실행할 수 있도록 설계되었으며, 환경 설정이 어려운 사용자도 쉽게 커스터마이징할 수 있습니다.

**핵심 철학**: 코드를 건드리지 않고 `config.json`만으로 완전히 다른 캐릭터의 챗봇을 만들 수 있어야 함.

## 개발 환경

### 실행 방법
```bash
npm install
npm start
```

### 환경 변수 설정
- **Repl.it**: Secrets 탭에서 `ANTHROPIC_API_KEY` 설정
- **로컬**: `.env` 파일 생성 후 `ANTHROPIC_API_KEY=your-key-here`

### 포트
- 기본 포트: 3000
- Repl.it에서는 자동으로 `process.env.PORT` 사용

## 아키텍처

### 전체 흐름
```
사용자 브라우저
    ↓ (메시지 입력)
public/index.html (프론트엔드)
    ↓ (POST /api/chat)
server.js (백엔드)
    ↓ (config.json 읽기)
시스템 프롬프트 생성
    ↓ (Claude API 호출)
Anthropic API
    ↓ (응답)
사용자에게 표시
```

### 핵심 파일 역할

#### 1. `config.json` (사용자 수정 파일)
사용자가 **유일하게 수정하는 파일**. 3개 섹션으로 구성:

- **`app_info`**: UI 관련 설정
  - `title`: 브라우저 제목 & 헤더 텍스트
  - `theme_color`: 헤더와 버튼 배경색 (HEX 코드)
  - `intro_message`: 챗봇 시작 시 첫 인사말

- **`ai_persona`**: AI 캐릭터 정의
  - `name`: 봇 이름
  - `role`: 역할 (예: "까칠한 고양이", "친절한 선생님")
  - `background_story`: 배경 스토리 (AI가 이를 기반으로 행동)
  - `traits`: 성격 특성 배열 (예: ["새침함", "변덕스러움"])

- **`conversation_rules`**: 대화 스타일 규칙
  - `tone`: 말투 (예: "반말", "존댓말")
  - `ending_particle`: 문장 끝 어미 (예: "~다냥", "~아르르")
  - `use_emoji`: 이모지 사용 여부 (boolean)
  - `forbidden_words`: 절대 사용하면 안 되는 단어 배열
  - `max_reply_length`: 답변 길이 ("짧게", "중간", "자세하게")

#### 2. `server.js` (백엔드 로직)
- **`buildSystemPrompt()`**: config.json을 읽어서 Claude에게 줄 시스템 프롬프트 자동 생성
  - 이 함수가 config의 모든 항목을 자연어로 변환하여 Claude가 캐릭터를 연기하도록 함
  - **수정 시 주의**: config 구조가 바뀌면 이 함수도 같이 업데이트 필요

- **API 엔드포인트**:
  - `GET /api/config`: 프론트엔드가 config.json 가져오기
  - `POST /api/chat`: 사용자 메시지 + 히스토리 받아서 Claude 응답 반환

- **대화 히스토리**: 프론트엔드에서 관리하여 POST 요청 시 함께 전송

#### 3. `public/index.html` (프론트엔드)
- **단일 HTML 파일**로 모든 UI 포함 (CSS, JS 내장)
- **`loadConfig()`**: 페이지 로드 시 `/api/config` 호출하여 설정 적용
- **`applyConfig()`**:
  - 제목, 헤더, 색상을 동적으로 설정
  - `intro_message`를 첫 메시지로 표시
- **`sendMessage()`**:
  - 사용자 메시지를 `/api/chat`에 POST
  - 대화 히스토리(`conversationHistory`)를 함께 전송
  - 응답을 받아 화면에 표시

## 개발 가이드

### config.json 수정 시
1. JSON 문법이 올바른지 확인 (콤마, 따옴표 주의)
2. `theme_color`는 반드시 유효한 HEX 코드 (#RRGGBB)
3. 서버 재시작 필요 (Repl.it은 자동 재시작됨)

### 새로운 config 필드 추가 시
1. `config.json`에 새 필드 추가
2. `server.js`의 `buildSystemPrompt()` 함수에서 해당 필드를 시스템 프롬프트에 반영
3. 필요하다면 `public/index.html`의 `applyConfig()`에서 UI 적용 로직 추가

### UI 커스터마이징 추가 시
- `config.json`의 `app_info`에 새 UI 설정 추가
- `public/index.html`의 `applyConfig()` 함수에서 DOM 조작으로 적용

### 대화 규칙 추가 시
- `config.json`의 `conversation_rules`에 새 규칙 추가
- `server.js`의 `buildSystemPrompt()`에서 해당 규칙을 프롬프트에 포함

## 중요 제약사항

### 코드 수정 금지 원칙
**사용자는 절대 코드를 수정하지 않아야 함**. 모든 커스터마이징은 `config.json`만으로 가능해야 함.

새 기능 추가 시:
- ❌ 사용자가 HTML/JS/서버 코드를 수정하도록 요구
- ✅ `config.json`에 새 옵션을 추가하고, 코드에서 이를 자동으로 반영

### Repl.it 호환성
- 모든 의존성은 `package.json`에 명시
- 환경 변수는 Repl.it Secrets 사용 (`.env` 파일은 보조)
- 포트는 `process.env.PORT` 우선 사용

### API 키 보안
- `.gitignore`에 `.env` 포함 (이미 설정됨)
- 절대 API 키를 코드에 하드코딩하지 않음
- README에서 Secrets 사용 방법 안내

## 테스트 체크리스트

새 기능 추가 또는 버그 수정 후:
1. `config.json` 문법 검증 (JSON Lint)
2. 다양한 `config.json` 예시로 테스트 (고양이, 선생님, 해적 등)
3. API 키 없을 때 에러 메시지 확인
4. 대화 히스토리가 올바르게 유지되는지 확인
5. UI가 `theme_color`를 제대로 반영하는지 확인
6. 모바일 반응형 확인

## 문제 해결

### 봇이 설정대로 말하지 않음
→ `server.js`의 `buildSystemPrompt()` 로직 확인. 시스템 프롬프트가 명확하게 작성되었는지 검토.

### UI 색상이 안 바뀜
→ `public/index.html`의 `applyConfig()` 함수에서 `style.background` 설정 확인.

### 대화 히스토리가 끊김
→ `conversationHistory` 배열이 올바르게 관리되는지 확인. `/api/chat`에서 히스토리를 받아서 Claude에게 전달하는지 체크.

## 향후 확장 아이디어

- 음성 TTS/STT 추가 (config에서 on/off)
- 다국어 지원 (config에 `language` 필드)
- 이미지 첨부 지원
- 대화 내보내기 기능
- 여러 개의 config 프리셋 (드롭다운으로 전환)
