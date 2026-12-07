# w24picker

[통합 데모 및 가이드](../index.html) · [운영 파일](../dist/)

통합 인덱스에서 예제 및 운영 파일을 확인할 수 있습니다. 모바일은 공통 CSS 뒤에 `w24picker_mo.css`를, PC는 `w24picker.css`를 로드합니다. 환경은 연결된 CSS 파일명으로 자동 구분합니다. 모바일 CSS 파일명은 w24picker_mo.css를 유지해야 합니다. 별도 HTML 속성은 필요하지 않으며 운영 JSP에서는 두 스타일을 동시에 연결하지 않습니다. 근무일(`workday`)은 PC 중앙 팝업, MO 풀팝업으로 표시하며 나머지 모바일 유형은 바텀시트입니다. 운영 모바일 공통 CSS는 기존 파일을 사용하고 데이트피커 CSS는 내부 콘텐츠 및 하단 버튼만 담당합니다.

`index.html` 한 페이지에서 PC와 MO 예제를 비교하고 실행할 수 있습니다. 단일 날짜, 다중 날짜(월 고정/월 이동), 월 선택, 근무일과 영문 예제를 제공합니다.

| 경로 | 용도 |
| --- | --- |
| `include/pc/` | PC 테스트용 공통 CSS·JS와 레이아웃 CSS |
| `include/mobile/` | 모바일 테스트용 공통 CSS·JS를 받을 경로. `demo-layer.css`는 데모용 공통 레이어 모형이며 운영 배포 대상이 아닙니다. |
| `dist/` | 내부망에 옮길 데이트피커 운영 파일 |

내부망에는 가이드에 나온 `dist/` 파일을 적용합니다. 테스트용 `include/`는 저장소의 테스트 화면에서 관리합니다.

PC는 `w24picker.js`와 `w24picker.css`를, 모바일은 `w24picker.js`와 `w24picker_mo.css`를 페이지 또는 공통 레이아웃에 로드합니다. 스크립트는 jQuery 3.6.1을 사용합니다. 모바일 스타일은 기존 모바일 공통 레이어 CSS에 의존합니다. jQuery UI는 필요하지 않습니다. `index.html`은 로딩 순서와 유형별 예제를 보여 줍니다.

## 공통 파일 적용

1. 기존 공통 CSS 뒤에 PC는 `w24picker.css`, 모바일은 `w24picker_mo.css`를 하나만 로드합니다.
2. jQuery 3.6.1 뒤에 `w24picker.js`를 한 번 로드합니다. 기존 공통 파일에 피커 코드가 이미 삽입된 화면은 해당 블록을 제거하거나 최신 공통 파일로 교체합니다.
3. JSP에서 기존 `.box_table_group.box_datepicker > .cell > .box_ipt` 안에 `.input_txt`와 `.btn_calendar`를 배치합니다. 버튼의 `w24-picker`에 유형을 지정합니다. 단일 날짜는 `w24-picker="single"`을 사용합니다. 기존 값 생략 방식도 호환 지원합니다. 공통 스크립트는 `btn_calendar` 클래스와 기본 버튼명을 자동으로 붙입니다. 버튼에 지정한 `aria-label`이나 `aria-labelledby`는 유지됩니다. jQuery UI 달력과 함께 사용하는 화면에서는 각각의 마크업을 사용합니다.

```html
<link rel="stylesheet" href="w24picker.css">
<script src="jquery-3.6.1.min.js"></script>
<script src="w24picker.js"></script>
```

jQuery를 이미 로드하는 레이아웃은 기존 jQuery 로딩을 사용합니다.

```html
<div class="box_table_group box_datepicker">
    <div class="cell">
        <span class="box_ipt">
            <input type="text" class="input_txt" placeholder="YYYY-MM-DD">
            <button type="button" w24-picker="single"></button>
        </span>
    </div>
</div>
```

