# w24picker

고용24 PC·모바일 공통 데이트피커 · jQuery 3.6.1 기반

[PC 데모](https://devmuhyeon.github.io/test/) · [모바일 데모](https://devmuhyeon.github.io/test/?device=mo) · [PC 적용 가이드](w24picker-pc.html) · [모바일 적용 가이드](w24picker-mo.html)

## 설치

기존 공통 CSS와 jQuery 뒤에 환경별 CSS 한 개와 공통 JS 한 개를 추가합니다.

| 환경 | CSS | JS |
| --- | --- | --- |
| PC | [w24picker.css](dist/w24picker.css) | [w24picker.js](dist/w24picker.js) |
| MO | [w24picker_mo.css](dist/w24picker_mo.css) | [w24picker.js](dist/w24picker.js) |

```html
<link rel="stylesheet" href="w24picker.css">
<script src="w24picker.js" defer></script>
```

모바일은 CSS를 `w24picker_mo.css`로 변경하고 기존 body 또는 폼에 `w24-picker-device="mo"`를 지정합니다. 기존 모바일 공통 레이어 CSS가 필요합니다.

## 빠른 시작

```html
<button type="button" w24-picker></button>
```

## 선택 유형

| 유형 | 속성 | PC | 모바일 |
| --- | --- | --- | --- |
| 단일 날짜 | `w24-picker` | 즉시 반영 | 바텀시트·적용 |
| 다중 날짜 | `w24-picker="multiple"` | 적용 | 바텀시트·적용 |
| 월 | `w24-picker="month"` | 적용 | 바텀시트·적용 |
| 근무일 | `w24-picker="workday"` | 적용 | 바텀시트·적용 |
| 근무일 팝업 | 근무일 + `w24-picker-view="popup"` | 중앙 팝업 | 풀팝업 |

## 상세 문서

[전체 설정·API·키보드 조작](docs/reference.md)

## 파일 구조

```text
dist/               운영 배포용 CSS 및 JS
docs/               상세 사용 문서
include/            데모용 공통 리소스
index.html          실제 동작 예제
w24picker.js        공통 스크립트
w24picker.css       PC 스타일
w24picker_mo.css    MO 스타일
```

국가 공휴일은 운영 데이터로 연결해야 합니다. 내부망 및 보조기기 실환경 검수는 별도 진행이 필요합니다. jQuery 3.6.1은 IE8을 지원하지 않습니다.
