# TodoMVC Test Plan

## Application Overview

https://demo.playwright.dev/todomvc/#/ 의 React TodoMVC 데모. 입력칸("What needs to be done?")에 텍스트를 입력하고 Enter를 누르면 할 일이 목록에 추가되고, 하단에 남은 개수("N item(s) left")와 필터(All / Active / Completed)가 나타난다. 할 일이 없을 때는 입력칸과 푸터 문구만 보인다. 이 계획은 "할 일 추가"와 공백 입력 시 의심 동작으로 범위를 제한한다.

## Test Scenarios

### 1. 할 일 추가

**Seed:** `tests/seed.spec.ts`

#### 1.1. add-single-todo

**File:** `tests/add-todo/add-single-todo.spec.ts`

**Steps:**
  1. "What needs to be done?" 입력칸에 "Buy milk"를 입력한다
    - expect: 입력칸 값이 "Buy milk"이다
  2. Enter를 누른다
    - expect: 목록에 "Buy milk" 항목이 1개 보인다 (체크되지 않은 "Toggle Todo" 체크박스 포함)
    - expect: 입력칸이 비워진다 (toBeEmpty)
    - expect: 하단에 "1 item left"가 보인다
    - expect: "Mark all as complete", All / Active / Completed 필터가 나타난다

#### 1.2. reject-empty-todo

**File:** `tests/add-todo/reject-empty-todo.spec.ts`

**Steps:**
  1. 입력칸을 클릭하고 아무것도 입력하지 않은 채 Enter를 누른다
    - expect: 목록에 항목이 추가되지 않는다 (listitem 0개)
    - expect: 목록, "items left" 카운터, 필터가 나타나지 않는다
    - expect: 입력칸은 비어 있다

#### 1.3. add-multiple-todos

**File:** `tests/add-todo/add-multiple-todos.spec.ts`

**Steps:**
  1. "Buy milk"를 입력하고 Enter를 누른다
    - expect: "1 item left"가 보인다
  2. "Walk the dog"를 입력하고 Enter를 누른다
    - expect: "2 items left"가 보인다 (복수형 "items")
  3. "Read a book"을 입력하고 Enter를 누른다
    - expect: 목록에 입력 순서대로 "Buy milk", "Walk the dog", "Read a book"이 보인다
    - expect: "3 items left"가 보인다
    - expect: 입력칸이 비어 있다

### 2. 의심 동작

**Seed:** `tests/seed.spec.ts`

#### 2.1. whitespace-only-input-is-not-cleared

**File:** `tests/suspicious/whitespace-only-input-is-not-cleared.spec.ts`

탐색 결과: 공백 3칸("   ")을 입력하고 Enter를 누르면 항목은 추가되지 않지만, 입력칸에 공백이 그대로 남는다(`"   "`). 정상 입력은 추가 후 입력칸이 비워지므로 이 동작은 일관성이 없다. **사용자가 버그로 확정했다.** 기대 동작은 입력칸이 비워지는 것이며, `test.fixme` 없이 현재 앱에서 실패하는 테스트로 둔다.

**Steps:**
  1. 입력칸에 공백 3칸("   ")을 입력한다
    - expect: 입력칸 값이 "   "이다
  2. Enter를 누른다
    - expect: 목록에 항목이 추가되지 않는다 (listitem 0개)
    - expect: 입력칸이 비워진다 (toBeEmpty) — 현재 앱에서는 실패한다(공백이 남음)