기존 텍스트 input 바로 뒤에 버튼을 배치합니다. 연결할 input이 없으면 초기화하지 않으며 입력란을 자동 생성하지 않습니다. 폼 전송이 필요할 때 `name`을 지정합니다. 연결된 `label`, `aria-label`, `aria-labelledby`, `title`이 있으면 사용하며, 모두 없으면 달력 버튼의 이름으로 입력란에 `aria-label`을 생성합니다. 기존 입력란의 `id`, 직접 입력과 연결된 이벤트를 유지합니다. `single`·`month`는 기존 입력란의 `name`으로 값을 전송합니다. 기간 월 선택은 시작·종료 입력란에 각각 `w24-picker="month"`를, 기간 날짜 선택은 각각 `w24-picker="single"`을 지정합니다. 기존 jQuery UI에 바인딩된 필드를 전환할 경우, 해당 필드는 기존 초기화 대상에서 빼고 새 버튼에만 `w24-picker`를 적용합니다.

| 속성 | 값 |
| --- | --- |
| `w24-picker` | `single` 단일 날짜 (값 생략도 호환 지원), `multiple` 다중 날짜, `month` 월, `workday` 근무일 |
| `w24-picker-value` | 서버 초깃값. `2026-12-05`, `2026-12`, 또는 `2026-12-05,2026-12-12` |
| `w24-picker-year` | `2026`처럼 연도를 고정합니다. |
| `w24-picker-month` | `12`처럼 월을 고정하거나, `2026-12`처럼 연도와 월을 함께 고정합니다. |
| `w24-picker-lang` | 기본 `ko`, 영문 `en` |

선택값은 각각 `YYYY-MM-DD`, `YYYY-MM`, 날짜 목록을 쉼표로 연결한 문자열입니다. 다중 선택은 **적용**에서 저장하며 빈 목록도 적용할 수 있습니다. 저장값이 바뀌면 hidden input의 `change`와 버튼의 `work24datepicker:change` 이벤트가 발생합니다. 버튼 이벤트의 두 번째 인수는 단일 날짜·월 모드에서 문자열이고 다중 모드에서 날짜 배열입니다.

버튼 안의 `span.blind`에 `방문일`처럼 필드명을 넣으면 선택값과 함께 버튼의 `aria-label`을 자동 생성합니다. 버튼이 비어 있으면 유형별 기본 접근성 이름을 `aria-label`로 지정합니다. 별도의 숨김 텍스트 요소는 만들지 않습니다. `w24-picker`가 없는 기존 버튼에는 이 컴포넌트가 연결되지 않습니다.

폼의 전송 이름은 `input`에 `name`으로 지정합니다. 다중 날짜와 근무일은 같은 이름의 hidden input에 날짜 목록을 저장합니다. 날짜를 직접 입력할 때 여러 건은 `YYYY-MM-DD` 형식의 날짜를 쉼표로 구분합니다.

## 날짜 여러 개와 기간 입력

| 방식 | 선택 및 입력 | 표시 예시 |
| --- | --- | --- |
| 다중 날짜 선택 | `multiple` 또는 `workday`에서 원하는 날짜를 개별 선택·해제한 뒤 **적용** | `2026-12-05 외 3일` |
| 기간 날짜 선택 | `single` 입력란 두 개에 시작일과 종료일을 각각 선택 | 시작일 `2026-12-05`, 종료일 `2026-12-08` |
| 기간 월 선택 | `month` 입력란 두 개에 시작월과 종료월을 각각 선택 | 시작월 `2026-10`, 종료월 `2026-12` |

기존 `w24-datepicker`, `w24-date-picker`와 `w24-date-*`, `data-dp-*` 옵션도 읽습니다. 같은 설정을 함께 쓰면 `w24-picker`와 `w24-picker-*`가 우선합니다.

## 연도와 월 고정

