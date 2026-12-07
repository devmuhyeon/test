/* w24picker v2.0.0 | HpDateLip | 고용24 PC·MO 공통 데이트피커 | jQuery 3.6.1 */
;(function (window, jQuery) {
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
        var jqButton = jQuery('<button type="button">').attr('w24-picker-action', action).text(text);
        if (label) jqButton.attr('aria-label', label);
        return jqButton;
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

    HpDateLip.dateOption = function (jqTrigger, name) {
        var value = jqTrigger.attr('w24-picker-' + name);
        if (value !== undefined) return value;

        var legacyName = legacyOptionNames[name] || name;
        value = jqTrigger.attr('w24-date-' + legacyName);
        return value === undefined ? jqTrigger.attr('data-dp-' + legacyName) : value;
    };

    HpDateLip.dateList = function (jqTrigger, attribute) {
        var raw = HpDateLip.dateOption(jqTrigger, attribute) || '';
        return jQuery.grep(raw.split(/[,\s]+/), function (value) { return !!HpDateLip.parse(value, false); });
    };

    HpDateLip.buildHolidays = function (jqTrigger) {
        var holidays = {};
        var dates = (jQuery.isArray(HpDateLip.holidays) ? HpDateLip.holidays : []).concat(
            HpDateLip.dateList(jqTrigger, 'holidays'),
            HpDateLip.dateList(jqTrigger, 'holiday-add')
        );
        jQuery.each(dates, function (_, value) {
            if (HpDateLip.parse(value, false)) holidays[value] = true;
        });
        jQuery.each(HpDateLip.dateList(jqTrigger, 'holiday-exclude'), function (_, value) {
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

    HpDateLip.configuredYear = function (jqTrigger, attribute) {
        var value = HpDateLip.dateOption(jqTrigger, attribute);
        return /^[1-9]\d{3}$/.test(value) ? Number(value) : null;
    };

    HpDateLip.yearBounds = function (jqTrigger) {
        var min = HpDateLip.configuredYear(jqTrigger, 'min-year');
        var max = HpDateLip.configuredYear(jqTrigger, 'max-year');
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
        if (state.jqYear.data('yearRange') !== key) {
            state.jqYear.empty().data('yearRange', key);
            for (var optionYear = range.min; optionYear <= range.max; optionYear++) {
                jQuery('<option>').val(optionYear).text(optionYear + (state.lang === 'ko' ? '년' : '')).appendTo(state.jqYear);
            }
        }
        state.jqYear.val(year);
    };

    HpDateLip.isMobile = function () {
        return jQuery('link[rel~="stylesheet"]').filter(function () {
            return /(?:^|\/)w24picker_mo\.css(?:[?#].*)?$/i.test(jQuery(this).attr('href') || '');
        }).length > 0;
    };

    HpDateLip.mode = function (jqTrigger) {
        var mode = jqTrigger.attr('w24-picker');
        if (mode === undefined) mode = jqTrigger.attr('w24-datepicker');
        if (mode === undefined) mode = jqTrigger.attr('w24-date-picker');
        if (mode === undefined) mode = jqTrigger.attr('data-work24-datepicker');
        if (mode === 'multiple') mode = 'multi';
        if (mode !== 'month' && mode !== 'multi' && mode !== 'workday') mode = 'day';
        return mode;
    };

    HpDateLip.countInput = function (jqTrigger) {
        var selector = HpDateLip.dateOption(jqTrigger, 'count');
        var scopeSelector = '[w24-picker-scope], [w24-date-scope], [data-dp-scope]';
        var jqScope = jqTrigger.closest(scopeSelector);
        if (!selector) {
            var attribute = 'w24-picker-target';
            var key = jqTrigger.attr(attribute) || '';
            var matches = function () {
                return (jQuery(this).attr(attribute) || '') === key;
            };
            var inScope = function () {
                return jQuery(this).closest(scopeSelector)[0] === jqScope[0];
            };
            var targets = jqScope.find('input[' + attribute + ']').filter(matches).filter(inScope);
            var local = targets.length > 0;

            if (!local) {
                if (!key) return jQuery();
                targets = jQuery('input[' + attribute + ']').filter(matches);
            }

            var owners = (local ? jqScope.find(trigger).filter(inScope) : jQuery(trigger))
                .filter(matches).filter(function () {
                    var button = jQuery(this);
                    var mode = HpDateLip.mode(button);
                    return (mode === 'multi' || mode === 'workday') && !HpDateLip.dateOption(button, 'count');
                });

            return targets.length === 1 && owners.length === 1 ? targets : jQuery();
        }
        if (!jqScope.length) jqScope = jqTrigger.closest('form');
        try {
            if (jqScope.length) return jqScope.find(selector).filter('input').first();
            if (/^#[\w-]+$/.test(selector)) return jQuery(document.getElementById(selector.slice(1))).filter('input');
        } catch (error) {
            // A malformed selector must not stop initialization of the page.
        }
        return jQuery();
    };

    function HpDateLip(element, options) {
        if (!(this instanceof HpDateLip)) return HpDateLip.get(element, options);
        var jqTrigger = jQuery(element).first();
        if (!jqTrigger.is(trigger)) throw new TypeError('HpDateLip requires a picker button.');
        var existing = jqTrigger.data('HpDateLip');
        if (existing) return existing;
        var jqDisplay = jqTrigger.prev('input[type="text"], input:not([type])');
        if (!jqDisplay.length) throw new TypeError('HpDateLip requires an existing text input.');
        var state = this;
        state.id = ++HpDateLip._nextId;
        state.namespace = '.HpDateLip' + state.id;
        state.isOpen = false;
        var mode = HpDateLip.mode(jqTrigger);
        var workday = mode === 'workday';
        var mobile = options && typeof options.mobile === 'boolean' ? options.mobile : HpDateLip.isMobile();
        var multi = mode === 'multi' || workday;

        var lang = HpDateLip.dateOption(jqTrigger, 'lang') === 'en' ? 'en' : 'ko';
        var jqName = jqTrigger.children('.blind').first();
        var authoredName = jqTrigger.attr('aria-label') || jqTrigger.attr('aria-labelledby');
        var buttonText = (jqName.length ? jqName : jqTrigger).text().replace(/\s+/g, ' ').trim();
        var label = jqTrigger.attr('aria-label') || buttonText;
        label = label || jqTrigger.attr('title');
        if (jqDisplay.attr('title') && label) label = jqDisplay.attr('title') + ' ' + label;

        var jqField = jqTrigger.parent('.box_ipt, .w24dp_field');
        if (!jqField.length) {
            jqDisplay.add(jqTrigger).wrapAll('<div class="w24dp_field">');
            jqField = jqTrigger.parent();
        }
        jqField.toggleClass('w24dp_field_wide', multi);
        var jqValue = multi ? jQuery('<input type="hidden">') : jqDisplay;
        var disableWeekends = HpDateLip.dateOption(jqTrigger, 'skip-weekends');
        var displayName = jqDisplay.attr('name');
        var name = displayName || HpDateLip.dateOption(jqTrigger, 'name');
        var initial = HpDateLip.dateOption(jqTrigger, 'value');
        var hasInitial = initial !== undefined;
        if (initial === undefined) initial = jqDisplay.val();
        if (name && multi) {
            jqDisplay.removeAttr('name');
            jqValue.attr('name', name).prop('disabled', jqDisplay.prop('disabled')).insertAfter(jqTrigger);
            if (jqDisplay.attr('form')) jqValue.attr('form', jqDisplay.attr('form'));
            new MutationObserver(function () {
                jqValue.prop('disabled', jqDisplay.prop('disabled'));
            }).observe(jqDisplay[0], { attributes: true, attributeFilter: ['disabled'] });
        } else if (name && !displayName) {
            jqDisplay.attr('name', name);
        }

        var years = HpDateLip.yearBounds(jqTrigger);
        var monthSetting = HpDateLip.dateOption(jqTrigger, 'month');
        var absoluteMonth = HpDateLip.parse(monthSetting, true);
        var fixedYear = absoluteMonth ? absoluteMonth.getFullYear() : HpDateLip.configuredYear(jqTrigger, 'year');
        var fixedMonth = absoluteMonth ? absoluteMonth.getMonth() :
            (/^(0?[1-9]|1[0-2])$/.test(monthSetting) ? Number(monthSetting) - 1 : null);
        if (mode === 'month' && !years.min && !years.max) years = { min: 1950, max: 2050 };
        if (fixedYear) years = { min: fixedYear, max: fixedYear };
        jQuery.extend(state, {
            jqTrigger: jqTrigger, jqDisplay: jqDisplay, jqField: jqField, jqValue: jqValue, mode: mode, lang: lang, words: languages[lang],
            monthOnly: mode === 'month', multi: multi,
            jqCountTarget: multi ? HpDateLip.countInput(jqTrigger) : jQuery(),
            years: years,
            min: new Date(years.min || 1000, 0, 1), max: new Date(years.max || 9999, 11, 31),
            fixedYear: fixedYear, fixedMonth: fixedMonth,
            disableWeekends: disableWeekends === undefined ? workday : disableWeekends === 'true',
            mobile: mobile,
            popup: workday,
            holidays: HpDateLip.buildHolidays(jqTrigger),
            label: label || languages[lang][mode], authoredName: authoredName
        });

        if (fixedMonth !== null) {
            state.min = new Date(state.min.getFullYear(), fixedMonth, 1);
            state.max = new Date(state.max.getFullYear(), fixedMonth + 1, 0);
        }

        jqTrigger.data('HpDateLip', state).attr({
            'aria-haspopup': 'dialog', 'aria-expanded': 'false', lang: lang
        });

        jqTrigger.addClass('btn_calendar');
        if (!jqTrigger.attr('type')) jqTrigger.attr('type', 'button');
        jqField.addClass('w24dp_field');
        jqDisplay.addClass('w24dp_display');
        if (!jqDisplay.attr('placeholder')) {
            jqDisplay.attr('placeholder', mode === 'month' ? 'YYYY-MM' : 'YYYY-MM-DD');
        }
        var inputId = jqDisplay.attr('id');
        var hasLabel = jqDisplay.closest('label').length || (inputId && jQuery('label').filter(function () {
            return this.htmlFor === inputId;
        }).length);
        if (!hasLabel && !jqDisplay.attr('aria-label') && !jqDisplay.attr('aria-labelledby') && !jqDisplay.attr('title')) {
            jqDisplay.attr('aria-label', state.label);
        }
        var initialValues = String(initial || '').trim().split(/\s*,\s*/);
        var values = jQuery.grep(initialValues, function (value, index) {
            var date = HpDateLip.parse(value, state.monthOnly);
            return date && state.canSelect(date) && jQuery.inArray(value, initialValues) === index;
        }).sort();
        if (state.multi || values.length || hasInitial) {
            state.setValue(state.multi ? values : values.slice(0, 1));
        } else {
            state.updateTriggerName();
        }
        state.initialValue = state.jqValue.val();
        state.initialRestriction = state.disableWeekends;
        state.validateInput();
        jqDisplay.on('input' + state.namespace + ' change' + state.namespace, function () {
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
        state.jqDisplay.val(text);
        if (state.multi) state.jqDisplay[0].setCustomValidity(state.validCount(values.length) ? '' : state.countMessage());
        state.updateTriggerName();
        if (state.multi) {
            state.summaryValues = values.join(',');
            state.jqValue.val(state.summaryValues);
        }
        state.jqCountTarget.val(values.length);
    };

    HpDateLip.prototype.validateInput = function () {
        var state = this;
        if (state.multi) {
            state.syncTypedDates();
            return;
        }
        var value = state.jqDisplay.val();
        var date = HpDateLip.parse(value, state.monthOnly);
        var hint = state.monthOnly ? 'YYYY-MM' : 'YYYY-MM-DD';
        var message = state.lang === 'ko' ? '선택 가능한 값을 입력해 주세요. ' : 'Enter an available value. ';
        state.jqDisplay[0].setCustomValidity(!value || (date && state.canSelect(date)) ? '' : message + hint);
    };

    HpDateLip.prototype.syncTypedDates = function () {
        var state = this;
        var text = state.jqDisplay.val().trim();
        if (state.jqDisplay.val() === state.displaySummary) text = state.summaryValues;
        var entries = text ? text.split(/\s*,\s*/) : [];
        var values = jQuery.grep(entries, function (entry) {
            var date = HpDateLip.parse(entry, false);
            return date && state.canSelect(date);
        });
        var valid = values.length === entries.length;
        var message = state.lang === 'ko' ?
            '선택할 수 있는 날짜를 YYYY-MM-DD 형식으로 입력하고 쉼표로 구분해 주세요.' :
            'Enter selectable dates in YYYY-MM-DD format, separated by commas.';

        var unique = valid ? jQuery.grep(values, function (entry, index) {
            return jQuery.inArray(entry, values) === index;
        }).sort() : [];
        if (valid && !state.validCount(unique.length)) {
            valid = false;
            message = state.countMessage();
        }
        state.jqDisplay[0].setCustomValidity(valid ? '' : message);
        var value = valid ? unique.join(',') : '';
        if (state.jqValue.val() !== value) state.jqValue.val(value).trigger('change');
        var count = String(valid ? unique.length : 0);
        if (state.jqCountTarget.length && state.jqCountTarget.val() !== count) {
            state.jqCountTarget.val(count).trigger('change');
        }
    };

    HpDateLip.prototype.updateTriggerName = function () {
        var state = this;
        if (state.authoredName) return;
        var text = state.jqDisplay.val();
        state.jqTrigger.attr('aria-label', text ? state.label + ' ' + text : state.label);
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
        var rect = state.jqField[0].getBoundingClientRect();
        var width = state.jqDialog.outerWidth();
        var height = state.jqDialog.outerHeight();
        var left = Math.max(8, Math.min(rect.left, document.documentElement.clientWidth - width - 8));
        var top = rect.bottom + 4;
        if (top + height > document.documentElement.clientHeight - 8) {
            top = Math.max(8, rect.top - height - 4);
        }
        state.jqDialog.css({ left: left, top: top });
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
        var jqDate = state.jqBody.find('[tabindex="0"]');
        var target = (jqDate.length ? jqDate : state.jqDialog.find('[w24-picker-action="close"]'))[0];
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
        if (state.jqHeading.text() !== period) state.jqHeading.text(period);

        state.updateYearOptions(year);
        state.jqMonth.val(month);
        var step = state.monthOnly || state.fixedMonth !== null ? 12 : 1;
        state.jqPrev.prop('disabled', HpDateLip.moveMonth(date, -step).getFullYear() < state.min.getFullYear());
        state.jqNext.prop('disabled', HpDateLip.moveMonth(date, step).getFullYear() > state.max.getFullYear());
        var current = HpDateLip.format(state.today, state.monthOnly);
        state.jqToday.prop('disabled', state.todayButtonDisabled(date));

        state.jqBody.empty();
        var cursorKey = HpDateLip.format(date, state.monthOnly);
        var lastDay = new Date(year, month + 1, 0).getDate();
        var jqRow;
        for (var i = 0; i < count; i++) {
            if (i % columns === 0) jqRow = jQuery('<tr>').appendTo(state.jqBody);
            var item = state.monthOnly ? new Date(year, i, 1) : new Date(year, month, i - start + 1);
            var key = HpDateLip.format(item, state.monthOnly);
            var inPeriod = state.monthOnly || item.getMonth() === month;
            var jqCell = jQuery('<td>').appendTo(jqRow);
            if (!inPeriod) continue;

            var enabled = state.canSelect(item);
            var selected = enabled && jQuery.inArray(key, state.draft) !== -1;
            var label = state.monthOnly && state.lang === 'en' ? words.months[i].slice(0, 3) + ' ' + year : HpDateLip.describe(state, item);
            jQuery('<span class="w24dp_date">')
                .text(state.monthOnly ? (state.lang === 'ko' ? words.months[i] : words.months[i].slice(0, 3)) : (state.popup ? HpDateLip.pad(item.getDate()) : item.getDate()))
                .appendTo(jqCell);

            jqCell.attr('aria-label', label);
            if (key === current) jqCell.attr('aria-current', state.monthOnly ? 'true' : 'date');
            if (!enabled) {
                jqCell.attr('aria-disabled', 'true');
                continue;
            }

            var focused = key === cursorKey;
            jqCell.attr({ 'w24-picker-date': key, tabindex: focused ? '0' : '-1', 'aria-selected': String(selected) });
            if (!state.monthOnly && selected) {
                var prev = HpDateLip.format(new Date(item.getFullYear(), item.getMonth(), item.getDate() - 1), false);
                var next = HpDateLip.format(new Date(item.getFullYear(), item.getMonth(), item.getDate() + 1), false);
                jqCell.toggleClass('w24dp_joined_prev', i % columns !== 0 &&
                    item.getDate() > 1 && jQuery.inArray(prev, state.draft) !== -1);
                jqCell.toggleClass('w24dp_joined_next', i % columns !== columns - 1 && item.getDate() < lastDay &&
                    jQuery.inArray(next, state.draft) !== -1);
            }
        }

        if (focusDate) state.focusCalendar();
    };

    HpDateLip.countOption = function (jqTrigger, attribute, fallback) {
        var value = HpDateLip.dateOption(jqTrigger, attribute);
        return /^\d+$/.test(value) ? Number(value) : fallback;
    };

    HpDateLip.prototype.canApply = function () {
        var state = this;
        return state.multi ? state.validCount(state.draft.length) : state.draft.length === 1;
    };

    HpDateLip.prototype.validCount = function (count) {
        var state = this;
        return count >= HpDateLip.countOption(state.jqTrigger, 'min', 0) &&
            count <= HpDateLip.countOption(state.jqTrigger, 'max', Infinity);
    };

    HpDateLip.prototype.countMessage = function () {
        var state = this;
        var min = HpDateLip.countOption(state.jqTrigger, 'min', 0);
        var max = HpDateLip.countOption(state.jqTrigger, 'max', Infinity);
        return state.lang === 'ko' ? '최소 ' + min + '일' + (isFinite(max) ? ', 최대 ' + max + '일' : '') + ' 선택' :
            'Select at least ' + min + (isFinite(max) ? ' and at most ' + max : '') + ' dates';
    };

    HpDateLip.prototype.renderSelection = function () {
        var state = this;
        state.jqApply.prop('disabled', !state.canApply());
        if (!state.multi) return;
        state.jqCount.text((state.popup && state.lang === 'ko' ? '총 ' : '') + state.draft.length + (state.lang === 'ko' ? '일' : ''));
        state.jqList.empty();
        jQuery.each(state.draft, function (_, value) {
            var label = state.lang === 'ko' ? value + ' ' + state.words.remove : state.words.remove + ' ' + value;
            jQuery('<li>').append(jQuery('<span>').text(value), HpDateLip.button('×', 'remove', label).attr('w24-picker-remove', value))
                .appendTo(state.jqList);
        });
    };

    HpDateLip.prototype.close = function (commit, restoreFocus) {
        var state = this;
        if (!state.isOpen) return;
        var previous = state.jqValue.val();
        if (commit) state.setValue(state.draft);
        state.isOpen = false;
        if (HpDateLip.active === state) HpDateLip.active = null;
        jQuery(window).off(state.namespace);
        state.jqLayer.remove();
        if (state.modal) {
            state.jqBackground.removeAttr('inert');
            if (!commit) state.disableWeekends = state.originalRestriction;
        }
        state.jqTrigger.attr('aria-expanded', 'false').removeAttr('aria-controls');
        if (restoreFocus !== false && jQuery.contains(document, state.jqTrigger[0]) && !state.jqTrigger.is(':disabled')) state.jqTrigger[0].focus();
        if (commit && previous !== state.jqValue.val()) {
            state.jqValue.trigger('change');
            if (state.multi) state.jqDisplay.trigger('change');
            state.jqCountTarget.trigger('change');
            state.jqTrigger.trigger('work24datepicker:change', [state.multi ? state.draft.slice() : state.jqValue.val()]);
        }
    };

    HpDateLip.prototype.select = function (key) {
        var state = this;
        var date = HpDateLip.parse(key, state.monthOnly);
        if (!date || !state.canSelect(date)) return;
        if (!state.multi) {
            state.draft = [key];
            if (state.monthOnly || !state.mobile) {
                state.close(true);
                return;
            }
        } else {
            var index = jQuery.inArray(key, state.draft);
            if (index === -1) state.draft.push(key);
            else state.draft.splice(index, 1);
            state.draft.sort();
        }
        state.render(true);
        state.renderSelection();
    };

    HpDateLip.prototype.gridKey = function (event) {
        var state = this;
        var date = HpDateLip.parse(jQuery(event.target).attr('w24-picker-date'), state.monthOnly);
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
            var jqStops = state.jqDialog.find('button, select, input, [tabindex="0"]');
            jqStops = jqStops.filter(':visible:not(:disabled)');
            var index = jqStops.index(document.activeElement);
            var next = index < 0 ? (event.shiftKey ? jqStops.length - 1 : 0) :
                (index + (event.shiftKey ? -1 : 1) + jqStops.length) % jqStops.length;
            if (!jqStops.length) return;
            event.preventDefault();
            event.stopPropagation();
            jqStops[next].focus();
        } else {
            state.gridKey(event);
        }
    };

    HpDateLip.prototype.bind = function () {
        var state = this;
        state.jqLayer.on('keydown' + state.namespace, function (event) {
            state.handlePopupKey(event);
        }).on('click', function (event) {
            (event.originalEvent || event).HpDateLipInside = true;
            if (state.modal && (event.target === this || jQuery(event.target).is('.dimmed'))) state.close(false);
        }).on('click', '[w24-picker-date]', function () {
            var key = jQuery(this).attr('w24-picker-date');
            var date = HpDateLip.parse(key, state.monthOnly);
            if (!date || !state.canSelect(date)) return;
            state.cursor = date;
            state.select(key);
        }).on('change', '[w24-picker-restriction]', function () {
            state.disableWeekends = this.checked;
            state.draft = jQuery.grep(state.draft, function (key) {
                return state.canSelect(HpDateLip.parse(key, false));
            });
            state.render(false);
            state.renderSelection();
        }).on('change', 'select', function () {
            var month = state.monthOnly || state.fixedMonth !== null ? state.cursor.getMonth() : +state.jqMonth.val();
            var amount = ((state.fixedYear || +state.jqYear.val()) - state.cursor.getFullYear()) * 12 + month - state.cursor.getMonth();
            state.cursor = state.clamp(HpDateLip.moveMonth(state.cursor, amount));
            state.render(false);
        }).on('click', '[w24-picker-action]', function () {
            var action = jQuery(this).attr('w24-picker-action');
            if (action === 'close') {
                state.close(false);
            } else if (action === 'apply') {
                if (state.canApply()) state.close(true);
            } else if (action === 'remove' || action === 'reset') {
                var index = state.jqList.find('button').index(this);
                var value = jQuery(this).attr('w24-picker-remove');
                state.draft = action === 'reset' ? [] : jQuery.grep(state.draft, function (item) { return item !== value; });
                state.render(false);
                state.renderSelection();
                if (action === 'remove') {
                    var jqRemaining = state.jqList.find('button');
                    (jqRemaining.length ? jqRemaining.eq(Math.min(index, jqRemaining.length - 1)) : state.jqReset).trigger('focus');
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
        if (state.isOpen || state.jqTrigger.is(':disabled') || state.jqDisplay.is(':disabled')) return;
        if (HpDateLip.active) HpDateLip.active.close(false, false);
        var words = state.words;
        var now = new Date();
        state.holidays = HpDateLip.buildHolidays(state.jqTrigger);
        state.today = new Date(now.getFullYear(), now.getMonth(), state.monthOnly ? 1 : now.getDate());
        if (state.multi) state.syncTypedDates();
        state.originalRestriction = state.disableWeekends;
        var current = state.jqValue.val();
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
        state.jqApply = jQuery();
        state.jqLayer = jQuery('<div>').addClass(mobile ? 'm_layer' : 'w24dp_layer').appendTo('body');
        state.jqDialog = jQuery(mobile ?
            (state.popup ? '<section class="popup_full in_page dvh100">' : '<div class="bottom_layer half_layer type_title">') :
            (state.popup ? '<section class="full_pop large w24dp_dialog w24dp_popup">' : '<div class="w24dp_dialog">'))
            .attr({ id: id, lang: state.lang, role: 'dialog', 'aria-label': state.label })
            .appendTo(state.jqLayer);
        if (!mobile) state.jqDialog.toggleClass('w24dp_month_dialog', state.monthOnly);
        if (state.modal) state.jqDialog.attr('aria-modal', 'true');
        var jqContent = state.jqDialog;
        if (mobile) {
            state.jqDialog.removeAttr('aria-label').attr('aria-labelledby', id + '_title');
            var title = state.mode === 'workday' ? (state.lang === 'ko' ? '근무일 선택' : 'Select workdays') : words[state.mode];
            var jqTitle = state.popup ? jQuery('<h1>').appendTo(jQuery('<div class="popup_header">').appendTo(jqContent)) :
                jQuery('<strong class="title">').appendTo(jqContent);
            jqTitle.attr('id', id + '_title').text(title);
            jqContent = jQuery('<div>').addClass(state.popup ? 'contents_popup' : 'layer_contents').appendTo(state.jqDialog);
            if (!state.popup) jqContent = jQuery('<div class="contents_area">').appendTo(jqContent);
            jqContent.addClass('w24dp_content').toggleClass('w24dp_popup', state.popup);
            jQuery('<div class="dimmed" aria-hidden="true">').appendTo(state.jqLayer);
            state.jqLayer.show();
            state.jqDialog.show();
        } else if (state.popup) {
            state.jqLayer.addClass('w24dp_popup_layer');
            var jqHead = jQuery('<div class="head">').appendTo(state.jqDialog);
            jQuery('<h1 class="h2_sb">').attr('id', id + '_title')
                .text(state.mode === 'workday' ? (state.lang === 'ko' ? '근무일 선택' : 'Select workdays') : words.multi).appendTo(jqHead);
            state.jqDialog.removeAttr('aria-label').attr('aria-labelledby', id + '_title');
            HpDateLip.button('×', 'close', words.close).addClass('closed w24dp_popup_close').appendTo(state.jqDialog);
            jqContent = jQuery('<div class="cont">').appendTo(state.jqDialog);
        }
        if (state.popup) {
            var jqToolbar = jQuery('<div class="w24dp_popup_toolbar">').appendTo(jqContent);
            var jqLegend = jQuery('<div class="w24dp_legend">').appendTo(jqToolbar);
            jQuery('<span class="w24dp_legend_available">').text(state.lang === 'ko' ? '선택 가능일' : 'Available').appendTo(jqLegend);
            jQuery('<span class="w24dp_legend_disabled">').text(state.lang === 'ko' ? '선택 불가능일' : 'Unavailable').appendTo(jqLegend);
            var jqLabel = jQuery('<label class="w24dp_restriction">')
                .text(state.lang === 'ko' ? '주말 및 공휴일 선택 제한' : 'Exclude weekends and holidays').appendTo(jqToolbar);
            jQuery('<input type="checkbox" w24-picker-restriction>').prop('checked', state.disableWeekends).appendTo(jqLabel);
        }
        var jqMain = jQuery('<div class="w24dp_main">').appendTo(jqContent);
        var jqHeader = jQuery('<div class="w24dp_header">').appendTo(jqMain);
        var moveByYear = state.monthOnly || state.fixedMonth !== null;
        var unit = moveByYear ? words.year : words.monthField;
        var prevLabel = state.lang === 'ko' ? words.prev + ' ' + (moveByYear ? '해' : '달') : words.prev + ' ' + unit.toLowerCase();
        var nextLabel = state.lang === 'ko' ? words.next + ' ' + (moveByYear ? '해' : '달') : words.next + ' ' + unit.toLowerCase();
        var hideNavigation = state.fixedYear && moveByYear;
        state.jqPrev = HpDateLip.button('‹', 'prev', prevLabel);
        state.jqNext = HpDateLip.button('›', 'next', nextLabel);
        state.jqYear = jQuery('<select>').attr('aria-label', words.year);
        state.jqMonth = jQuery('<select>').attr('aria-label', words.monthField);
        if (!hideNavigation) state.jqPrev.appendTo(jqHeader);
        if (state.fixedYear) {
            var yearLabel = String(state.fixedYear) + (state.lang === 'ko' ? '년' : '');
            if (state.fixedMonth !== null) {
                yearLabel = state.popup ? state.fixedYear + '. ' + HpDateLip.pad(state.fixedMonth + 1) :
                    yearLabel + ' ' + words.months[state.fixedMonth];
            }
            jQuery('<span>').text(yearLabel).appendTo(jqHeader);
        } else {
            state.jqYear.appendTo(jqHeader);
            if (state.fixedMonth !== null) jQuery('<span>').text(words.months[state.fixedMonth]).appendTo(jqHeader);
        }
        if (!state.monthOnly && state.fixedMonth === null) state.jqMonth.appendTo(jqHeader);
        if (!hideNavigation) state.jqNext.appendTo(jqHeader);
        else jqHeader.css('justify-content', 'center');
        state.jqHeading = jQuery('<h2 class="w24dp_sr" aria-live="polite" aria-atomic="true">')
            .attr('id', id + '_heading').appendTo(jqMain);

        jQuery.each(words.months, function (month, label) {
            jQuery('<option>').val(month).text(label).appendTo(state.jqMonth);
        });

        var jqGrid = jQuery('<table role="grid" class="w24dp_grid">')
            .attr('aria-labelledby', id + '_heading').toggleClass('w24dp_month_grid', state.monthOnly).appendTo(jqMain);
        if (state.multi) jqGrid.attr('aria-multiselectable', 'true');
        if (!state.monthOnly) {
            var jqWeek = jQuery('<tr>').appendTo(jQuery('<thead>').appendTo(jqGrid));
            jQuery.each(words.short, function (index, label) {
                jQuery('<th scope="col">').attr('aria-label', words.days[index]).text(label).appendTo(jqWeek);
            });
        }
        state.jqBody = jQuery('<tbody>').appendTo(jqGrid);
        if (mobile && state.popup) {
            jqLegend.insertBefore(jqGrid);
            jqLabel.insertAfter(jqGrid);
            jqToolbar.remove();
        }
        state.jqToday = HpDateLip.button(state.monthOnly ? words.thisMonth : words.today, 'today');
        if (!state.popup && !mobile) {
            var jqFooter = jQuery('<div class="w24dp_footer">').appendTo(jqMain);
            state.jqToday.appendTo(jqFooter);
            jQuery('<span>').text(HpDateLip.format(state.today, state.monthOnly)).appendTo(jqFooter);
            HpDateLip.button(words.close, 'close').appendTo(jqFooter);
        }

        if (state.multi) {
            var jqSide = jQuery('<div class="w24dp_side">').appendTo(jqContent);
            var countLabel = state.popup && state.mode === 'workday' && state.lang === 'ko' ? '선택한 근무일' : words.count;
            if (HpDateLip.dateOption(state.jqTrigger, 'min') || HpDateLip.dateOption(state.jqTrigger, 'max')) {
                jQuery('<p>').text(state.countMessage()).appendTo(jqMain);
            }
            var jqSummary = jQuery('<div class="w24dp_summary" aria-live="polite" aria-atomic="true">').text(countLabel).appendTo(jqSide);
            state.jqCount = jQuery('<strong>').appendTo(jqSummary);
            state.jqList = jQuery('<ul class="w24dp_list">').attr('aria-label', countLabel).appendTo(jqSide);
            var jqActions = jqSummary;
            if (!mobile) {
                jqActions = state.popup ?
                    jQuery('<div class="box_btn_wrap flex_al_r w24dp_popup_actions">').appendTo(jqContent) :
                    jQuery('<div class="w24dp_footer">').appendTo(jqSide);
                if (state.popup) HpDateLip.button(words.close, 'close').addClass('btn big type01 closed').appendTo(jqActions);
                state.jqApply = HpDateLip.button(words.apply, 'apply').appendTo(jqActions);
                if (state.popup) state.jqApply.addClass('btn big type01 fill');
            }
            state.jqReset = HpDateLip.button(words.reset, 'reset').prepend(jQuery('<span aria-hidden="true">').text('⟲ '))
                .appendTo(mobile || state.popup ? jqSummary : jqActions);
            if (!mobile && !state.popup) state.jqReset.insertBefore(state.jqApply);
        }
        if (mobile) {
            var jqBar = jQuery('<ul class="btn_group bottom_btn_group">').appendTo(state.jqDialog);
            var jqFirst = state.popup ? HpDateLip.button(words.close, 'close').addClass('cancel') : state.jqToday;
            jqFirst.addClass('btn large white').appendTo(jQuery('<li>').appendTo(jqBar));
            if (!state.monthOnly) {
                state.jqApply = HpDateLip.button(words.apply, 'apply').addClass('btn large blue').appendTo(jQuery('<li>').appendTo(jqBar));
            }
            HpDateLip.button('', 'close', words.close).addClass(state.popup ? 'popup_close layer_close' : 'layer_close')
                .append(jQuery('<span class="blind">').text(words.close)).appendTo(state.jqDialog);
        }

        HpDateLip.active = state;
        state.isOpen = true;
        if (state.modal) state.jqBackground = state.jqLayer.siblings().not('[inert], script, style, link').attr('inert', '');
        state.bind();
        state.renderSelection();
        state.jqTrigger.attr({ 'aria-expanded': 'true', 'aria-controls': id });
        state.render(false);
        state.position();
        state.focusCalendar();
        if (!state.modal) jQuery(window).on('resize' + state.namespace + ' scroll' + state.namespace, function () { state.position(); });
    };

    HpDateLip.prototype.reset = function () {
        if (this.isOpen) this.close(false);
        this.disableWeekends = this.initialRestriction;
        if (this.multi) this.setValue(this.initialValue ? this.initialValue.split(',') : []);
        else this.jqDisplay.val(this.initialValue);
        this.validateInput();
        this.updateTriggerName();
    };

    HpDateLip.prototype.toggle = function () {
        if (this.jqTrigger.is(':disabled') || this.jqDisplay.is(':disabled')) return;
        if (this.isOpen) this.close(false);
        else this.open();
    };

    HpDateLip.version = '2.0.0';
    HpDateLip.holidays = [];
    HpDateLip.active = null;
    HpDateLip._nextId = 0;

    HpDateLip.get = function (element, options) {
        var jqTrigger = jQuery(element).first();
        if (!jqTrigger.is(trigger)) return null;
        var instance = jqTrigger.data('HpDateLip');
        if (instance) return instance;
        if (!jqTrigger.prev('input[type="text"], input:not([type])').length) return null;
        return new HpDateLip(jqTrigger[0], options);
    };

    HpDateLip.init = function (root, options) {
        var jqRoot = jQuery(root || document);
        var instances = [];
        jqRoot.find(trigger).add(jqRoot.filter(trigger)).each(function () {
            var instance = HpDateLip.get(this, options);
            if (instance) instances.push(instance);
        });
        return instances;
    };

    window.HpDateLip = HpDateLip;

    jQuery(function () {
        HpDateLip.init(document);
        jQuery(document).on('reset.HpDateLip', 'form', function (event) {
            var jqForm = jQuery(this);
            window.setTimeout(function () {
                if (event.isDefaultPrevented()) return;
                jqForm.find(trigger).each(function () {
                    var instance = jQuery(this).data('HpDateLip');
                    if (instance) instance.reset();
                });
            }, 0);
        });
        jQuery(document).on('click.HpDateLip', trigger, function (event) {
            (event.originalEvent || event).HpDateLipInside = true;
            event.preventDefault();
            var instance = HpDateLip.get(this);
            if (instance) instance.toggle();
        }).on('keydown.HpDateLip', trigger, function (event) {
            var instance = HpDateLip.active;
            if (instance && instance.jqTrigger[0] === this) instance.handlePopupKey(event);
        }).on('click.HpDateLip', function (event) {
            var instance = HpDateLip.active;
            if (!instance || (event.originalEvent || event).HpDateLipInside) return;
            var target = event.target;
            if (target === instance.jqTrigger[0] || jQuery.contains(instance.jqTrigger[0], target) ||
                target === instance.jqDialog[0] || jQuery.contains(instance.jqDialog[0], target)) return;
            var focused = document.activeElement;
            instance.close(false, focused === document.body || jQuery.contains(instance.jqDialog[0], focused));
        });
    });
})(window, jQuery);
