/* w24picker v2.0.0 | HpDateLip | 고용24 PC·MO 공통 데이트피커 | jQuery 3.6.1 */
;(function (window, $) {
    'use strict';

    if (window.HpDateLip) return;

    var trigger = 'button[w24-picker], button[w24-datepicker], button[w24-date-picker], button[data-work24-datepicker]';
    var languages = {
        ko: {
            day: '날짜 선택', month: '월 선택', multi: '다중 날짜 선택', workday: '근무일 선택',
            year: '연도', monthField: '월', prev: '이전', next: '다음',
            today: '오늘', thisMonth: '이번 달', close: '닫기', apply: '적용',
            reset: '초기화', count: '날짜 개수', remove: '삭제',
            days: ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'],
            short: ['일', '월', '화', '수', '목', '금', '토'],
            months: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월']
        },
        en: {
            day: 'Choose date', month: 'Choose month', multi: 'Choose dates', workday: 'Select workdays',
            year: 'Year', monthField: 'Month', prev: 'Previous', next: 'Next',
            today: 'Today', thisMonth: 'This month', close: 'Close', apply: 'Apply',
            reset: 'Reset', count: 'Selected dates', remove: 'Remove',
            days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            short: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
            months: ['January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December']
        }
    };

    HpDateLip.pad = function (number) {
        return number < 10 ? '0' + number : String(number);
    };

    HpDateLip.format = function (date, monthOnly) {
        var month = date.getFullYear() + '-' + HpDateLip.pad(date.getMonth() + 1);
        return monthOnly ? month : month + '-' + HpDateLip.pad(date.getDate());
    };

    HpDateLip.parse = function (value, monthOnly) {
        if (!(monthOnly ? /^\d{4}-\d{2}$/ : /^\d{4}-\d{2}-\d{2}$/).test(value)) return null;
        var parts = value.split('-');
        var date = new Date(+parts[0], +parts[1] - 1, monthOnly ? 1 : +parts[2]);
        return HpDateLip.format(date, monthOnly) === value ? date : null;
    };

    HpDateLip.button = function (text, action, label) {
        var $button = $('<button type="button">').attr('w24-picker-action', action).text(text);
        if (label) $button.attr('aria-label', label);
        return $button;
    };

    var legacyOptionNames = {
        'holiday-add': 'holidays-add',
        'holiday-exclude': 'holidays-exclude',
        'year': 'locked-year',
        'month': 'locked-month',
        'count': 'count-target',
        'skip-weekends': 'disable-weekends',
        'min': 'min-count',
        'max': 'max-count'
    };

    HpDateLip.dateOption = function ($trigger, name) {
        var value = $trigger.attr('w24-picker-' + name);
        if (value !== undefined) return value;

        var legacyName = legacyOptionNames[name] || name;
        value = $trigger.attr('w24-date-' + legacyName);
        return value === undefined ? $trigger.attr('data-dp-' + legacyName) : value;
    };

    HpDateLip.dateList = function ($trigger, attribute) {
        var raw = HpDateLip.dateOption($trigger, attribute) || '';
        return $.grep(raw.split(/[,\s]+/), function (value) { return !!HpDateLip.parse(value, false); });
    };

    HpDateLip.buildHolidays = function ($trigger) {
        var holidays = {};
        var dates = ($.isArray(HpDateLip.holidays) ? HpDateLip.holidays : []).concat(
            HpDateLip.dateList($trigger, 'holidays'),
            HpDateLip.dateList($trigger, 'holiday-add')
        );
        $.each(dates, function (_, value) {
            if (HpDateLip.parse(value, false)) holidays[value] = true;
        });
        $.each(HpDateLip.dateList($trigger, 'holiday-exclude'), function (_, value) {
            delete holidays[value];
        });
        return holidays;
    };

    HpDateLip.prototype.canSelect = function (date) {
        var state = this;
        if (date < state.min || date > state.max) return false;
        if (state.fixedMonth !== null && date.getMonth() !== state.fixedMonth) return false;
        if (state.monthOnly || (state.popup && !state.disableWeekends)) return true;
        var weekday = date.getDay();
        if (state.disableWeekends && (weekday === 0 || weekday === 6)) return false;
        return !state.holidays[HpDateLip.format(date, false)];
    };

    HpDateLip.prototype.findDate = function (date, direction, first, last) {
        var state = this;
        var candidate = new Date(+date);
        first = first || state.min;
        last = last || state.max;
        while (candidate >= first && candidate <= last) {
            if (state.canSelect(candidate)) return candidate;
            candidate.setDate(candidate.getDate() + direction);
        }
        return null;
    };

    HpDateLip.configuredYear = function ($trigger, attribute) {
        var value = HpDateLip.dateOption($trigger, attribute);
        return /^[1-9]\d{3}$/.test(value) ? Number(value) : null;
    };

    HpDateLip.yearBounds = function ($trigger) {
        var min = HpDateLip.configuredYear($trigger, 'min-year');
        var max = HpDateLip.configuredYear($trigger, 'max-year');
        return min && max && min > max ? { min: null, max: null } : { min: min, max: max };
    };

    HpDateLip.yearOptions = function (bounds, year) {
        return {
            min: bounds.min || Math.max(1000, year - 10),
            max: bounds.max || Math.min(9999, year + 10)
        };
    };

    HpDateLip.prototype.updateYearOptions = function (year) {
        var state = this;
        var range = HpDateLip.yearOptions(state.years, year);
        var key = range.min + ':' + range.max;
        if (state.$year.data('yearRange') !== key) {
            state.$year.empty().data('yearRange', key);
            for (var optionYear = range.min; optionYear <= range.max; optionYear++) {
                $('<option>').val(optionYear).text(optionYear + (state.lang === 'ko' ? '년' : '')).appendTo(state.$year);
            }
        }
        state.$year.val(year);
    };

    HpDateLip.isMobile = function () {
        return $('link[rel~="stylesheet"]').filter(function () {
            return /(?:^|\/)w24picker_mo\.css(?:[?#].*)?$/i.test($(this).attr('href') || '');
        }).length > 0;
    };

    HpDateLip.countInput = function ($trigger) {
        var selector = HpDateLip.dateOption($trigger, 'count');
        if (!selector) return $();
        var $scope = $trigger.closest('[w24-picker-scope], [w24-date-scope], [data-dp-scope]');
        if (!$scope.length) $scope = $trigger.closest('form');
        try {
            if ($scope.length) return $scope.find(selector).filter('input').first();
            if (/^#[\w-]+$/.test(selector)) return $(document.getElementById(selector.slice(1))).filter('input');
        } catch (error) {
            // A malformed selector must not stop initialization of the page.
        }
        return $();
    };

    function HpDateLip(element, options) {
        if (!(this instanceof HpDateLip)) return HpDateLip.get(element, options);
        var $trigger = $(element).first();
        if (!$trigger.is(trigger)) throw new TypeError('HpDateLip requires a picker button.');
        var existing = $trigger.data('HpDateLip');
        if (existing) return existing;
        var $display = $trigger.prev('input[type="text"], input:not([type])');
        if (!$display.length) throw new TypeError('HpDateLip requires an existing text input.');
        var state = this;
        state.id = ++HpDateLip._nextId;
        state.namespace = '.HpDateLip' + state.id;
        state.isOpen = false;
        var mode = $trigger.attr('w24-picker');
        if (mode === undefined) mode = $trigger.attr('w24-datepicker');
        if (mode === undefined) mode = $trigger.attr('w24-date-picker');
        if (mode === undefined) mode = $trigger.attr('data-work24-datepicker');
        if (mode === 'multiple') mode = 'multi';
        if (mode !== 'month' && mode !== 'multi' && mode !== 'workday') mode = 'day';
        var workday = mode === 'workday';
        var mobile = options && typeof options.mobile === 'boolean' ? options.mobile : HpDateLip.isMobile();
        var multi = mode === 'multi' || workday;

        var lang = HpDateLip.dateOption($trigger, 'lang') === 'en' ? 'en' : 'ko';
        var $name = $trigger.children('.blind').first();
        var authoredName = $trigger.attr('aria-label') || $trigger.attr('aria-labelledby');
        var buttonText = ($name.length ? $name : $trigger).text().replace(/\s+/g, ' ').trim();
        var label = $trigger.attr('aria-label') || buttonText;
        label = label || $trigger.attr('title');
        if ($display.attr('title') && label) label = $display.attr('title') + ' ' + label;

        var $field = $trigger.parent('.box_ipt, .w24dp_field');
        if (!$field.length) {
            $display.add($trigger).wrapAll('<div class="w24dp_field">');
            $field = $trigger.parent();
        }
        $field.toggleClass('w24dp_field_wide', multi);
        var $value = multi ? $('<input type="hidden">') : $display;
        var disableWeekends = HpDateLip.dateOption($trigger, 'skip-weekends');
        var displayName = $display.attr('name');
        var name = displayName || HpDateLip.dateOption($trigger, 'name');
        var initial = HpDateLip.dateOption($trigger, 'value');
        var hasInitial = initial !== undefined;
        if (initial === undefined) initial = $display.val();
        if (name && multi) {
            $display.removeAttr('name');
            $value.attr('name', name).prop('disabled', $display.prop('disabled')).insertAfter($trigger);
            if ($display.attr('form')) $value.attr('form', $display.attr('form'));
            new MutationObserver(function () {
                $value.prop('disabled', $display.prop('disabled'));
            }).observe($display[0], { attributes: true, attributeFilter: ['disabled'] });
        } else if (name && !displayName) {
            $display.attr('name', name);
        }

        var years = HpDateLip.yearBounds($trigger);
        var monthSetting = HpDateLip.dateOption($trigger, 'month');
        var absoluteMonth = HpDateLip.parse(monthSetting, true);
        var fixedYear = absoluteMonth ? absoluteMonth.getFullYear() : HpDateLip.configuredYear($trigger, 'year');
        var fixedMonth = absoluteMonth ? absoluteMonth.getMonth() :
            (/^(0?[1-9]|1[0-2])$/.test(monthSetting) ? Number(monthSetting) - 1 : null);
        if (mode === 'month' && !years.min && !years.max) years = { min: 1950, max: 2050 };
        if (fixedYear) years = { min: fixedYear, max: fixedYear };
        $.extend(state, {
            $trigger: $trigger, $display: $display, $field: $field, $value: $value, mode: mode, lang: lang, words: languages[lang],
            monthOnly: mode === 'month', multi: multi,
            $countTarget: multi ? HpDateLip.countInput($trigger) : $(),
            years: years,
            min: new Date(years.min || 1000, 0, 1), max: new Date(years.max || 9999, 11, 31),
            fixedYear: fixedYear, fixedMonth: fixedMonth,
            disableWeekends: disableWeekends === undefined ? workday : disableWeekends === 'true',
            mobile: mobile,
            popup: workday,
            holidays: HpDateLip.buildHolidays($trigger),
            label: label || languages[lang][mode], authoredName: authoredName
        });

        if (fixedMonth !== null) {
            state.min = new Date(state.min.getFullYear(), fixedMonth, 1);
            state.max = new Date(state.max.getFullYear(), fixedMonth + 1, 0);
        }

        $trigger.data('HpDateLip', state).attr({
            'aria-haspopup': 'dialog', 'aria-expanded': 'false', lang: lang
        });

        $trigger.addClass('btn_calendar');
        if (!$trigger.attr('type')) $trigger.attr('type', 'button');
        $field.addClass('w24dp_field');
        $display.addClass('w24dp_display');
        if (!$display.attr('placeholder')) {
            $display.attr('placeholder', mode === 'month' ? 'YYYY-MM' : 'YYYY-MM-DD');
        }
        var inputId = $display.attr('id');
        var hasLabel = $display.closest('label').length || (inputId && $('label').filter(function () {
            return this.htmlFor === inputId;
        }).length);
        if (!hasLabel && !$display.attr('aria-label') && !$display.attr('aria-labelledby') && !$display.attr('title')) {
            $display.attr('aria-label', state.label);
        }
        var initialValues = String(initial || '').trim().split(/\s*,\s*/);
        var values = $.grep(initialValues, function (value, index) {
            var date = HpDateLip.parse(value, state.monthOnly);
            return date && state.canSelect(date) && $.inArray(value, initialValues) === index;
        }).sort();
        if (state.multi || values.length || hasInitial) {
            state.setValue(state.multi ? values : values.slice(0, 1));
        } else {
            state.updateTriggerName();
        }
        state.initialValue = state.$value.val();
        state.initialRestriction = state.disableWeekends;
        state.validateInput();
        $display.on('input' + state.namespace + ' change' + state.namespace, function () {
            state.validateInput();
            state.updateTriggerName();
        });
        return state;
    }

    HpDateLip.prototype.setValue = function (values) {
        var state = this;
        var text = values[0] || '';
        if (values.length > 1) {
            text += state.lang === 'ko' ? ' 외 ' + (values.length - 1) + '일' : ' + ' + (values.length - 1) + ' more';
        }
        state.displaySummary = text;
        state.$display.val(text);
        if (state.multi) state.$display[0].setCustomValidity(state.validCount(values.length) ? '' : state.countMessage());
        state.updateTriggerName();
        if (state.multi) {
            state.summaryValues = values.join(',');
            state.$value.val(state.summaryValues);
        }
        state.$countTarget.val(values.length);
    };

    HpDateLip.prototype.validateInput = function () {
        var state = this;
        if (state.multi) {
            state.syncTypedDates();
            return;
        }
        var value = state.$display.val();
        var date = HpDateLip.parse(value, state.monthOnly);
        var hint = state.monthOnly ? 'YYYY-MM' : 'YYYY-MM-DD';
        var message = state.lang === 'ko' ? '선택 가능한 값을 입력해 주세요. ' : 'Enter an available value. ';
        state.$display[0].setCustomValidity(!value || (date && state.canSelect(date)) ? '' : message + hint);
    };

    HpDateLip.prototype.syncTypedDates = function () {
        var state = this;
        var text = state.$display.val().trim();
        if (state.$display.val() === state.displaySummary) text = state.summaryValues;
        var entries = text ? text.split(/\s*,\s*/) : [];
        var values = $.grep(entries, function (entry) {
            var date = HpDateLip.parse(entry, false);
            return date && state.canSelect(date);
        });
        var valid = values.length === entries.length;
        var message = state.lang === 'ko' ?
            '선택할 수 있는 날짜를 YYYY-MM-DD 형식으로 입력하고 쉼표로 구분해 주세요.' :
            'Enter selectable dates in YYYY-MM-DD format, separated by commas.';

        var unique = valid ? $.grep(values, function (entry, index) {
            return $.inArray(entry, values) === index;
        }).sort() : [];
        if (valid && !state.validCount(unique.length)) {
            valid = false;
            message = state.countMessage();
        }
        state.$display[0].setCustomValidity(valid ? '' : message);
        var value = valid ? unique.join(',') : '';
        if (state.$value.val() !== value) state.$value.val(value).trigger('change');
        var count = String(valid ? unique.length : 0);
        if (state.$countTarget.length && state.$countTarget.val() !== count) {
            state.$countTarget.val(count).trigger('change');
        }
    };

    HpDateLip.prototype.updateTriggerName = function () {
        var state = this;
        if (state.authoredName) return;
        var text = state.$display.val();
        state.$trigger.attr('aria-label', text ? state.label + ' ' + text : state.label);
    };

    HpDateLip.describe = function (state, date) {
        var words = state.words;
        var month = words.months[date.getMonth()];
        if (state.lang === 'ko') {
            if (state.monthOnly) return date.getFullYear() + '년 ' + month;
            return date.getFullYear() + '. ' + (date.getMonth() + 1) + '. ' +
                (state.popup ? HpDateLip.pad(date.getDate()) : date.getDate()) + '. ' + words.days[date.getDay()];
        }
        return month + (state.monthOnly ? ' ' : ' ' + date.getDate() + ', ') +
            date.getFullYear() + (state.monthOnly ? '' : ', ' + words.days[date.getDay()]);
    };

    HpDateLip.prototype.position = function () {
        var state = this;
        if (state.modal) return;
        var rect = state.$field[0].getBoundingClientRect();
        var width = state.$dialog.outerWidth();
        var height = state.$dialog.outerHeight();
        var left = Math.max(8, Math.min(rect.left, document.documentElement.clientWidth - width - 8));
        var top = rect.bottom + 4;
        if (top + height > document.documentElement.clientHeight - 8) {
            top = Math.max(8, rect.top - height - 4);
        }
        state.$dialog.css({ left: left, top: top });
    };

    HpDateLip.prototype.clamp = function (date) {
        var state = this;
        return date < state.min ? state.min : date > state.max ? state.max : date;
    };

    HpDateLip.moveMonth = function (date, amount) {
        var target = new Date(date.getFullYear(), date.getMonth() + amount, 1);
        var lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
        target.setDate(Math.min(date.getDate(), lastDay));
        return target;
    };

    HpDateLip.prototype.focusCalendar = function () {
        var state = this;
        var $date = state.$body.find('[tabindex="0"]');
        var target = ($date.length ? $date : state.$dialog.find('[w24-picker-action="close"]'))[0];
        if (target) target.focus();
    };

    HpDateLip.prototype.todayButtonDisabled = function (date) {
        var state = this;
        var today = state.today;
        var sameYear = date.getFullYear() === today.getFullYear();
        var containsToday = sameYear && (state.monthOnly || date.getMonth() === today.getMonth());
        return containsToday || today < state.min || today > state.max ||
            (state.fixedMonth !== null && today.getMonth() !== state.fixedMonth);
    };

    HpDateLip.prototype.render = function (focusDate) {
        var state = this;
        var date = state.cursor;
        var year = date.getFullYear();
        var month = date.getMonth();
        if (!state.canSelect(date)) {
            var first = new Date(year, month, 1);
            var last = new Date(year, month + 1, 0);
            var preferred = state.findDate(date, 1, first, last) || state.findDate(date, -1, first, last);
            if (preferred) state.cursor = date = preferred;
        }
        var words = state.words;
        var count = state.monthOnly ? 12 : 7 * Math.ceil(
            (new Date(year, month, 1).getDay() + new Date(year, month + 1, 0).getDate()) / 7
        );
        var columns = state.monthOnly ? 4 : 7;
        var start = new Date(year, month, 1).getDay();
        var period = state.monthOnly ? String(year) + (state.lang === 'ko' ? '년' : '') :
            HpDateLip.describe({ words: words, lang: state.lang, monthOnly: true }, date);
        if (state.$heading.text() !== period) state.$heading.text(period);

        state.updateYearOptions(year);
        state.$month.val(month);
        var step = state.monthOnly || state.fixedMonth !== null ? 12 : 1;
        state.$prev.prop('disabled', HpDateLip.moveMonth(date, -step).getFullYear() < state.min.getFullYear());
        state.$next.prop('disabled', HpDateLip.moveMonth(date, step).getFullYear() > state.max.getFullYear());
        var current = HpDateLip.format(state.today, state.monthOnly);
        state.$today.prop('disabled', state.todayButtonDisabled(date));

        state.$body.empty();
        var cursorKey = HpDateLip.format(date, state.monthOnly);
        var lastDay = new Date(year, month + 1, 0).getDate();
        var $row;
        for (var i = 0; i < count; i++) {
            if (i % columns === 0) $row = $('<tr>').appendTo(state.$body);
            var item = state.monthOnly ? new Date(year, i, 1) : new Date(year, month, i - start + 1);
            var key = HpDateLip.format(item, state.monthOnly);
            var inPeriod = state.monthOnly || item.getMonth() === month;
            var $cell = $('<td>').appendTo($row);
            if (!inPeriod) continue;

            var enabled = state.canSelect(item);
            var selected = enabled && $.inArray(key, state.draft) !== -1;
            var label = state.monthOnly && state.lang === 'en' ? words.months[i].slice(0, 3) + ' ' + year : HpDateLip.describe(state, item);
            $('<span class="w24dp_date">')
                .text(state.monthOnly ? (state.lang === 'ko' ? words.months[i] : words.months[i].slice(0, 3)) : (state.popup ? HpDateLip.pad(item.getDate()) : item.getDate()))
                .appendTo($cell);

            $cell.attr('aria-label', label);
            if (key === current) $cell.attr('aria-current', state.monthOnly ? 'true' : 'date');
            if (!enabled) {
                $cell.attr('aria-disabled', 'true');
                continue;
            }

            var focused = key === cursorKey;
            $cell.attr({ 'w24-picker-date': key, tabindex: focused ? '0' : '-1', 'aria-selected': String(selected) });
            if (!state.monthOnly && selected) {
                var prev = HpDateLip.format(new Date(item.getFullYear(), item.getMonth(), item.getDate() - 1), false);
                var next = HpDateLip.format(new Date(item.getFullYear(), item.getMonth(), item.getDate() + 1), false);
                $cell.toggleClass('w24dp_joined_prev', i % columns !== 0 &&
                    item.getDate() > 1 && $.inArray(prev, state.draft) !== -1);
                $cell.toggleClass('w24dp_joined_next', i % columns !== columns - 1 && item.getDate() < lastDay &&
                    $.inArray(next, state.draft) !== -1);
            }
        }

        if (focusDate) state.focusCalendar();
    };

    HpDateLip.countOption = function ($trigger, attribute, fallback) {
        var value = HpDateLip.dateOption($trigger, attribute);
        return /^\d+$/.test(value) ? Number(value) : fallback;
    };

    HpDateLip.prototype.canApply = function () {
        var state = this;
        return state.multi ? state.validCount(state.draft.length) : state.draft.length === 1;
    };

    HpDateLip.prototype.validCount = function (count) {
        var state = this;
        return count >= HpDateLip.countOption(state.$trigger, 'min', 0) &&
            count <= HpDateLip.countOption(state.$trigger, 'max', Infinity);
    };

    HpDateLip.prototype.countMessage = function () {
        var state = this;
        var min = HpDateLip.countOption(state.$trigger, 'min', 0);
        var max = HpDateLip.countOption(state.$trigger, 'max', Infinity);
        return state.lang === 'ko' ? '최소 ' + min + '일' + (isFinite(max) ? ', 최대 ' + max + '일' : '') + ' 선택' :
            'Select at least ' + min + (isFinite(max) ? ' and at most ' + max : '') + ' dates';
    };

    HpDateLip.prototype.renderSelection = function () {
        var state = this;
        state.$apply.prop('disabled', !state.canApply());
        if (!state.multi) return;
        state.$count.text((state.popup && state.lang === 'ko' ? '총 ' : '') + state.draft.length + (state.lang === 'ko' ? '일' : ''));
        state.$list.empty();
        $.each(state.draft, function (_, value) {
            var label = state.lang === 'ko' ? value + ' ' + state.words.remove : state.words.remove + ' ' + value;
            $('<li>').append($('<span>').text(value), HpDateLip.button('×', 'remove', label).attr('w24-picker-remove', value))
                .appendTo(state.$list);
        });
    };

    HpDateLip.prototype.close = function (commit, restoreFocus) {
        var state = this;
        if (!state.isOpen) return;
        var previous = state.$value.val();
        if (commit) state.setValue(state.draft);
        state.isOpen = false;
        if (HpDateLip.active === state) HpDateLip.active = null;
        $(window).off(state.namespace);
        state.$layer.remove();
        if (state.modal) {
            state.$background.removeAttr('inert');
            if (!commit) state.disableWeekends = state.originalRestriction;
        }
        state.$trigger.attr('aria-expanded', 'false').removeAttr('aria-controls');
        if (restoreFocus !== false && $.contains(document, state.$trigger[0]) && !state.$trigger.is(':disabled')) state.$trigger[0].focus();
        if (commit && previous !== state.$value.val()) {
            state.$value.trigger('change');
            if (state.multi) state.$display.trigger('change');
            state.$countTarget.trigger('change');
            state.$trigger.trigger('work24datepicker:change', [state.multi ? state.draft.slice() : state.$value.val()]);
        }
    };

    HpDateLip.prototype.select = function (key) {
        var state = this;
        var date = HpDateLip.parse(key, state.monthOnly);
        if (!date || !state.canSelect(date)) return;
        if (!state.multi) {
            state.draft = [key];
            if (!state.mobile && !state.monthOnly) {
                state.close(true);
                return;
            }
        } else {
            var index = $.inArray(key, state.draft);
            if (index === -1) state.draft.push(key);
            else state.draft.splice(index, 1);
            state.draft.sort();
        }
        state.render(true);
        state.renderSelection();
    };

    HpDateLip.prototype.gridKey = function (event) {
        var state = this;
        var date = HpDateLip.parse($(event.target).attr('w24-picker-date'), state.monthOnly);
        if (!date) return;
        var code = event.which || event.keyCode;
        var step = state.monthOnly ? 4 : 7;
        var offset = 0;

        if (code === 13 || code === 32) {
            event.preventDefault();
            event.stopPropagation();
            state.select(HpDateLip.format(date, state.monthOnly));
            return;
        }
        if (code === 37) offset = -1;
        else if (code === 39) offset = 1;
        else if (code === 38) offset = -step;
        else if (code === 40) offset = step;
        else if (code === 36) offset = -(state.monthOnly ? date.getMonth() % step : date.getDay());
        else if (code === 35) offset = step - 1 - (state.monthOnly ? date.getMonth() % step : date.getDay());
        else if (code === 33 || code === 34) {
            date = HpDateLip.moveMonth(date, (code === 33 ? -1 : 1) * (state.monthOnly || state.fixedMonth !== null || event.shiftKey ? 12 : 1));
        } else return;

        event.preventDefault();
        event.stopPropagation();
        if (state.monthOnly) date = HpDateLip.moveMonth(date, offset);
        else date.setDate(date.getDate() + offset);
        var candidate = state.clamp(date);
        if ((!state.monthOnly || state.fixedMonth !== null) && !state.canSelect(candidate)) {
            var direction = code === 36 ? 1 : code === 35 ? -1 : (offset < 0 || code === 33 ? -1 : 1);
            var first = code === 36 ? date : null;
            var last = code === 35 ? date : null;
            if (first) last = new Date(first.getFullYear(), first.getMonth(), first.getDate() + 6);
            else if (last) first = new Date(last.getFullYear(), last.getMonth(), last.getDate() - 6);
            candidate = state.findDate(candidate, direction, first, last);
            if (!candidate) return;
        }
        state.cursor = candidate;
        state.render(true);
    };

    HpDateLip.prototype.handlePopupKey = function (event) {
        var state = this;
        var code = event.which || event.keyCode;
        if (code === 27) {
            event.preventDefault();
            event.stopPropagation();
            state.close(false);
        } else if (code === 9) {
            var $stops = state.$dialog.find('button, select, input, [tabindex="0"]');
            $stops = $stops.filter(':visible:not(:disabled)');
            var index = $stops.index(document.activeElement);
            var next = index < 0 ? (event.shiftKey ? $stops.length - 1 : 0) :
                (index + (event.shiftKey ? -1 : 1) + $stops.length) % $stops.length;
            if (!$stops.length) return;
            event.preventDefault();
            event.stopPropagation();
            $stops[next].focus();
        } else {
            state.gridKey(event);
        }
    };

    HpDateLip.prototype.bind = function () {
        var state = this;
        state.$layer.on('keydown' + state.namespace, function (event) {
            state.handlePopupKey(event);
        }).on('click', function (event) {
            (event.originalEvent || event).HpDateLipInside = true;
            if (state.modal && (event.target === this || $(event.target).is('.dimmed'))) state.close(false);
        }).on('click', '[w24-picker-date]', function () {
            var key = $(this).attr('w24-picker-date');
            var date = HpDateLip.parse(key, state.monthOnly);
            if (!date || !state.canSelect(date)) return;
            state.cursor = date;
            state.select(key);
        }).on('change', '[w24-picker-restriction]', function () {
            state.disableWeekends = this.checked;
            state.draft = $.grep(state.draft, function (key) {
                return state.canSelect(HpDateLip.parse(key, false));
            });
            state.render(false);
            state.renderSelection();
        }).on('change', 'select', function () {
            var month = state.monthOnly || state.fixedMonth !== null ? state.cursor.getMonth() : +state.$month.val();
            var amount = ((state.fixedYear || +state.$year.val()) - state.cursor.getFullYear()) * 12 + month - state.cursor.getMonth();
            state.cursor = state.clamp(HpDateLip.moveMonth(state.cursor, amount));
            state.render(false);
        }).on('click', '[w24-picker-action]', function () {
            var action = $(this).attr('w24-picker-action');
            if (action === 'close') {
                state.close(false);
            } else if (action === 'apply') {
                if (state.canApply()) state.close(true);
            } else if (action === 'remove' || action === 'reset') {
                var index = state.$list.find('button').index(this);
                var value = $(this).attr('w24-picker-remove');
                state.draft = action === 'reset' ? [] : $.grep(state.draft, function (item) { return item !== value; });
                state.render(false);
                state.renderSelection();
                if (action === 'remove') {
                    var $remaining = state.$list.find('button');
                    ($remaining.length ? $remaining.eq(Math.min(index, $remaining.length - 1)) : state.$reset).trigger('focus');
                }
            } else {
                var amount = (action === 'prev' ? -1 : 1) * (state.monthOnly || state.fixedMonth !== null ? 12 : 1);
                state.cursor = state.clamp(action === 'today' ? state.today : HpDateLip.moveMonth(state.cursor, amount));
                state.render(action === 'today');
                if (this.disabled) state.focusCalendar();
            }
        });
    };

    HpDateLip.prototype.open = function () {
        var state = this;
        if (state.isOpen || state.$trigger.is(':disabled') || state.$display.is(':disabled')) return;
        if (HpDateLip.active) HpDateLip.active.close(false, false);
        var words = state.words;
        var now = new Date();
        state.holidays = HpDateLip.buildHolidays(state.$trigger);
        state.today = new Date(now.getFullYear(), now.getMonth(), state.monthOnly ? 1 : now.getDate());
        if (state.multi) state.syncTypedDates();
        state.originalRestriction = state.disableWeekends;
        var current = state.$value.val();
        var selected = HpDateLip.parse(current, state.monthOnly);
        state.draft = state.multi ? (current ? current.split(',') : []) :
            (selected && state.canSelect(selected) ? [current] : []);
        var initial = HpDateLip.parse(state.draft[0], state.monthOnly) || state.today;
        if (state.fixedMonth !== null && initial.getMonth() !== state.fixedMonth) {
            initial = new Date(initial.getFullYear(), state.fixedMonth, 1);
        }
        state.cursor = state.clamp(initial);

        var mobile = state.mobile;
        state.modal = mobile || state.popup;
        var id = 'w24dp_dialog_' + state.id;
        while (document.getElementById(id) || document.getElementById(id + '_heading') || document.getElementById(id + '_title')) id += '_1';
        state.$apply = $();
        state.$layer = $('<div>').addClass(mobile ? 'm_layer' : 'w24dp_layer').appendTo('body');
        state.$dialog = $(mobile ?
            (state.popup ? '<section class="popup_full in_page dvh100">' : '<div class="bottom_layer half_layer type_title">') :
            (state.popup ? '<section class="full_pop large w24dp_dialog w24dp_popup">' : '<div class="w24dp_dialog">'))
            .attr({ id: id, lang: state.lang, role: 'dialog', 'aria-label': state.label })
            .appendTo(state.$layer);
        if (!mobile) state.$dialog.toggleClass('w24dp_month_dialog', state.monthOnly);
        if (state.modal) state.$dialog.attr('aria-modal', 'true');
        var $content = state.$dialog;
        if (mobile) {
            state.$dialog.removeAttr('aria-label').attr('aria-labelledby', id + '_title');
            var title = state.mode === 'workday' ? (state.lang === 'ko' ? '근무일 선택' : 'Select workdays') : words[state.mode];
            var $title = state.popup ? $('<h1>').appendTo($('<div class="popup_header">').appendTo($content)) :
                $('<strong class="title">').appendTo($content);
            $title.attr('id', id + '_title').text(title);
            $content = $('<div>').addClass(state.popup ? 'contents_popup' : 'layer_contents').appendTo(state.$dialog);
            if (!state.popup) $content = $('<div class="contents_area">').appendTo($content);
            $content.addClass('w24dp_content').toggleClass('w24dp_popup', state.popup);
            $('<div class="dimmed" aria-hidden="true">').appendTo(state.$layer);
            state.$layer.show();
            state.$dialog.show();
        } else if (state.popup) {
            state.$layer.addClass('w24dp_popup_layer');
            var $head = $('<div class="head">').appendTo(state.$dialog);
            $('<h1 class="h2_sb">').attr('id', id + '_title')
                .text(state.mode === 'workday' ? (state.lang === 'ko' ? '근무일 선택' : 'Select workdays') : words.multi).appendTo($head);
            state.$dialog.removeAttr('aria-label').attr('aria-labelledby', id + '_title');
            HpDateLip.button('×', 'close', words.close).addClass('closed w24dp_popup_close').appendTo(state.$dialog);
            $content = $('<div class="cont">').appendTo(state.$dialog);
        }
        if (state.popup) {
            var $toolbar = $('<div class="w24dp_popup_toolbar">').appendTo($content);
            var $legend = $('<div class="w24dp_legend">').appendTo($toolbar);
            $('<span class="w24dp_legend_available">').text(state.lang === 'ko' ? '선택 가능일' : 'Available').appendTo($legend);
            $('<span class="w24dp_legend_disabled">').text(state.lang === 'ko' ? '선택 불가능일' : 'Unavailable').appendTo($legend);
            var $label = $('<label class="w24dp_restriction">')
                .text(state.lang === 'ko' ? '주말 및 공휴일 선택 제한' : 'Exclude weekends and holidays').appendTo($toolbar);
            $('<input type="checkbox" w24-picker-restriction>').prop('checked', state.disableWeekends).appendTo($label);
        }
        var $main = $('<div class="w24dp_main">').appendTo($content);
        var $header = $('<div class="w24dp_header">').appendTo($main);
        var moveByYear = state.monthOnly || state.fixedMonth !== null;
        var unit = moveByYear ? words.year : words.monthField;
        var prevLabel = state.lang === 'ko' ? words.prev + ' ' + (moveByYear ? '해' : '달') : words.prev + ' ' + unit.toLowerCase();
        var nextLabel = state.lang === 'ko' ? words.next + ' ' + (moveByYear ? '해' : '달') : words.next + ' ' + unit.toLowerCase();
        var hideNavigation = state.fixedYear && moveByYear;
        state.$prev = HpDateLip.button('‹', 'prev', prevLabel);
        state.$next = HpDateLip.button('›', 'next', nextLabel);
        state.$year = $('<select>').attr('aria-label', words.year);
        state.$month = $('<select>').attr('aria-label', words.monthField);
        if (!hideNavigation) state.$prev.appendTo($header);
        if (state.fixedYear) {
            var yearLabel = String(state.fixedYear) + (state.lang === 'ko' ? '년' : '');
            if (state.fixedMonth !== null) {
                yearLabel = state.popup ? state.fixedYear + '. ' + HpDateLip.pad(state.fixedMonth + 1) :
                    yearLabel + ' ' + words.months[state.fixedMonth];
            }
            $('<span>').text(yearLabel).appendTo($header);
        } else {
            state.$year.appendTo($header);
            if (state.fixedMonth !== null) $('<span>').text(words.months[state.fixedMonth]).appendTo($header);
        }
        if (!state.monthOnly && state.fixedMonth === null) state.$month.appendTo($header);
        if (!hideNavigation) state.$next.appendTo($header);
        else $header.css('justify-content', 'center');
        state.$heading = $('<h2 class="w24dp_sr" aria-live="polite" aria-atomic="true">')
            .attr('id', id + '_heading').appendTo($main);

        $.each(words.months, function (month, label) {
            $('<option>').val(month).text(label).appendTo(state.$month);
        });

        var $grid = $('<table role="grid" class="w24dp_grid">')
            .attr('aria-labelledby', id + '_heading').toggleClass('w24dp_month_grid', state.monthOnly).appendTo($main);
        if (state.multi) $grid.attr('aria-multiselectable', 'true');
        if (!state.monthOnly) {
            var $week = $('<tr>').appendTo($('<thead>').appendTo($grid));
            $.each(words.short, function (index, label) {
                $('<th scope="col">').attr('aria-label', words.days[index]).text(label).appendTo($week);
            });
        }
        state.$body = $('<tbody>').appendTo($grid);
        if (mobile && state.popup) {
            $legend.insertBefore($grid);
            $label.insertAfter($grid);
            $toolbar.remove();
        }
        state.$today = HpDateLip.button(state.monthOnly ? words.thisMonth : words.today, 'today');
        if (!state.popup && !mobile) {
            var $footer = $('<div class="w24dp_footer">').appendTo($main);
            state.$today.appendTo($footer);
            $('<span>').text(HpDateLip.format(state.today, state.monthOnly)).appendTo($footer);
            HpDateLip.button(words.close, 'close').appendTo($footer);
            if (state.monthOnly) {
                state.$apply = HpDateLip.button(words.apply, 'apply').appendTo($footer);
            }
        }

        if (state.multi) {
            var $side = $('<div class="w24dp_side">').appendTo($content);
            var countLabel = state.popup && state.mode === 'workday' && state.lang === 'ko' ? '선택한 근무일' : words.count;
            if (HpDateLip.dateOption(state.$trigger, 'min') || HpDateLip.dateOption(state.$trigger, 'max')) {
                $('<p>').text(state.countMessage()).appendTo($main);
            }
            var $summary = $('<div class="w24dp_summary" aria-live="polite" aria-atomic="true">').text(countLabel).appendTo($side);
            state.$count = $('<strong>').appendTo($summary);
            state.$list = $('<ul class="w24dp_list">').attr('aria-label', countLabel).appendTo($side);
            var $actions = $summary;
            if (!mobile) {
                $actions = state.popup ?
                    $('<div class="box_btn_wrap flex_al_r w24dp_popup_actions">').appendTo($content) :
                    $('<div class="w24dp_footer">').appendTo($side);
                if (state.popup) HpDateLip.button(words.close, 'close').addClass('btn big type01 closed').appendTo($actions);
                state.$apply = HpDateLip.button(words.apply, 'apply').appendTo($actions);
                if (state.popup) state.$apply.addClass('btn big type01 fill');
            }
            state.$reset = HpDateLip.button(words.reset, 'reset').prepend($('<span aria-hidden="true">').text('⟲ '))
                .appendTo(mobile || state.popup ? $summary : $actions);
            if (!mobile && !state.popup) state.$reset.insertBefore(state.$apply);
        }
        if (mobile) {
            var $bar = $('<ul class="btn_group bottom_btn_group">').appendTo(state.$dialog);
            var $first = state.popup ? HpDateLip.button(words.close, 'close').addClass('cancel') : state.$today;
            $first.addClass('btn large white').appendTo($('<li>').appendTo($bar));
            state.$apply = HpDateLip.button(words.apply, 'apply').addClass('btn large blue').appendTo($('<li>').appendTo($bar));
            HpDateLip.button('', 'close', words.close).addClass(state.popup ? 'popup_close layer_close' : 'layer_close')
                .append($('<span class="blind">').text(words.close)).appendTo(state.$dialog);
        }

        HpDateLip.active = state;
        state.isOpen = true;
        if (state.modal) state.$background = state.$layer.siblings().not('[inert], script, style, link').attr('inert', '');
        state.bind();
        state.renderSelection();
        state.$trigger.attr({ 'aria-expanded': 'true', 'aria-controls': id });
        state.render(false);
        state.position();
        state.focusCalendar();
        if (!state.modal) $(window).on('resize' + state.namespace + ' scroll' + state.namespace, function () { state.position(); });
    };

    HpDateLip.prototype.reset = function () {
        if (this.isOpen) this.close(false);
        this.disableWeekends = this.initialRestriction;
        if (this.multi) this.setValue(this.initialValue ? this.initialValue.split(',') : []);
        else this.$display.val(this.initialValue);
        this.validateInput();
        this.updateTriggerName();
    };

    HpDateLip.prototype.toggle = function () {
        if (this.$trigger.is(':disabled') || this.$display.is(':disabled')) return;
        if (this.isOpen) this.close(false);
        else this.open();
    };

    HpDateLip.version = '2.0.0';
    HpDateLip.holidays = [];
    HpDateLip.active = null;
    HpDateLip._nextId = 0;

    HpDateLip.get = function (element, options) {
        var $trigger = $(element).first();
        if (!$trigger.is(trigger)) return null;
        var instance = $trigger.data('HpDateLip');
        if (instance) return instance;
        if (!$trigger.prev('input[type="text"], input:not([type])').length) return null;
        return new HpDateLip($trigger[0], options);
    };

    HpDateLip.init = function (root, options) {
        var $root = $(root || document);
        var instances = [];
        $root.find(trigger).add($root.filter(trigger)).each(function () {
            var instance = HpDateLip.get(this, options);
            if (instance) instances.push(instance);
        });
        return instances;
    };

    window.HpDateLip = HpDateLip;

    $(function () {
        HpDateLip.init(document);
        $(document).on('reset.HpDateLip', 'form', function (event) {
            var $form = $(this);
            window.setTimeout(function () {
                if (event.isDefaultPrevented()) return;
                $form.find(trigger).each(function () {
                    var instance = $(this).data('HpDateLip');
                    if (instance) instance.reset();
                });
            }, 0);
        });
        $(document).on('click.HpDateLip', trigger, function (event) {
            (event.originalEvent || event).HpDateLipInside = true;
            event.preventDefault();
            var instance = HpDateLip.get(this);
            if (instance) instance.toggle();
        }).on('keydown.HpDateLip', trigger, function (event) {
            var instance = HpDateLip.active;
            if (instance && instance.$trigger[0] === this) instance.handlePopupKey(event);
        }).on('click.HpDateLip', function (event) {
            var instance = HpDateLip.active;
            if (!instance || (event.originalEvent || event).HpDateLipInside) return;
            var target = event.target;
            if (target === instance.$trigger[0] || $.contains(instance.$trigger[0], target) ||
                target === instance.$dialog[0] || $.contains(instance.$dialog[0], target)) return;
            var focused = document.activeElement;
            instance.close(false, focused === document.body || $.contains(instance.$dialog[0], focused));
        });
    });
})(window, jQuery);