연도만 고정하면 날짜 달력의 월 이동과 월 선택을 사용할 수 있습니다. 월만 숫자로 고정하면 연도만 이동할 수 있습니다. 연도와 월을 함께 고정하면 이동 버튼과 셀렉트를 숨기고 고정된 연·월을 표시합니다. 월 선택 달력에서 연도만 고정하면 해당 연도의 월 목록을 표시하고 연도 이동 버튼과 연도 셀렉트를 숨깁니다. `YYYY-MM` 형태의 월 고정은 개별 연도 고정보다 우선합니다.

## 연도 범위

월 선택 모드의 기본 범위는 1950~2050년입니다. 날짜 모드의 기본 연도 목록은 표시 중인 연도 앞뒤 10년입니다. 2026년을 보고 있으면 2016~2036년을 표시하며, 다른 연도로 이동하면 목록의 기준 연도가 바뀝니다.

개별 버튼에 `w24-picker-min-year="1950" w24-picker-max-year="2050"`를 지정하면 해당 달력에 고정 범위를 적용합니다. 한쪽만 지정하면 그쪽 선택 경계만 고정하고, 반대쪽 연도 목록은 표시 중인 연도 기준으로 계산합니다. 속성이 생략된 쪽은 기본 연도 목록을 벗어나도 달력 이동으로 날짜를 선택할 수 있습니다. 연도는 1000~9999를 받으며, 월 고정 설정이 있으면 지정 월이 우선합니다.

## 주말과 공휴일 설정

국가 공휴일 데이터는 포함하지 않습니다. 라이브러리 로드 후 폼 초기화 전에 운영 일정에 맞는 공휴일 목록을 지정하세요.

```js
HpDateLip.holidays = ['2026-12-30', '2026-12-31'];
```

특정 달력의 공휴일은 해당 `button`에 `w24-picker-holiday-add="2026-12-24"`를 지정합니다. 버튼의 `w24-picker-holiday-exclude`는 그 달력에서만 공통·개별 공휴일 처리를 해제합니다. 월 선택은 일 단위 공휴일의 영향을 받지 않습니다.

```html
<button type="button" w24-picker="multiple" w24-picker-count="#w24dp_date_count"></button>
<button type="button" w24-picker="workday" w24-picker-count="#w24dp_date_count"></button>
```

위 버튼 중 필요한 유형 하나를 기존 날짜 input 바로 뒤에 배치하고, 날짜 개수를 받을 기존 input에 `id="w24dp_date_count"`를 지정합니다. 공휴일 추가·제외 속성은 필요한 경우에만 사용합니다.

| 속성 | 값 |
| --- | --- |
| `w24-picker-skip-weekends` | `true`이면 토·일 선택 불가, `false`이면 주말 선택 가능. `workday`는 생략 시 `true`, 나머지 유형은 `false` |
| `w24-picker-target` | 개수를 받을 `input`에 지정합니다. 달력 버튼과 같은 `w24-picker-scope` 안에 둡니다. | 
| `w24-picker-count` | 기존 선택자 방식입니다. 이 값이 지정되면 `w24-picker-target`보다 우선합니다. |
| `w24-picker-holidays` | 기존 마크업의 버튼별 공휴일 목록. 새 버튼은 `w24-picker-holiday-add` 사용 |
| `w24-picker-holiday-add` | 기본 목록에 추가할 날짜 |
| `w24-picker-holiday-exclude` | 기본·추가 목록에서 공휴일 처리를 해제할 날짜 |

날짜는 `YYYY-MM-DD`로 지정하고 여러 날짜는 쉼표로 구분합니다. 공휴일 제외가 기본·추가 공휴일보다 우선합니다. 주말 비활성화가 켜져 있으면 공휴일 목록에서 제외한 토·일도 선택할 수 없습니다. 일 단위인 `single`, `multiple`, `workday`에 적용됩니다. 다중 날짜(`multiple`)와 근무일(`workday`)은 적용 시 `w24-picker-target` 또는 기존 `w24-picker-count`로 지정한 입력란에 선택 일수가 반영됩니다. 공통으로 반영할 국가 공휴일도 `HpDateLip.holidays`에 등록합니다.

