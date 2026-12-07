# w24picker

고용24 PC·모바일 공통 데이트피커 · v2.0.0 · jQuery 3.6.1 기반

[통합 사용 가이드 · PC/MO 라이브 예제](https://devmuhyeon.github.io/test/)

## 설치

기존 공통 CSS와 jQuery 뒤에 환경별 CSS 한 개와 공통 JS 한 개를 추가합니다.

| 환경 | CSS | JS |
| --- | --- | --- |
| PC | [w24picker.css](dist/w24picker.css) | [w24picker.js](dist/w24picker.js) |
| MO | [w24picker_mo.css](dist/w24picker_mo.css) | [w24picker.js](dist/w24picker.js) |

```html
<link rel="stylesheet" href="w24picker.css">
<script src="w24picker.js"></script>
```

모바일 JSP는 `w24picker_mo.css`를, PC JSP는 `w24picker.css`를 연결합니다. 공통 JS가 연결된 모바일 CSS 파일명(w24picker_mo.css)을 확인해 자동 구분하므로 별도의 body·폼 속성이나 초기화 설정은 필요하지 않습니다. 운영에서는 두 CSS를 동시에 로드하지 않습니다. 기존 모바일 공통 레이어 CSS가 필요합니다.

## 빠른 시작

기존 텍스트 input 바로 뒤에 버튼을 배치합니다. 연결할 input이 없으면 초기화하지 않습니다.

```html
<button type="button" w24-picker="single"></button>
```

## 선택 유형

| 유형 | 속성 | PC | 모바일 |
| --- | --- | --- | --- |
| 단일 날짜 | `w24-picker="single"` | 즉시 반영 | 바텀시트·적용 |
| 다중 날짜 | `w24-picker="multiple"` | 적용 | 바텀시트·적용 |
| 월 | `w24-picker="month"` | 즉시 반영 | 바텀시트·즉시 반영 |
| 다중 날짜 · 개수 계산 | `w24-picker="multiple"` + `w24-picker-target` | 적용 | 바텀시트·적용 |
| 근무일 | `w24-picker="workday"` | 중앙 팝업·적용 | 풀팝업·적용 |


## 날짜 개수 연결

달력 버튼과 결과 입력란을 `w24-picker-scope`로 감싸고, 결과 입력란 한 개에 `w24-picker-target`을 지정합니다. `id`, 연결용 클래스, `name` 없이도 날짜를 적용하면 개수가 반영됩니다. `name`은 폼 제출이 필요한 입력란에만 지정합니다.

```html
<div w24-picker-scope>
    <input type="text" class="input_txt" placeholder="YYYY-MM-DD">
    <button type="button" w24-picker="multiple"></button>
    <label>날짜 개수 <input type="text" class="input_txt" w24-picker-target></label>
</div>
```

같은 양식을 여러 번 배치할 때는 양식마다 `w24-picker-scope`를 둡니다. 같은 영역 안에 여러 달력과 개수 입력란이 있으면 각 쌍의 버튼과 입력란에 `w24-picker-target="days"`처럼 같은 값을 넣고, 쌍마다 다른 값을 사용합니다. 서로 다른 영역에서는 같은 값을 재사용할 수 있습니다.


### 다른 영역에 개수 표시

버튼과 개수 입력란이 서로 다른 영역이나 폼에 있으면 양쪽에 페이지 전체에서 고유한 값 하나를 지정합니다. 같은 피커 영역에 일치하는 입력란이 있으면 그 입력란을 먼저 사용합니다. `label` 없이 배치하는 화면에서는 입력란에 `aria-label`로 접근 가능한 이름을 지정할 수 있습니다.

```html
<button type="button" w24-picker="multiple" w24-picker-target="leave-days"></button>

<!-- 페이지의 다른 영역 -->
<input type="text" class="input_txt" aria-label="선택일수" w24-picker-target="leave-days">
```

## JavaScript API

기본 HTML은 기존과 동일하게 자동 초기화합니다. 각 버튼은 독립적인 `HpDateLip` 인스턴스로 관리합니다. jQuery 전역 객체에 라이브러리를 등록하지 않습니다.

```js
HpDateLip.init(document);
HpDateLip.holidays = ['2026-12-25'];
var picker = HpDateLip.get(document.querySelector('[w24-picker]'));
```

## 상세 문서

[전체 설정·API·키보드 조작](docs/reference.md)

## 파일 구조

```text
dist/               운영 원본 3개 (w24picker.js, w24picker.css, w24picker_mo.css)
docs/               상세 사용 문서
include/            데모용 공통 리소스
index.html          실제 동작 예제
```

국가 공휴일은 운영 데이터로 연결해야 합니다. 내부망 및 보조기기 실환경 검수는 별도 진행이 필요합니다. jQuery 3.6.1은 IE8을 지원하지 않습니다.