날짜 달력은 표시 중인 달의 날짜만 보여줍니다. 이전·다음 달에 해당하는 칸은 요일 정렬을 위해 비워 둡니다.

**오늘**은 현재 표시 중인 달에 오늘이 있으면 비활성화됩니다. 월 선택의 **이번 달**은 표시 중인 연도에 이번 달이 있으면 비활성화됩니다. 버튼이 활성화되어 있으면 현재 날짜가 있는 화면으로 이동합니다.

## 큰 달력 팝업

`w24-picker="workday"`만 지정하면 PC 중앙 팝업, MO 풀팝업이 열립니다. 지정 월만 표시하려면 `w24-picker-month="2026-10"`을 함께 사용합니다. 주말·공휴일 제한을 다시 켜면 선택 목록에서 제한 대상 날짜가 제거됩니다. **적용**은 날짜와 개수를 입력란에 반영하고, **닫기**와 `Esc`는 변경을 취소합니다.

## 선택값 확정

PC 단일 날짜는 날짜 선택 즉시 반영하고 닫힙니다. 그 외 유형은 선택 상태를 표시한 뒤 적용 버튼으로 확정합니다. **적용**을 누르면 입력란에 저장합니다. 적용 전에 닫기 버튼, 바깥 클릭 또는 Esc로 닫으면 기존 확정값을 유지합니다.

업무에서 선택 개수를 제한하려면 다중 날짜 버튼에 `w24-picker-min="1"`, `w24-picker-max="5"`처럼 지정하세요. 범위를 만족할 때만 적용 버튼이 활성화됩니다. 생략하면 선택 개수를 제한하지 않습니다.

## 키보드

- Enter/Space로 열면 선택 날짜 또는 오늘에 포커스가 갑니다. 지정 월이 오늘과 다르면 해당 월 범위의 날짜에 포커스합니다.
- 방향키로 셀을 이동합니다. Home/End는 행의 처음/끝, Page Up/Down은 이전/다음 달(월 선택은 연도), 날짜에서 Shift+Page Up/Down은 이전/다음 연도로 이동합니다.
- Tab과 Shift+Tab은 달력 내부의 활성 조작 요소를 순환합니다. 열기 버튼을 다시 누르거나 Enter/Space로 실행하면 달력이 닫힙니다.
- Enter/Space로 날짜·월을 선택합니다. Escape 또는 닫기로 닫으면 호출 버튼으로 포커스가 돌아옵니다.
- jQuery 3.6.1 환경에서 IE8은 지원할 수 없습니다. 브라우저·스크린리더 조합별 접근성 검증은 별도로 필요합니다.

## 동적 폼

페이지가 준비되면 기존 버튼을 자동 초기화합니다. AJAX로 폼을 추가하면 삽입 직후 `HpDateLip.init(폼요소)`를 호출하세요. 같은 영역에 여러 번 호출해도 같은 버튼의 인스턴스를 재사용합니다. `HpDateLip.init(root)`는 초기화된 인스턴스 배열을 반환합니다. `HpDateLip.get(button)`은 해당 버튼의 인스턴스를 반환하며, 기존 인스턴스가 없으면 초기화합니다. 연결할 기존 텍스트 input이 없으면 `null`을 반환합니다.

```js
var pickerA = HpDateLip.get(jQuery('#dateA')[0]);
var pickerB = HpDateLip.get(jQuery('#dateB')[0]);
```

각 인스턴스는 설정, 선택값 및 임시 선택 상태를 독립적으로 관리합니다. `open()`, `close(false)`, `reset()`으로 개별 객체를 제어할 수 있습니다. 화면에 표시되는 팝업은 기존 동작대로 한 번에 하나입니다. 기존 `work24datepicker:change` 이벤트는 유지됩니다. `$.w24picker` 전역 확장은 제거되었습니다.
