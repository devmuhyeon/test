/* 《 고용24 공통 UI js 》 */
var ui = {};


var keyInput ={
	/* 숫자만 */
	numberOnly: function(el) {
		el.value = el.value.replace(/[^0-9]/g, '');
	}
}

/* 1204 수정 */
ui.focusRotation = function(tgEl) {
	var $tgEl = tgEl;
	var tgEl = '[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])';
	var focusTg = $tgEl.find(tgEl);
	var $firstFocusEl = focusTg.first();
	var $lastFocusEl = focusTg.last();

	$lastFocusEl.on({
		'keydown': function(e) {
			var _keyCode = e.keyCode || e.which;
			if(_keyCode === 9) {
				if(!e.shiftKey) {
					e.preventDefault();
					$firstFocusEl.focus();
				}
			}
		}
	});
}

//tab
ui.tab = function(){
	$('.tab_title li').on('click', function () {
		var onTab = $(this).attr('aria-controls');

		$(this).parent('.tab_title').children('li').removeClass('active').children('button').attr('aria-selected', false);
		$(this).parent('.tab_title').siblings('.tab_cont').children('.box_tab-contents').removeClass('active').attr({
			'hidden': true
			//, 'tabindex': -1
		});
		$(this).addClass('active').children('button').attr('aria-selected', true);
		$('#' + onTab).addClass('active').attr({
			'hidden': false
			//, 'tabindex': 0
		});
	});
}


// Dim
ui.dimShow = function(){ /* 딤드 show */
	$("body").addClass("dim");
}
ui.dimHide = function(){ /* 딤드 hide */
	$("body").removeClass("dim");
}
ui.fullPopup = function(){ //팝업

	var $openBtn = $(".full_open"),
		$closeBtn = $(".full_pop .closed");

	$('.full_pop').each(function() {
		$(this).attr('tabindex', '0');
	});

	var $btn = null;

	console.log("ui.fullPopup=======================");

	$openBtn.on("click", function(e) { /* 열기 */
		e.preventDefault();
		$btn = $(this);
		var target = $(this).attr("open-full-pop") || e;
		var layer = $(".full_pop" + "." + target);

		console.log("openBtn click ========================", layer);

		if(layer.find('.tab_title').length) {
			layer.addClass('tab_style');
		}
		layer.fadeIn(150).addClass("on");
		layer.focus();
		ui.dimShow();

		var x = layer.find('> .closed');
		x.on('keydown', function() {
			if (window.event.keyCode === 9) {
				layer.focus();
			}
		});

		let timer = setTimeout(function() {
		// 기본 스크립트 실행
		$(".toast_pop").length && ui.toastPop(); //토스트팝업
		$('.btn_form').length && ui.fullText(); // 전문보기
		$(".box_tooltip").length && ui.tooltip(); // 툴팁
		$(".acd").length && ui.accordion(); // 아코디온
		$("table").length && ui.tableCaption(); // 테이블 캡션 넣기
			$(".box_tooltip").length && ui.tooltip();
		}, 200)
	});

	$closeBtn.on("click", function() { /* 닫기 */
		var target= $(this).closest(".full_pop");
		target.fadeOut(150).removeClass("on");
		ui.dimHide();
		$btn = $btn ?? $(this);
		$btn.focus();
	});
}

ui.fullLayerPopup = function(callObjId){ //팝업
	var $openBtn = $(".full_open"),
		$closeBtn = $(".full_pop .closed");

	$('.full_pop').each(function() {
		$(this).attr('tabindex', '0');
	});

	var $btn = callObjId;

	ui.tableCaption();

	$closeBtn.off('click').on("click", function() { /* 닫기 */

		var target= $(this).closest(".full_pop");
		$btn = $btn ?? $(this);
		target.fadeOut(150, function(){
			$btn.focus();
		}).removeClass("on");

		//if($(target).prop("id") != 'agreePopUp'){
			ui.dimHide();
		//}
	});


	//원래
	//$closeBtn.off('click').on("click", function() { /* 닫기 */
	//	var target= $(this).closest(".full_pop");
	//	$btn = $btn ?? $(this);
	//	target.fadeOut(150, function(){
	//		$btn.focus();
	//	}).removeClass("on");
	//	ui.dimHide();
	//});
}

ui.fullLayerSiteMapPopup = function(callObjId){ //팝업
	var $openBtn = $(".full_pop_site"),
		$closeBtn = $(".full_pop_site .siteMap_ico09");

	$('.full_pop_site').each(function() {
		$(this).attr('tabindex', '0');
	});

	var $btn = callObjId;

	ui.tableCaption();

	$closeBtn.off('click').on("click", function() { /* 닫기 */

		$(document).off("keydown");

		var target= $(this).closest(".full_pop_site");
		target.fadeOut(150).removeClass("on");
		ui.dimHide();
		$btn = $btn ?? $(this);
		$btn.focus();

	});
}

// ui.childPopup = function(pForm){ //팝업
// 	var $openBtn = $("#childLayer_dialog .full_open"),
// 		$closeBtn = $("#childLayer_dialog .full_pop .closed");

// 	$closeBtn.on("click", function() { /* 닫기 */
// 		var target= $(this).closest("#childLayer_dialog .full_pop");
// 		target.fadeOut(150).removeClass("on");
// 		//ui.dimHide();
// 		$("#"+pForm).removeClass("layer_dim");
// 	});
// }

// ui.alertPopup = function(){ //알럿
// 	var $openBtn = $(".btn_alert"),
// 		$closeBtn = $(".alert_pop .closed");

// 	$openBtn.on("click", function(e) { /* 열기 */
// 		e.preventDefault();
// 		var target = $(this).attr("open-layer-class") || e;
// 		$(".alert_pop" + "." + target).fadeIn(150).addClass("on");
// 		ui.dimShow();
// 	});

// 	$closeBtn.on("click", function() { /* 닫기 */
// 		var target= $(this).closest(".alert_pop");
// 		var popOn = $(".alert_pop.on").length;

// 		target.fadeOut(150).removeClass("on");
// 		if(popOn <= 1){ // 팝업 2개 이상 활성화될 경우 dim 닫지 않기
// 			ui.dimHide();
// 		}
// 	});
// };

ui.toastPop = function (){ //토스트팝업
	var $toastBtn = $(".btn_toast"),
		$toast = $(".toast_pop");
		$tostCloseBtn = $(".toast_pop .closed");

	$toastBtn.on("click", function(e){
		e.preventDefault();
		var target = $(this).attr("open-toast-pop") || e;
		$(".toast_pop" + "." + target + "").addClass("active");

		setTimeout(function(){
			$toast.removeClass("active")
		}, 3000);
	});

	$tostCloseBtn.on("click", function() { /* 닫기 */
		$toast.removeClass("active")
	});
}

// 모바일
// ui.bottomSheet = function(){ //바텀시트팝업
// 	var $openBtn = $(".sheet_open"),
// 		$closeBtn = $(".bottom_sheet .closed");

// 	$(".bottom_sheet").css("display", "none");
// 	$openBtn.on("click", function(e) { /* 열기 */
// 		e.preventDefault();
// 		var target = $(this).attr("open-bottom-sheet") || e;
// 		$(".bottom_sheet" + "." + target).slideDown().addClass("on");
// 		ui.dimShow();
// 	});

// 	$closeBtn.on("click", function() { /* 닫기 */
// 		var target= $(this).closest(".bottom_sheet");
// 		target.slideUp().removeClass("on")
// 		ui.dimHide();
// 	});
// }

//전문닫기 토글
ui.fullText = function() {
	$('.btn_form').click(function(){
    var btnForm = $(this).hasClass('active');
    var parentDiv = $(this).parents('div'); // .btn_form의 부모 div 요소를 찾습니다.

    if (!parentDiv.hasClass('cont_tit')) {
        // 만약 .btn_form의 부모 요소에 .cont_tit 클래스가 없다면
        if (btnForm) {
            $(this).removeClass('active');
            $(this).next().removeClass('active');
            $(this).attr('aria-expanded', 'false');
            $(this).text('전문보기');
        } else {
            $(this).addClass('active');
            $(this).next().addClass('active');
            $(this).attr('aria-expanded', 'true');
            $(this).text('전문닫기');
        }
    } else {
        // 만약 .btn_form의 부모 요소에 .cont_tit 클래스가 있다면
        if (btnForm) {
            $(this).removeClass('active');
            $(parentDiv).next().removeClass('active');
            $(this).attr('aria-expanded', 'false');
            $(this).text('자세히보기');
        } else {
            $(this).addClass('active');
            $(parentDiv).next().addClass('active');
            $(this).attr('aria-expanded', 'true');
            $(this).text('자세히보기');
        }
    }
});
}

ui.btnLayer = function() {
	$('.btn_open').off('click').on('click', function(){
		var btnToggle = $(this).hasClass('active');
		if(btnToggle){
			$(this).removeClass('active');
			$(this).next().hide();
			$(this).attr({'aria-expanded':'false','title':'열기'});
		}else{
			$(this).addClass('active');
			$(this).next().show();
			$(this).attr({'aria-expanded':'true','title':'닫기'});
		}
	});
		$('.ui_layer .btn_close').off('click').on('click', function(){
		$(this).closest('.ui_layer').hide().prev('.btn_open').removeClass('active');
	});
}

//툴팁
ui.tooltip = function() {
	var $lastBtn = null;
	$(".box_tooltip [class*='btn']").attr('aria-expanded', 'false');
	$(document).on('click', ".box_tooltip [class*='btn']", function(){
		$lastBtn = $(this);
		var tooltip = $(this).next('.box_help-data').hasClass('active');
		if(tooltip){
			$(this).attr('aria-expanded', 'false').next('.box_help-data').removeClass('active');
		}else{
			$('.btn_help').next('.box_help-data').removeClass('active');
			$(this).attr('aria-expanded', 'true').next('.box_help-data').addClass('active');
		}
	});
	$(document).on('click','.tooltip_close', function(){
		$(this).parent('.box_help-data').removeClass('active').siblings("[class*='btn']").attr('aria-expanded', 'false');
		$lastBtn.focus();
	});
}

// onclick용 tooltip
function tooltipBtn(item) {
	item.classList.toggle('active');
}
function tooltipClose(item){
	item.parentElement.previousElementSibling.classList.remove('active');
}

//아코디언
ui.accordion = function() {
	$('.acd_btn').click(function(){
		if($(this).hasClass('acd_open')){
			$(this).removeClass('acd_open');
			$('.acd.slide_type ul > li, .acd_slide').removeClass('on').attr('aria-expanded', 'true');
			$('.acd.slide_type ul > li .acd_cont, .acd_slide .acd_cont').stop().slideUp();
			$(this).find('.txt').text("펼치기");
		} else {
			$(this).addClass('acd_open');
			$('.acd.slide_type ul > li, .acd_slide').addClass('on').attr('aria-expanded', 'false');
			$('.acd.slide_type ul > li .acd_cont, .acd_slide .acd_cont').stop().slideDown();
			$(this).find('.txt').text("접기");
		}
	});
	$('.acd:not(.type03) > ul > li > *:first-child').attr('role', 'button');
	$('.acd:not(.type03) > ul > li > *:first-child').off('click').on('click', function() {
		if($(this).parent().hasClass('on')) {
			$(this).parent().find('.acd_cont').stop().slideUp();
			$(this).attr('aria-expanded', 'false');
			$(this).parent().removeClass('on');
		} else{
			$(this).parent().closest('.acd').find('> ul > li').removeClass('on');
			$(this).parent().closest('.acd').find('> ul > li .acd_cont').stop().slideUp();
			$(this).parent().find('.acd_cont').stop().slideDown();
			$(this).attr('aria-expanded', 'true');
			$(this).parent().addClass('on');
		}
	});
}

// .acd > ul > li > .b1_sb, .acd > ul > li > *:first-child

//디스클로져
ui.disclosure = {
    init: function() {
        $('.disclosure_btn').on('click', ui.disclosure.click);
    },
    click: function() {
        var $disclosure = $(this).closest('.disclosure');

        if($disclosure.hasClass('show')) {
            $(this).removeClass('act').attr('aria-expanded', false).find('.txt').text('전문보기');
            $disclosure.removeClass('show');
            $(this).closest('.disclosure').find('.disclosure_panel').slideUp(200);
        } else {
            $(this).addClass('act').attr('aria-expanded', true).find('.txt').text('접기');
            $disclosure.addClass('show');
            $(this).closest('.disclosure').find('.disclosure_panel').slideDown(200);
        }
    },
}

// 추가 검색조건 열기/닫기
ui.slideMore = function() {
	$('.btn_slide_more').click(function(){
		$(this).attr('role', 'button');
		var _text = $(this).find('.txt');
		var slideBtn = $(this).hasClass('on');
		if(slideBtn){
			$(this).removeClass('on');
			$('.slide_cont').stop(true,true).slideDown();
            $(this).attr('aria-expanded', 'true');
			_text.text('닫기');
		}else{
			$('.slide_cont').stop().slideUp();
			$(this).addClass('on');
            $(this).attr('aria-expanded', 'false');
			_text.text('열기');
		}
	});
}

// table caption 넣기
ui.tableCaption = function() {
	$('table:not(.notCaption)').each(function() {
		var ths = $(this).find('th');

		if(ths.length) {

			var arr = new Array();
			$(this).find('caption').remove();
			ths.each(function(idx, th) {
				if($(th)[0].firstChild)
					arr.push($(th)[0].firstChild.data || $(th).text());
				});
			if(arr.length > 0) {
				var captionContents = arr.join();
				var caption = `${captionContents}을(를) 제공하는 표`;
				$(this).prepend(`<caption>${caption}</caption>`);
			} else {
				$(this).prepend(`<caption>고용24에서 제공하는 표</caption>`);
			}
		}
	});
}
// breadcrumb
ui.breadcrumb = function() {
	var subBtn = $('.location > ul > li.sub > button');
	subBtn.on('click', function() {
		if ($(this).hasClass('on')) {
			$(this).removeClass('on');
			$(this).closest('li').find('.breadcrumb-layer').hide();
		} else {
			subBtn.removeClass('on');
			$(this).addClass('on');
			$('.breadcrumb-layer').hide();
			$(this).closest('li').find('.breadcrumb-layer').show();
		}
	});
}

ui.scrollEvent = function() {
	$('.cont_wrap_area').each(function() {
		const $this = $(this);
		var box = $this.find('.scroll');
		var tabList = $this.find('.tab_title > li');
		var btn = $this.find('.tab_title > li > button');

		tabList.removeClass('active');
		btn.attr('aria-selected', false);
		tabList.eq(0).addClass('active');
		btn.eq(0).attr('aria-selected', true);

		$(window).scroll(function() {
			var scroll = $(this).scrollTop();
			if (scroll > 192) {
				$this.find(".tab_title_wrap").addClass("fixed");
			}
			else {
				$this.find(".tab_title_wrap").removeClass("fixed");
			}
			box.each(function(index, item) {
				if (item.getBoundingClientRect().top < 260) {

					tabList.removeClass('active');
					btn.attr('aria-selected', false);
					tabList.eq(index).addClass('active');
					btn.eq(index).attr('aria-selected', true);

					if (tabList.eq(2).hasClass('active')){
						$('.floating_bottom_area').addClass("show");
					}
					else {
						$(".floating_bottom_area").removeClass("show");
					}
				}
			});
		});
		btn.off('click').on('click', function() {
			var myIndex = $(this).parent('li').index();
			$('html, body').stop().animate({ scrollTop : (box.eq(myIndex).offset().top) - 259 }, 200);
		});
	});
}

/* 251226 설문조사 신설 UI | 김무현 START */
/*
	고객센터
*****************************************************/

/* 공지사항 - 설문조사 */
ui.imagePop = {
	clickButton: null,
	init:function() {
		$('.JS-imgpop').on('click', ui.imagePop.click);
		$('.image_pop .ptn_close').on('click', ui.imagePop.close);
	},
	click:function() {
		ui.imagePop.clickButton = $(this);
		var src = $(this).find('img').attr('src');
		var alt = $(this).find('img').attr('alt');

		$('body').addClass('dim');
		$('.image_pop').show().find('.img_view img').attr('tabindex', '0').focus();
		$('.image_pop .img_view img').attr({'src': src, 'alt': alt});

		ui.focusRotation($('#image_popid'));
	},
	close:function() {
		$('body').removeClass('dim');
		$('.image_pop').hide();
		$('.image_pop .img_view img').attr({'src': '', 'alt': ''});
		ui.imagePop.clickButton.focus();
		ui.imagePop.clickButton = null;
	}
}

/* 251226 설문조사 신설 UI | 김무현 END */

/*
	마이페이지
*****************************************************/

/* 홈 신규 리뉴얼 - 서비스 현황 */
ui.mypageHome = {
	_alramClickCallbacks: [],
	getZoom:() => parseFloat($('body').css('zoom') || 1),
	getCardList: () => $('.JS-myMaintabs').siblings('.target').find('.card .dropdown'),
	getTargetTab: ($tab) => {
		$('.JS-myMaintabs').siblings('.target').find('.subject').attr('aria-expanded', false);
		var controlId = $tab.attr('aria-controls');
		return $('.JS-myMaintabs').siblings('.target').find('#'+controlId);
	},
	init:function() {
		$('.JS-myMaintabs .main_tab').on('click', ui.mypageHome.click).first().attr('title', '선택됨');
		$('.JS-myAlram').on('click', ui.mypageHome.alramClick);
		$('.mypage .home .condition .subject').on('click', ui.mypageHome.dropdown);

		ui.mypageHome.myHover(); /* 주소 호버 시 */

		// 스크롤 이벤트
		// var resizeTimeout;
		// $(window).on('scroll', function() {
		// 	clearTimeout(resizeTimeout);
		// 	resizeTimeout = setTimeout(function() {
		// 		ui.mypageHome.scrollEvent();
		// 	}, 10);
		// });
	},
	/* 스크롤 */
	scrollEvent:function() {
		var $JSmyMaintabs = $('.JS-myMaintabs');
		var $buttons = $JSmyMaintabs.find('.main_tab');
		var $card = $JSmyMaintabs.siblings('.target').find('.card');

		var scrollPos = window.scrollY;
		var zoom = parseFloat($('body').css('zoom') || 1);

		$card.each(function(index, elm) {
			var _rectTop = this.offsetTop;
			var _offsetTop = Math.floor(_rectTop * zoom);

			/* 품질관리WEB 개인 108P
			if(scrollPos >= _offsetTop - (275 * zoom)) {
				$buttons.removeClass('active').attr('aria-expanded', false)
				.eq(index).addClass('active').attr('aria-expanded', true);
			}
			*/
		});
		// 메인탭 그림자 추가
		if(scrollPos >=  Math.floor($JSmyMaintabs.siblings('.target')[0].offsetTop - (270 / zoom))) {
			$JSmyMaintabs.addClass('shadow');
		} else {
			$JSmyMaintabs.removeClass('shadow');
		}
	},
	/* 메인탭 클릭 시 */
	click:function(event) {
		var $this = $(event.currentTarget);
		var $target = ui.mypageHome.getTargetTab($this);
		var zoom = ui.mypageHome.getZoom();

		if($target.is(':hidden')) {
			ui.mypageHome.listShow(event); /* 목록 뿌려줌 */

			/* 해당 타겟으로 포커스 이동 */
			setTimeout(function() {
				$target.siblings('.subject').attr('aria-expanded', true).focus();
			},220)

		} else {
			var _offsetTop = Math.floor($target[0].closest('.card').offsetTop * zoom);

			$target.siblings('.subject').attr('aria-expanded', true).focus();
			$('html, body').stop().animate({scrollTop: _offsetTop - (268 * zoom)},400);
		}

		// ui.mypageHome.expandAll(); /* 모두 펼치기/접기 체크 */
	},
	/* 카드 안에 있는 토글 버튼 클릭 시 */
	dropdown:function(event, all) {
		var $wrapper = $('.JS-myMaintabs').siblings('.target');
		var $cards = $wrapper.find('.card .dropdown');
		var $buttons = $wrapper.find('.subject');
		var $expand = $('.mypage .home .title_wrap .expand');

		if(all) {
			var expanded = $expand.attr('aria-expanded') === 'true';
			$expand.attr('aria-expanded', !expanded).find('span').text(expanded ? '모두 펼치기' : '모두 접기');
			$cards.each(function() {
				expanded ? $(this).slideUp(200) : $(this).slideDown(200);
			})
			$buttons.attr('aria-expanded', !expanded);
			return;
		}

		var $trigger = $(event.currentTarget);
		var $dropdown = $trigger.closest('.card').find('.dropdown');
		var isHidden = $dropdown.is(':hidden');
		if(isHidden) {
			ui.mypageHome.listShow(event); /* 목록 뿌려줌 */
		} else {
			$trigger.attr('aria-expanded', false);
			$dropdown.slideUp(200);
		}
		// ui.mypageHome.expandAll(); /* 모두 펼치기/접기 체크 */
	},
	/* 모두 펼치기/접기 체크 */
	expandAll:function() {
		var $expand = $('.mypage .home .title_wrap .expand')

		var allOpen = $('.mypage .home .card').find('.subject').filter(function() {
			return $(this).attr('aria-expanded') === 'true';
		}).length === $('.mypage .home .card').find('.subject').length;
		if(allOpen === true) {
			$expand.attr('aria-expanded', true).find('span').text('모두 접기');
		} else {
			$expand.attr('aria-expanded', false).find('span').text('모두 펼치기');
		}
	},
	/* 목록 뿌려줌 */
	listShow:function(event) {
		var $this = $(event.currentTarget);
		var $target = ui.mypageHome.getTargetTab($this);
		var $card = ui.mypageHome.getCardList();
		var zoom = ui.mypageHome.getZoom();

		// 인덱스 조정 및 속성 추가
		var targetIndex;
		if($this.attr('class') === 'subject') {
			targetIndex = $this.parents().index();
		} else {
			targetIndex = $this.index();
		}
		$('.service_wrap .card .subject').eq(targetIndex).attr('aria-expanded', true);
		/* 품질관리WEB 개인 108P */
		$('.maintabs .main_tab').removeClass('active').removeAttr('title').eq(targetIndex).addClass('active').attr({'title': '선택됨'}); /* 11-27 추가 */
		// $('.maintabs .main_tab').removeClass('active').attr('aria-expanded', false).removeAttr('title').eq(targetIndex).addClass('active').attr({'aria-expanded': true, 'title': '선택됨'}); /* 11-27 추가 */
		/* 품질관리WEB 개인 108P end */
		$card.find('.subject').attr('aria-expanded', false);
		// 품질관리WEB 개인 108P $this.attr('aria-expanded', true)
		$card.hide();

		// 스크롤 위치 조정
		var _offsetTop = Math.floor($target[0].closest('.card').offsetTop * zoom);
		$card.eq($this.index()).find('.subject').attr('aria-expanded', true);
		$('html, body').stop().animate({scrollTop: _offsetTop - (268 * zoom)},400);
		$target.slideDown(200);
	},

	/* 알람 클릭 시 */
	alramClick:function() {
		var $mypageHome = $('.mypage .home');
		var $notice = $mypageHome.find('.notice');
		var $cardEffect = $mypageHome.find('.card_effect');
		var $alram = $mypageHome.find('.alram');

		$cardEffect.addClass('active');
		addDelay($cardEffect.find('.front'));
		$notice.removeClass('hide').find('h4').focus();

		/* 알람 탭 클릭 */
		$alram.find('.alram_tab').on('click', function() {
			var _labelledby = $(this).attr('id');
			$alram.find('.alram_tab').removeClass('active');
			$(this).addClass('active').siblings().attr('aria-selected', 'false');
			$(this).attr('aria-selected', 'true').closest('.alramtabs').siblings('.sub_target').attr('aria-labelledby', _labelledby);
		});

		/* 내용 클릭 */
		$notice.find('.item_alram a').on('click', function() {
			$notice.find('.item_alram a').removeClass('act').attr('aria-expanded', 'false');
			$(this).addClass('act').attr('aria-expanded', 'true');
		});

		/* 닫기 */
		$notice.find('.close').on('click', function() {
			addDelay($notice);
			$mypageHome.find('.front').removeClass('hide');
			$notice.find('.item_alram a').attr('aria-expanded', 'false').removeClass('act');
			$cardEffect.removeClass('active').find('.front').find('.bell').focus();
		});

		function addDelay(selector, delay = 300) {
			setTimeout(function() {
				selector.addClass('hide');
			},delay);
		}
	},
	/* 주소 호버 시 */
	myHover:function() {
		var speedPerPx = 15;
		function setTransform($el, x, duration) {
			$el.css({
				transition: duration ? `transform ${duration}ms linear` : 'none',
				transform: `translateX(${x}px)`
			})
		}
		$('.JS-myHover').hover(function() {
			var $text = $(this).find('.strong');
			var wrapperWidth = $(this).width();
			var textWidth = $text[0].scrollWidth;
			if( textWidth <= wrapperWidth) return;

			var distance = textWidth + 50;
			var duration = Math.max(distance * speedPerPx, 300);
			var currentX = 0;
			var matrix = $text.css('transform');
			if(matrix && matrix !== 'none') {
				var values = matrix.match(/matrix\((.+)\)/)
				if(values) currentX = parseFloat(values[1].split(', ')[4]);
			}
			var firstDuration = duration * 0.7;
			setTransform($text, currentX, 0);
			void $text[0].offsetWidth;
			setTransform($text, -distance, firstDuration);

			var loopSlide = () => {
				setTransform($text, wrapperWidth, 0);
				void $text[0].offsetWidth;
				setTransform($text, -distance, duration);
				$text.one('transitionend', () => {
					if($text.data('hovering')) loopSlide();
				})
			}
			$text.data('hovering', true);
			$text.off('transitionend').one('transitionend', loopSlide);
		}, function() {
			var $text = $(this).find('.strong');
			$text.data('hovering', false);
			$text.off('transitionend');
			setTransform($text, 0, 300);
		}
	)}
}



// 퍼블용 include
$(function(){
	var includes = $('[data-include]');
	jQuery.each(includes, function(){
		var file = '/cm/pub/include/' + $(this).data('include') + '.html';
		//$(this).load(file);
	});
});

//프린트
$(document).on("click touchstart", ".lct_btn_print", function(e){
	window.print();
});

//input type reset
$(document).on("click","button[type=reset]",function(e){


	$('table').length && ui.tableCaption(); // 테이블 캡션넣기
	e.preventDefault();
	$(this).prev().val("");
});

$(function(){
	// $(".alert_pop").length && ui.alertPopup(); //알럿
	$(".full_pop").length && ui.fullPopup(); //팝업
	$(".toast_pop").length && ui.toastPop(); //토스트팝업
	$('.btn_form').length && ui.fullText(); // 전문보기
	ui.tooltip(); // 툴팁
	$(".acd").length && ui.accordion(); // 아코디온
    $(".disclosure").length && ui.disclosure.init(); // 디스클로져
	$('.btn_slide_more').length && ui.slideMore(); // 추가 검색조건 열기/닫기
	$('table').length && ui.tableCaption(); // 테이블 캡션넣기
	$('.location').length && ui.breadcrumb(); // breadcrumb 레이어
	$('.btn_open').length && ui.btnLayer(); //  토글버튼
	$('.mypage .home').length && ui.mypageHome.init(); //  마이페이지 홈 신규 리뉴얼
	$('.image_pop').length && ui.imagePop.init(); //  설문조사 이미지 팝업 - 251226 설문조사 신설 UI | 김무현 START


	//즐겨찾기 토글
	/*
	$('.lct_btn_fav').click(function(){
		$(this).toggleClass('active');
	});
	*/

	//좋아요 토글
	$('.ico24_ui_like').click(function(){
		$(this).toggleClass('active');
	});

	/* 250618 메인메뉴(GNB) HTML 수정 임정규 */
	// gnb
	var preventFocus = false;
	var $gnb = $('#gnb');
	var $JSsearchToggle = $(".JS-searchToggle");
	var isGnbOpen = false;

	// GNB 1depth: 클릭 및 포커스 이벤트
	$gnb.find('>ul >li >a')
		.on('mousedown', function () {
			preventFocus = true;
		})
		.on('click', function (e) {
			e.preventDefault();
			handleGNBDepth1($(this));
		})
		.on('focusin', function () {
			if (preventFocus) {
				preventFocus = false;
				return;
			}
			handleGNBDepth1($(this));
		});

	// GNB 2depth: 클릭 및 포커스 이벤트
	$gnb.find('.gnb2depth >li >a').on({
		'click focusin': function (e) {
			if ($(this).attr('title') === '새창 열림') return;

			e.preventDefault();

			if ($(this).attr('title') === '선택됨') return;

			$gnb.find('.gnb2depth > li > a').not(this).not(".btn_link_new").attr('title', '');
			$gnb.find('.gnb3depth').removeClass('active');

			setTimeout(function () {
				$(this).attr('title', '선택됨').siblings('.gnb3depth').addClass('active');

				var $gnb2 = $(this).closest('.gnb2depth');
				var _gnb2height = Math.floor($gnb2.height());
				var _gnb3height = Math.floor($(this).siblings('.gnb3depth').height());
				var maxHeight = Math.max(_gnb2height, _gnb3height);

				$('.new #header_bottom').height(maxHeight + 112);
			}.bind(this), 100);
		}
	});

	// GNB 1depth 처리 함수
	function handleGNBDepth1($this) {
        // aria-hidden 처리
        var ariaTarget = $("#wrap").children("section, footer");

		/* 고용24 '콘텐츠 홈' UI - 수정v4 - 고용정보 콘텐츠 메뉴 감추기 */
		$('.cb_depth1 .con_bnt').attr('aria-expanded', false).siblings('.cb_depth2').removeClass('active');


		/* 화면확대축소 닫기 */
		$('.JS-screenToggle').attr('aria-expanded', false).siblings('div').removeClass('active');

		/* 검색 닫기 - 검색리뉴얼 */
		 $JSsearchToggle.removeClass('on').attr('aria-pressed', false);;
		/* $('#header_menutree .sub_search_wrap').removeClass('active');*/

		/* dimmed 클릭 시 닫기 */
		$('.dimmed').off().on('click', function() {
			if(!isGnbOpen) return;

			$('body').removeClass('level');

			//GNB 닫기
			isGnbOpen = false;
			$(this).removeClass('active');

			$('#header_bottom').removeClass('extend').height(0);
			$gnb.find('>ul >li >a').attr('aria-expanded', false);
			$gnb.find('.gnb2depth').removeClass('active'); //.find('>li >a').not(".btn_link_new").attr('title', '');
			$gnb.find('.gnb3depth').removeClass('active');

			// 검색 닫기 - 검색리뉴얼
			$JSsearchToggle.removeClass('on').attr('aria-pressed', false);
			ariaTarget.removeAttr("aria-hidden");
			/* $('#header_menutree .sub_search_wrap').removeClass('active');*/

			/* 고용24 '콘텐츠 홈' UI - 수정v4 - 고용정보 콘텐츠 메뉴 감추기 */
			$('.cb_depth1 .con_bnt').attr('aria-expanded', false).siblings('.cb_depth2').removeClass('active');

		})

		if ($this.attr('aria-expanded') === 'true') {
			// 닫기
			$('body').removeClass('level');
			isGnbOpen = false;
			$('.dimmed').removeClass("active");
			$this.closest('#header_bottom').removeClass('extend').height(0);

			$gnb.find('>ul >li >a').attr('aria-expanded', false);
			$gnb.find('.gnb2depth').removeClass('active'); //.find('>li >a').not(".btn_link_new").attr('title', '');
			$gnb.find('.gnb3depth').removeClass('active');
			ariaTarget.removeAttr("aria-hidden");
		} else {
			// 열기
			$('body').addClass('level');
			isGnbOpen = true;
			$('.dimmed').addClass("active");
			$this.closest('#header_bottom').addClass('extend');

			$gnb.find('>ul >li >a').not($this).attr('aria-expanded', false);
			$gnb.find('.gnb2depth').removeClass('active'); //.find('>li >a').not(".btn_link_new").attr('title', '');
			$gnb.find('.gnb3depth').removeClass('active');

			ariaTarget.attr("aria-hidden", true);

			/*
			   현재 열린 화면이 화면 트리에 존재한다면 해당 화면을 active 해준다.
			*/
			var secondDepth = $this.attr('aria-expanded', true).siblings('.gnb2depth').addClass('active');
            if(secondDepth.children("li").children("a[title=선택됨]").length == 1){
                secondDepth.children("li").children("a[title=선택됨]").siblings('.gnb3depth').addClass('active');
            }else{
                secondDepth.children("li").children(':first-child >a').attr('title', '선택됨').siblings('.gnb3depth').addClass('active');
            }


			setTimeout(function () {
				var $gnb2 = $this.siblings('.gnb2depth');
				var _gnb2height = Math.floor($gnb2.height());
				var _gnb3height = Math.floor($gnb2.find('.gnb3depth').height());
				var maxHeight = Math.max(_gnb2height, _gnb3height);

				$('.new #header_bottom').height(maxHeight + 112);
				//$gnb.find('.gnb3depth >li >a').attr('title', '');
			}, 10);
		}

		// 마지막 포커스 요소 처리 (포커스 트랩)
		var $tgEl = $gnb.find('>ul >li').last();
		var focusable = '[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])';
		var focusTg = $tgEl.find(focusable);
		var $lastFocusEl = focusTg.last();

		$lastFocusEl.off('keydown').on('keydown', function (e) {
			var keyCode = e.keyCode || e.which;
			if (keyCode === 9 && !e.shiftKey) {
				e.preventDefault();
				$('.dimmed').removeClass("active");
				$('#header_bottom').removeClass('extend').height(0);
				$gnb.find('>ul >li >a').attr('aria-expanded', false);
				$gnb.find('.gnb2depth').removeClass('active').find('>li >a').not(".btn_link_new").attr('title', '');
				$gnb.find('.gnb3depth').removeClass('active');
				$('.cb_depth1 .con_bnt').focus(); /* 고용24 '콘텐츠 홈' UI */
			}
		});
	}

	/* 검색 버튼 클릭 - 검색리뉴얼 */
	$JSsearchToggle.on('click', function(e){
		e.preventDefault();
		$layerTs = $('.layer_ts');

		var layerId = $layerTs.attr('id');
		if(!$JSsearchToggle.hasClass('on')) {
			/* GNB 닫기 */
			$('#header_bottom').removeClass('extend').height(0);
			$gnb.find('>ul >li >a').attr('aria-expanded', false);
			$gnb.find('.gnb2depth').removeClass('active').find('>li >a').not(".btn_link_new").attr('title', '');
			$gnb.find('.gnb3depth').removeClass('active');

			/* 고용24 '콘텐츠 홈' UI - 수정v4 - 고용정보 콘텐츠 메뉴 감추기 */
			$('.cb_depth1 .con_bnt').attr('aria-expanded', false).siblings('.cb_depth2').removeClass('active');

			$JSsearchToggle.addClass('on').attr('aria-pressed', true);
			$layerTs.show();
			$('#sub_topQuery').focus();

			// 바디 스크롤 제거
			$('body').css('overflow', 'hidden');
			// 퀵메뉴 숨김
			$('.quick_top').css('display', 'none');

			// 포커스 순환
			focusRotation($('#'+layerId));
		}
	});

	$('.layer_ts').find('.layer_ts_closed').on('click', function(){
		var target= $(this).closest(".full_pop");
		target.fadeOut(150).removeClass("on");

		// 바디 스크롤 추가
		$('body').css('overflow', '');
		// 퀵메뉴 보임
		$('.quick_top').css('display', '');

		$JSsearchToggle.removeClass('on').attr('aria-pressed', 'false').focus();
	});

	// 포커스 순환 함수
	var focusRotation = function(tgEl) {
		var $tgEl = tgEl;
		var tgEl = '[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])';
		var focusTg = $tgEl.find(tgEl);
		var $firstFocusEl = focusTg.first();
		var $lastFocusEl = focusTg.last();

		$lastFocusEl.on({
			'keydown': function(e) {
				var _keyCode = e.keyCode || e.which;
				if(_keyCode === 9) {
					if(!e.shiftKey) {
						e.preventDefault();
						$firstFocusEl.focus();
					}
				}
			}
		});
	}
	/* 250618 메인메뉴(GNB) HTML 수정 임정규 */


	/* 고용24 '콘텐츠 홈' UI - 수정v4 */
	var $cb_depth1 = $('.cb_depth1');
	var $con_bnt = $cb_depth1.find('.con_bnt');

	$con_bnt
		.on('mousedown', function () {
			preventFocus = true;
		})
		.on('click', function (e) {
			e.preventDefault();
			handleContentsDepth1($(this));
		})
		.on('focusin', function () {
			if (preventFocus) {
				preventFocus = false;
				return;
			}
			handleContentsDepth1($(this));
		});

	function handleContentsDepth1($this) {
		/* dimmed 클릭 시 닫기 */
		$('.dimmed').off().on('click', function() {
			if(!isGnbOpen) return;

			$('body').removeClass('level');
			var ariaTarget = $("#wrap").children("section, footer");

			//GNB 닫기
			isGnbOpen = false;
			$(this).removeClass('active');

			$('#header_bottom').removeClass('extend').height(0);
			$gnb.find('>ul >li >a').attr('aria-expanded', false);
			$gnb.find('.gnb2depth').removeClass('active'); //.find('>li >a').not(".btn_link_new").attr('title', '');
			$gnb.find('.gnb3depth').removeClass('active');

			// 검색 닫기 - 검색리뉴얼
			$JSsearchToggle.removeClass('on').attr('aria-pressed', false);
			ariaTarget.removeAttr("aria-hidden");
			/* $('#header_menutree .sub_search_wrap').removeClass('active');*/

			/* 고용24 '콘텐츠 홈' UI - 수정v4 - 고용정보 콘텐츠 메뉴 감추기 */
			$('.cb_depth1 .con_bnt').attr('aria-expanded', false).siblings('.cb_depth2').removeClass('active');
		})

		$gnb.find('>ul >li >a').attr('aria-expanded', false);
		$gnb.find('.gnb2depth').removeClass('active');
		$gnb.find('.gnb3depth').removeClass('active');

		if ($this.attr('aria-expanded') === 'true') {
			$('body').removeClass('level');
			isGnbOpen = false;
			$('.dimmed').removeClass("active");
			$this.closest('#header_bottom').removeClass('extend').height(0);

			$this.attr('aria-expanded', false).siblings('.cb_depth2').removeClass('active');
		} else {
			$('body').addClass('level');
			isGnbOpen = true;
			$('.dimmed').addClass("active");
			$this.closest('#header_bottom').addClass('extend');
			$this.attr('aria-expanded', true).siblings('.cb_depth2').addClass('active');

			setTimeout(function () {
				var $gnb2 = $this.siblings('.cb_depth2');
				var _gnb2height = Math.floor($gnb2.height());
				var maxHeight = Math.max(_gnb2height);

				$('.new #header_bottom').height(maxHeight + 112);
			}, 10);
		}

		var $tgEl = $('.cb_depth2 a').last();
		$tgEl.off('keydown').on('keydown', function (e) {
			var keyCode = e.keyCode || e.which;
			if (keyCode === 9 && !e.shiftKey) {
				e.preventDefault();
				$('.dimmed').removeClass("active");
				$('#header_bottom').removeClass('extend').height(0);
				$this.attr('aria-expanded', false).siblings('.cb_depth2').removeClass('active');
				$('.header_allmenu').focus();
			}
		});
	}

	/* 고용24 '콘텐츠 홈' UI - 수정v4 end */


	/* 20250625 GNB 화면/확대축소 설정(임정규) */
	/* GNB 화면/확대 축소  */
	var $JSscreenToggle = $(".JS-screenToggle");
	var $screenSizeBox = $JSscreenToggle.siblings("div");
	var $zoomButtons = $screenSizeBox.find(".screen button, .screen_btns button.screen_reset");

	// 토글 버튼 클릭 시 screen_size 영역 열고 닫기
	$JSscreenToggle.on('click', function () {
		$('body').removeClass('level');

		/* GNB 닫기 */
		$('#header_bottom').removeClass('extend').height(0);
		$gnb.find('>ul >li >a').attr('aria-expanded', false);
		$gnb.find('.gnb2depth').removeClass('active').find('>li >a').not(".btn_link_new").attr('title', '');
		$gnb.find('.gnb3depth').removeClass('active');

		/* 고용24 '콘텐츠 홈' UI - 수정v4 - 고용정보 콘텐츠 메뉴 감추기 */
		$('.cb_depth1 .con_bnt').attr('aria-expanded', false).siblings('.cb_depth2').removeClass('active');

		/* 검색 닫기 - 검색리뉴얼 */
		 $JSsearchToggle.removeClass('on').attr('aria-pressed', false);
		 /*$('#header_menutree .sub_search_wrap').removeClass('active');*/

		/* 딤드 닫고 소스 시작 */
		$('.dimmed').removeClass('active');
		var $this = $(this);
		var isExpanded = $this.attr('aria-expanded') === 'true';
		var $targetBox = $this.siblings('div');

		/* 모든 토글 초기화 */
		$JSscreenToggle.attr('aria-expanded', 'false').removeClass('active');
		$JSscreenToggle.siblings("div").removeClass('active');


		// 자기 자신이 열려 있지 않으면 열기
		if(!isExpanded) {
			$('body').addClass('level');
			$this.attr('aria-expanded', 'true').addClass('active');
			$targetBox.addClass('active');
			$('.screen_size .screen .screen_title').attr('tabindex', '-1').focus(); /* 251210 글자·화면 설정 다크모드 선택 추가 */
		}
	});

	// 줌 버튼 클릭 시 동작
	$zoomButtons.on("click", function () {
		var zomm = 1;

		if ($(this).hasClass("btn_size")) {
			$zoomButtons.filter(".btn_size").attr('title', '').removeClass('active');
			$(this).attr('title', '선택됨').addClass('active');
		}

		if ($(this).hasClass("sm")) zomm = 0.9;
		else if ($(this).hasClass("md")) zomm = 1;
		else if ($(this).hasClass("lg")) zomm = 1.1;
		else if ($(this).hasClass("xlg")) zomm = 1.2;
		else if ($(this).hasClass("xxlg")) zomm = 1.3;
		else if ($(this).hasClass("screen_reset")) {
			zomm = 1;
			$zoomButtons.filter(".btn_size").attr('title', '').removeClass('active');
			$screenSizeBox.find("li:eq(1) .btn_size").attr('title', '선택됨').addClass('active');
		}

		localStorage.setItem("gfnDefaultScale", zomm);
		$("body").css("zoom", zomm);
	});

	// 페이지 로딩 시 저장된 줌 값 적용 및 버튼 상태 반영
	var gfnDefaultScale = localStorage.getItem("gfnDefaultScale") || "1";
	$("body").css("zoom", gfnDefaultScale);

	// 버튼 상태 초기화
	var zoomIndexMap = {
		"0.9": 0,
		"1": 1,
		"1.1": 2,
		"1.2": 3,
		"1.3": 4
	};

	var index = zoomIndexMap[gfnDefaultScale];
	if (index !== undefined) {
		$zoomButtons.filter(".btn_size").attr('title', '').removeClass('active');
		$screenSizeBox.find(`li:eq(${index}) .btn_size`).attr('title', '선택됨').addClass('active');
	}

	/* 251210 글자·화면 설정 다크모드 선택 추가 */
	$('.screen_size .screen_close').on('click', function() {
		$('body').removeClass('level');
		$JSscreenToggle.attr('aria-expanded', false).removeClass('active').focus().siblings('div').removeClass('active');
	});
	/* 251210 글자·화면 설정 다크모드 선택 추가 end */

	/* // 20250625 GNB 화면/확대축소 설정(임정규) */


	// qucick menu
	/*
	$("#quick_menu").on({
		mouseover : function(){
			$(this).addClass("on");
			$(".quick_top").addClass("on");
		},
		mouseleave : function(){
			$(this).removeClass("on");
			$(".quick_top").removeClass("on");
		},
		focusin :  function(){
			$(this).addClass("on");
			$(".quick_top").addClass("on");
		},
		focusout : function(){
			$(this).removeClass("on");
			$(".quick_top").removeClass("on");
		},
	});
	*/

	// lnb 2depth
	$('.lnb > ul > li.depth > a').attr({'role': 'button', 'aria-expanded': 'false'});
	$('.lnb > ul > li.depth > a.on').attr('aria-expanded', 'true');
	$('.lnb > ul > li.depth > a').click(function(){
		var depth2 = $(this).hasClass('on');
		if(depth2){
			$(this).removeClass('on');
			$(this).siblings('ul').stop(true,true).slideUp();
            $(this).attr('aria-expanded', 'false');
		}else{
			$('.lnb ul > li.depth > a').removeClass('on').attr('aria-expanded', 'false');
			$('.lnb ul > li.depth > ul').stop().slideUp();
			$(this).addClass('on').attr('aria-expanded', 'true');;
			$(this).siblings('ul').stop(true,true).slideDown();
		}
	});
	// lnb 3depth
	$('.lnb > ul > li.depth > ul > li.depth > a').click(function(){
		$(this).attr('role', 'button');
		var depth3 = $(this).hasClass('on');
		if(depth3){
			$(this).removeClass('on');
			$(this).siblings('ul').stop(true,true).slideUp();
            $(this).attr('aria-expanded', 'true');
		}else{
			$('.lnb ul > li > ul > li.depth > a').removeClass('on');
			$('.lnb ul > li > ul > li.depth > ul').stop().slideUp();
			$(this).addClass('on');
			$(this).siblings('ul').stop(true,true).slideDown();
            $(this).attr('aria-expanded', 'false');
		}
	});

	// 스텝 프로그레스
	$("ul.form_progress > li.on").last().addClass("last-child");

	// 스크롤 이벤트
	$(".tab_title_wrap").length && ui.scrollEvent();

	// file uploading
	$('.box_file_progress > .close').click(function(){
		$('.box_file_progress').removeClass('on');
	});

	$({ val : 0 }).animate({ val : 100 }, {
		duration: 3000,
	   step: function() {
		 $(".progress_num").text(Math.floor(this.val));
	   },
	   complete: function() {
		 $(".progress_num").text(Math.floor(this.val));
		 $(".progress_num").css("color","#4D65E1");
	   }
	});

	$('.expend_btn_td > button').off('click').on('click', function() {
		if ($(this).hasClass('exp')) {
			$(this).parents('tr').nextAll('.expend_tr').hide();
			$(this).find('span').text('펼치기');
			$(this).removeClass('exp');
		} else {
			$(this).parents('tr').nextAll('.expend_tr').show();
			$(this).find('span').text('닫기');
			$(this).addClass('exp');
		}
	});

	$('.expend_ctr_btn .btn_ctr').off('click').on('click', function() {
		if ($(this).hasClass('exp')) {
			$(this).parents('tr').next('.expend_ctr').hide();
			$(this).find('span.blind').text('펼치기');
			$(this).removeClass('exp');
		} else {
			$(this).parents('tr').next('.expend_ctr').show();
			$(this).find('span.blind').text('닫기');
			$(this).addClass('exp');
		}
	});

	$('.btn_expand_section').off('click').on('click', function(){
		if($(this).hasClass('exp')){
			$(this).closest('.expand_section_wrap').find('.expand_content_area').hide();
			$(this).closest('.expand_section_wrap').removeClass('btn_expand_active');
			$(this).removeClass('exp').find('.blind').text('펼치기');
		}else{
			$(this).closest('.expand_section_wrap').find('.expand_content_area').show();
			$(this).closest('.expand_section_wrap').addClass('btn_expand_active');
			$(this).addClass('exp').find('.blind').text('닫기');
		}
	})

	$('.rdo_chk_expand.checked').each(function(){
		if($(this).is(':checked')){
			$(this).closest('.rdo_expand_group').next('.item').show();
			$(this).closest('.cell').next('.expand_check_area').show();
		}else{
			$(this).closest('.rdo_expand_group').next('.item').hide();
			$(this).closest('.cell').next('.expand_check_area').hide();
		}
	});
	$('.rdo_chk_expand').off('click').on('click', function(){
		if($(this).hasClass('checked')){
			$(this).closest('.rdo_expand_group').next('.item').show();
			$(this).closest('.cell').next('.expand_check_area').show();
		}else{
			$(this).closest('.rdo_expand_group').next('.item').hide();
			$(this).closest('.cell').next('.expand_check_area').hide();
		}
	});

	//마이페이지
	$('.my_info_area .mypage_toggle').click(function(){
		$(this).toggleClass('on');
	});

	$('.my_status_area').each(function() {
		const $this = $(this);
		var tabBtn = $this.find('.tab_wrap .tab_title > button');
		var tabCont = $this.find('.tab_wrap .status_cont');

		tabBtn.on('click', function() {
			var index = $(this).index();

			$(this).addClass('active');
			tabBtn.not($(this)).removeClass('active');
			tabCont.removeClass('active');
			tabCont.eq(index).addClass('active');
		});
	});

	// 이직 확인서 제출용
	$('.jobs_confirm .confirm').on('click', function() {
		var $this = $(this);
		if ($this.hasClass('type01')) {
			$this.removeClass('type01').addClass('type02').parent().find('.confirm_layer').hide();
		} else if ($this.hasClass('type02')) {
			$this.removeClass('type02').addClass('type01').parent().find('.confirm_layer').show();
		}
	});

	// 검색테이블 리스트
	let boxFormTable = $('article.box_form_content table').filter(function() {
        return $(this).find('input, select').length > 0 || $(this).hasClass('notCaption');
    });

	// 검색테이블 내 caption 삭제
	boxFormTable.find('caption').remove();

	// boxFormTable 리스트 중 검색테이블 내 th를 td.new_th로 변경
	for(let i = 0; i < boxFormTable.length; i++) {
		let th = boxFormTable[i].querySelectorAll('th');

		th.forEach(function(item){
			item.removeAttribute('scope');
			item.classList.add('new_th');
			let thAfter = item.outerHTML.replace("<th", "<td").replace("</th", "</td");
			item.outerHTML = thAfter;
		});
	}

	// tab keyboard action
	$(document).ready(function() {
		const $tabs = $('[role="tab"]');
		$tabs.on('keydown', function(e) {
			if(e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
				e.preventDefault();

				const currentIndex = $tabs.index(this);
				let nextIndex;

				if(e.key === 'ArrowRight') {
					nextIndex = (currentIndex + 1) % $tabs.length;
				} else {
					nextIndex = (currentIndex - 1 + $tabs.length) % $tabs.length;
				}

				$tabs.eq(nextIndex).focus();
			}
		});
	});

	// input[type="text"] placeholder와 title을 같게
	// let inputText = document.querySelectorAll('input[type="text"][placeholder]:not(:read-only):not(:disabled)');
	// inputText.forEach(function(item){
	// 	let inputTextPh = item.placeholder;
	// 	item.title = inputTextPh;
	// });

	// p태그 중 타이틀 역할인 것을 헤딩태그로 변경(p를 h3로 변경할 때만 가능)
	let pTitle = document.querySelectorAll('p.t2_sb, p.t1_sb, p.t3_sb');
	let uploadTl = document.querySelectorAll('p[class*="upload_tl"]');

	let changePArr = [pTitle, uploadTl]; //변경할 변수 배열

	for(let i = 0; i < changePArr.length; i++) {
		// console.log(changePArr[i]);

		changePArr[i].forEach(function(item){
			item.outerHTML = item.outerHTML.replace("<p", "<h3").replace("</p", "</h3");
		});
	}

	// link title 변경
	let linkText = document.querySelectorAll('a');
	linkText.forEach(function(item) {
		let titleAttr = item.getAttribute('title');
		// 링크에 btn_link class가 있거나 title에 새창이 있을 때 title을 새창 열림으로 변경
		if(item.classList.contains('btn_link') || (titleAttr && titleAttr.includes('새창') && !titleAttr.includes('새창 열림'))) {
			if(item.textContent !== "") {
				item.setAttribute('title', '새창 열림');
			}
		} else {
			if(item.textContent !== "") {
				//기존 가지고 있던 title의 값이 없으면 title 어트리뷰트 삭제.
				//기존은 아래 분기 없이 item.removeAttribute('title');
				//워크넷쪽 탭때문에 해당 분기 생성하였으나, 이슈 있을 시
				//item.parent(".tab_title")의 타이틀만 남겨두는식으로 접근 바람.
				if(item.hasAttribute("title")
				  &&(item.getAttribute("title") == "" || item.getAttribute("title") == null)){
					item.removeAttribute('title');
				}
			}
		}
	});

	/*챗봇 인풋 타이틀 추가
	let chatbot = document.querySelectorAll('div.chatbot-comeback');
	if(chatbot) {
		$("#chatbotSendmessage").attr("title", "챗봇 데이터 수집 메시지");
		$(".chatbot-comeback").removeClass("disabled");
		$(".chatbot-comeback").css("display", "block");
	}*/

	// select title 넣기
	let selectTag = document.querySelectorAll('select:not(label > select)');

	selectTag.forEach(function(item){
		if(!item.title) { //타이틀이 없을 때 작동
			if(item.id) { //아이디가 있을 때 작동
				let label = document.querySelector(`label[for="${item.id}"]`);
				if(!label) { //이어진 라벨이 없으면
					selectTitHanlder();
				}
			} else { //아이디도 없고 타이틀도 없으면
				selectTitHanlder();
			}
		}

		// 셀렉트에 타이틀 넣어주는 함수
		function selectTitHanlder (){
			let titValueArr = [
				/*
				{
					selText: "셀렉트 옵션에 들어가는 단어",
					selTit: '타이틀에 뭐라고 넣을지',
				},
				*/
				{
					selText: "씩", /* 10개씩, 20개씩이 들어간 셀렉트 */
					selTit: '단위를 선택해 주세요.',
				},
			]

			for(let i = 0; i < titValueArr.length; i++) {
				let selectOpTxt = item.querySelector('option').innerText.indexOf(`${titValueArr[i].selText}`);

				if(selectOpTxt > -1) {
					item.title = titValueArr[i].selTit;
					break;
				}
			}
		}
	});
});


/* Swiper 슬라이드 모음 */
const slider = {
	obj: {},
	active(id, type, override) {
		type = type || 'optClickable';
		var $sliderObj = $('#'+id);
		var $container = $sliderObj.find('.swiper-container');
		if(!$container.length) return;
		var option;

		/* 옵션을 모두 새로 넣거나 일부만 추가할 경우  */
		if(override?.replaceAll) {
			const {replaceAll, ...overrideOnly} = override;
			option = overrideOnly;
		} else {
			option = options.merge(type, id);
			if(override && typeof override === 'object') {
				option = $.extend(true, {}, option, override);
			}
		}

		if(option.pagination) {
			option.pagination = {
				...option.pagination,
				el: $sliderObj.find('.swiper-pagination-fraction')[0] || null,
			}
		}
		if(option.navigation) {
			option.navigation = {
				nextEl: $sliderObj.find('.swiper-button-next')[0] || null,
				prevEl: $sliderObj.find('.swiper-button-prev')[0] || null,
			}
		}

		if(typeof Swiper !== 'undefined') {
			var swiper = new Swiper($container[0], option);
		} else {
			console.warn('Swiper 로드 안됨')
		}

		this.obj[id] = swiper;
		/* 자동슬라이드 */
		if(option.autoplayControl) {
			option.autoplayControl($sliderObj, swiper);
		}
	},
}

const options = {
	default: {
		observer: true,
		observeParents: true,
		observeSlideChildren: true,
		spaceBetween: 10,
		slidesPerView: 1,
		direction: 'horizontal',
		a11y: {
			enabled: true,
		},
		navigation: {
			nextEl: ".swiper-button-next",
			prevEl: ".swiper-button-prev",
		},
		on: {
			init: function() {
				tabChangeSwiper(this);
			},
			slideChange: function() {
				tabChangeSwiper(this);
			},
			transitionEnd() {
				tabChangeSwiper(this);
			},
		}
	},
	/* 기본 버튼형: ●○○ */
	optClickable: {
		default: {
			pagination: {
				clickable: true,
				renderBullet: function(index) {
					return '<button type="button" class="swiper-pagination-bullet" title="' +(index + 1) + '번 슬라이드로 이동"></button>'
				}
			},
		},
	},
	/* 숫자형: 1/3 */
	optFraction: {
		default: {
			pagination: {
				type: 'fraction',
			},
		},
	},
	/* 슬라이드 자동 플레이 */
	optAuto: {
		default: {
			loop: true,
			autoplay: {
				delay: 4000,
				disableOnInteraction: false,
				pauseOnMouseEnter: true,
			},
			autoplayControl: ($sliderObj, swiper) => {
				var $autoplay = $sliderObj.find('.autoplay');

				if(swiper.slides.length === 1) {
					$sliderObj.addClass('slide_single')
				} else {
			        $sliderObj.removeClass('slide_single');
			    }

				$autoplay.on('click', function() {
					if($(this).hasClass('swiper_stop')) {
						swiper.autoplay.stop();
						$(this).removeClass('swiper_stop').addClass('swiper_start').attr('aria-lable', '슬라이드 시작').find('span').text('시작');
					} else {
						swiper.autoplay.start();
						$(this).removeClass('swiper_start').addClass('swiper_stop').attr('aria-lable', '슬라이드 정지').find('span').text('정지');
					}
				});
				$sliderObj.find('.swiper-slide a').on('focusin', function() {
					swiper.autoplay.stop();
				});
				$sliderObj.find('.swiper-slide a').on('focusout', function() {
					swiper.autoplay.start();
				});

			}
		},
	},
	merge: function(type, key) {
		return {
			...this.default,
			...(this[type]?.default || {}),
			...(this[type]?.[key] || {})
		}
	}
}
/* 스와이프 탭이동시 slides aria-hidden, tabindex -1 작업  */
function tabChangeSwiper(swiper) {
	var slidesPerViewValue = swiper.params.slidesPerView;

	$(swiper.slides).closest('.swiper').find('.swiper-button-next, .swiper-button-prev').removeAttr('aria-hidden aria-label disabled');
	$(swiper.slides).attr("aria-hidden", "true").find('a').attr("tabindex", "-1");

	if(slidesPerViewValue >= 2) {
		for(var i = swiper.activeIndex; i < swiper.activeIndex + slidesPerViewValue; i++) {
			$(swiper.slides).eq(i).attr("aria-hidden", "false").find('a').attr("tabindex", "0");
		}
	} else {
		var idx = swiperActiveIndex(swiper);
		$(swiper.slides).eq(idx).attr("aria-hidden", "false").find('a').attr("tabindex", "0");
	}
}
// slidesPerView: 'auto'시 마지막 index 찾기
function swiperActiveIndex(swiper) {
	if(swiper.isEnd) {
		return swiper.slides.length -1;
	}
	return swiper.activeIndex;
}

/* 고용24 PC 공통 날짜 선택 */
;(function ($) {
    'use strict';

    // YYYY-MM-DD 형식의 공통 공휴일을 이 목록에 등록합니다.
    var commonHolidays = [];

    var trigger = 'button[w24-picker], button[w24-datepicker], button[w24-date-picker], button[data-work24-datepicker]';
    var active;
    var languages = {
        ko: {
            day: '날짜 선택', month: '월 선택', multi: '다중 날짜 선택', workday: '날짜 선택',
            year: '연도', monthField: '월', prev: '이전', next: '다음',
            today: '오늘', thisMonth: '이번 달', close: '닫기', apply: '적용',
            reset: '초기화', count: '날짜 개수', remove: '삭제',
            days: ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'],
            short: ['일', '월', '화', '수', '목', '금', '토'],
            months: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월']
        },
        en: {
            day: 'Choose date', month: 'Choose month', multi: 'Choose dates', workday: 'Choose dates',
            year: 'Year', monthField: 'Month', prev: 'Previous', next: 'Next',
            today: 'Today', thisMonth: 'This month', close: 'Close', apply: 'Apply',
            reset: 'Reset', count: 'Selected dates', remove: 'Remove',
            days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            short: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
            months: ['January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December']
        }
    };

    function pad(number) {
        return number < 10 ? '0' + number : String(number);
    }

    function format(date, monthOnly) {
        var month = date.getFullYear() + '-' + pad(date.getMonth() + 1);
        return monthOnly ? month : month + '-' + pad(date.getDate());
    }

    function parse(value, monthOnly) {
        if (!(monthOnly ? /^\d{4}-\d{2}$/ : /^\d{4}-\d{2}-\d{2}$/).test(value)) return null;
        var parts = value.split('-');
        var date = new Date(+parts[0], +parts[1] - 1, monthOnly ? 1 : +parts[2]);
        return format(date, monthOnly) === value ? date : null;
    }

    function button(text, action, label) {
        var $button = $('<button type="button">').attr('w24-picker-action', action).text(text);
        if (label) $button.attr('aria-label', label);
        return $button;
    }

    var legacyOptionNames = {
        'holiday-add': 'holidays-add',
        'holiday-exclude': 'holidays-exclude',
        'year': 'locked-year',
        'month': 'locked-month',
        'count': 'count-target',
        'skip-weekends': 'disable-weekends',
        'view': 'presentation',
        'min': 'min-count',
        'max': 'max-count'
    };

    function dateOption($trigger, name) {
        var value = $trigger.attr('w24-picker-' + name);
        if (value !== undefined) return value;

        var legacyName = legacyOptionNames[name] || name;
        value = $trigger.attr('w24-date-' + legacyName);
        return value === undefined ? $trigger.attr('data-dp-' + legacyName) : value;
    }

    function dateList($trigger, attribute) {
        var raw = dateOption($trigger, attribute) || '';
        return $.grep(raw.split(/[,\s]+/), function (value) { return !!parse(value, false); });
    }

    function buildHolidays($trigger) {
        var holidays = {};
        var dates = commonHolidays.concat(
            dateList($trigger, 'holidays'),
            dateList($trigger, 'holiday-add')
        );
        $.each(dates, function (_, value) {
            if (parse(value, false)) holidays[value] = true;
        });
        $.each(dateList($trigger, 'holiday-exclude'), function (_, value) {
            delete holidays[value];
        });
        return holidays;
    }

    function canSelect(state, date) {
        if (date < state.min || date > state.max) return false;
        if (state.fixedMonth !== null && state.fixedMonth !== undefined && date.getMonth() !== state.fixedMonth) return false;
        if (state.monthOnly || (state.popup && !state.disableWeekends)) return true;
        var weekday = date.getDay();
        if (state.disableWeekends && (weekday === 0 || weekday === 6)) return false;
        return !state.holidays[format(date, false)];
    }

    function findDate(state, date, direction, first, last) {
        var candidate = new Date(+date);
        first = first || state.min;
        last = last || state.max;
        while (candidate >= first && candidate <= last) {
            if (canSelect(state, candidate)) return candidate;
            candidate.setDate(candidate.getDate() + direction);
        }
        return null;
    }

    function configuredYear($trigger, attribute) {
        var value = dateOption($trigger, attribute);
        return /^[1-9]\d{3}$/.test(value) ? Number(value) : null;
    }

    function yearBounds($trigger) {
        var min = configuredYear($trigger, 'min-year');
        var max = configuredYear($trigger, 'max-year');
        return min && max && min > max ? { min: null, max: null } : { min: min, max: max };
    }

    function yearOptions(bounds, year) {
        return {
            min: bounds.min || Math.max(1000, year - 10),
            max: bounds.max || Math.min(9999, year + 10)
        };
    }

    function updateYearOptions(state, year) {
        var range = yearOptions(state.years, year);
        var key = range.min + ':' + range.max;
        if (state.$year.data('yearRange') !== key) {
            state.$year.empty().data('yearRange', key);
            for (var optionYear = range.min; optionYear <= range.max; optionYear++) {
                $('<option>').val(optionYear).text(optionYear + (state.lang === 'ko' ? '년' : '')).appendTo(state.$year);
            }
        }
        state.$year.val(year);
    }

    function setup(element) {
        var $trigger = $(element);
        var mode = $trigger.attr('w24-picker');
        if (mode === undefined) mode = $trigger.attr('w24-datepicker');
        if (mode === undefined) mode = $trigger.attr('w24-date-picker');
        if (mode === undefined) mode = $trigger.attr('data-work24-datepicker');
        if (mode === 'multiple') mode = 'multi';
        if (mode !== 'month' && mode !== 'multi' && mode !== 'workday') mode = 'day';
        var workday = mode === 'workday';
        var multi = mode === 'multi' || workday;

        var state = $trigger.data('work24Datepicker');
        if (state) return state;

        var lang = dateOption($trigger, 'lang') === 'en' ? 'en' : 'ko';
        var $name = $trigger.children('.blind').first();
        var label = ($name.length ? $name : $trigger).text().replace(/\s+/g, ' ').trim();
        var $display = $trigger.prev('input[type="text"], input:not([type])');
        var generatedInput = !$display.length;
        if (generatedInput) $display = $('<input type="text" class="input_txt">').insertBefore($trigger);
        label = label || $trigger.attr('title');
        if ($display.attr('title') && label) label = $display.attr('title') + ' ' + label;

        var $field = $trigger.parent('.box_ipt, .w24dp_field');
        if (!$field.length) {
            $display.add($trigger).wrapAll('<div class="w24dp_field">');
            $field = $trigger.parent();
        }
        $field.toggleClass('w24dp_field_wide', multi);
        var $value = multi ? $('<input type="hidden">') : $display;
        var countTarget = dateOption($trigger, 'count');
        var $countScope = $trigger.closest('[w24-picker-scope], [w24-date-scope], [data-dp-scope]');
        if (!$countScope.length) $countScope = $trigger.closest('form');
        var disableWeekends = dateOption($trigger, 'skip-weekends');
        var displayName = $display.attr('name');
        var name = displayName || dateOption($trigger, 'name');
        var initial = dateOption($trigger, 'value');
        var hasInitial = initial !== undefined;
        if (initial === undefined) initial = $display.val();
        if (name && multi) {
            $display.removeAttr('name');
            $value.attr('name', name).insertAfter($trigger);
        } else if (name && !displayName) {
            $display.attr('name', name);
        }

        var years = yearBounds($trigger);
        var monthSetting = dateOption($trigger, 'month');
        var absoluteMonth = parse(monthSetting, true);
        var fixedYear = absoluteMonth ? absoluteMonth.getFullYear() : configuredYear($trigger, 'year');
        var fixedMonth = absoluteMonth ? absoluteMonth.getMonth() :
            (/^(0?[1-9]|1[0-2])$/.test(monthSetting) ? Number(monthSetting) - 1 : null);
        if (fixedYear) years = { min: fixedYear, max: fixedYear };
        state = {
            $trigger: $trigger, $display: $display, $field: $field, $value: $value, mode: mode, lang: lang, words: languages[lang],
            monthOnly: mode === 'month', multi: multi,
            $countTarget: workday && countTarget ? $countScope.find(countTarget).filter('input').first() : $(),
            years: years,
            min: new Date(years.min || 1000, 0, 1), max: new Date(years.max || 9999, 11, 31),
            fixedYear: fixedYear, fixedMonth: fixedMonth,
            disableWeekends: disableWeekends === undefined ? workday : disableWeekends === 'true',
            popup: multi && dateOption($trigger, 'view') === 'popup',
            holidays: buildHolidays($trigger),
            label: label || languages[lang][mode]
        };

        if (fixedMonth !== null) {
            state.min = new Date(state.min.getFullYear(), fixedMonth, 1);
            state.max = new Date(state.max.getFullYear(), fixedMonth + 1, 0);
        }

        $trigger.data('work24Datepicker', state).attr({
            'aria-haspopup': 'dialog', 'aria-expanded': 'false', lang: lang
        });

        if (!$name.length) $name = $('<span class="blind">').text(state.label);
        $name.detach();
        $trigger.empty().addClass('btn_calendar w24dp_trigger').append($name);
        if (!$field.is('.box_ipt')) $display.addClass('w24dp_display');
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
        var initialValues = initial.split(',');
        var values = $.grep(initialValues, function (value, index) {
            var date = parse(value, state.monthOnly);
            return date && canSelect(state, date) && $.inArray(value, initialValues) === index;
        }).sort();
        if (state.multi || values.length || generatedInput || hasInitial) {
            setValue(state, state.multi ? values : values.slice(0, 1));
        } else {
            updateTriggerName(state);
        }
        $display.on('input.work24Datepicker change.work24Datepicker', function () {
            if (state.multi) {
                syncTypedDates(state);
            }
            updateTriggerName(state);
        });
        return state;
    }

    function setValue(state, values) {
        var text = values[0] || '';
        if (values.length > 1) {
            text += state.lang === 'ko' ? ' 외 ' + (values.length - 1) + '일' : ' + ' + (values.length - 1) + ' more';
        }
        state.displaySummary = text;
        state.$display.val(text);
        if (state.multi) state.$display[0].setCustomValidity('');
        updateTriggerName(state);
        if (state.multi) {
            state.summaryValues = values.join(',');
            state.$value.val(state.summaryValues);
        }
        state.$countTarget.val(values.length);
    }

    function syncTypedDates(state) {
        var text = state.$display.val().trim();
        if (state.$display.val() === state.displaySummary) text = state.summaryValues;
        var entries = text ? text.split(/\s*,\s*/) : [];
        var values = $.grep(entries, function (entry) {
            var date = parse(entry, false);
            return date && canSelect(state, date);
        });
        var valid = values.length === entries.length;
        var message = state.lang === 'ko' ?
            '선택할 수 있는 날짜를 YYYY-MM-DD 형식으로 입력하고 쉼표로 구분해 주세요.' :
            'Enter selectable dates in YYYY-MM-DD format, separated by commas.';
        state.$display[0].setCustomValidity(valid ? '' : message);
        var unique = valid ? $.grep(values, function (entry, index) {
            return $.inArray(entry, values) === index;
        }).sort() : [];
        var value = unique.join(',');
        if (state.$value.val() !== value) {
            state.$value.val(value).trigger('change');
            state.$countTarget.val(unique.length).trigger('change');
        }
    }

    function updateTriggerName(state) {
        var text = state.$display.val();
        state.$trigger.attr('aria-label', text ? state.label + ' ' + text : state.label);
    }

    function describe(state, date) {
        var words = state.words;
        var month = words.months[date.getMonth()];
        if (state.lang === 'ko') {
            return date.getFullYear() + '년 ' + month +
                (state.monthOnly ? '' : ' ' + date.getDate() + '일 ' + words.days[date.getDay()]);
        }
        return month + (state.monthOnly ? ' ' : ' ' + date.getDate() + ', ') +
            date.getFullYear() + (state.monthOnly ? '' : ', ' + words.days[date.getDay()]);
    }

    function position(state) {
        if (state.popup) return;
        var rect = state.$field[0].getBoundingClientRect();
        var width = state.$dialog.outerWidth();
        var height = state.$dialog.outerHeight();
        var left = Math.max(8, Math.min(rect.left, document.documentElement.clientWidth - width - 8));
        var top = rect.bottom + 4;
        if (top + height > document.documentElement.clientHeight - 8) {
            top = Math.max(8, rect.top - height - 4);
        }
        state.$dialog.css({ left: left, top: top });
    }

    function clamp(state, date) {
        return date < state.min ? state.min : date > state.max ? state.max : date;
    }

    function moveMonth(date, amount) {
        var target = new Date(date.getFullYear(), date.getMonth() + amount, 1);
        var lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
        target.setDate(Math.min(date.getDate(), lastDay));
        return target;
    }

    function focusCalendar(state) {
        var $date = state.$body.find('[tabindex="0"]');
        var target = ($date.length ? $date : state.$dialog.find('[w24-picker-action="close"]'))[0];
        if (target) target.focus();
    }

    function todayButtonDisabled(state, date) {
        var today = state.today;
        var sameYear = date.getFullYear() === today.getFullYear();
        var containsToday = sameYear && (state.monthOnly || date.getMonth() === today.getMonth());
        return containsToday || today < state.min || today > state.max ||
            (state.fixedMonth !== null && today.getMonth() !== state.fixedMonth);
    }

    function render(state, focusDate) {
        var date = state.cursor;
        var year = date.getFullYear();
        var month = date.getMonth();
        if (!canSelect(state, date)) {
            var first = new Date(year, month, 1);
            var last = new Date(year, month + 1, 0);
            var preferred = findDate(state, date, 1, first, last) || findDate(state, date, -1, first, last);
            if (preferred) state.cursor = date = preferred;
        }
        var words = state.words;
        var count = state.monthOnly ? 12 : 7 * Math.ceil(
            (new Date(year, month, 1).getDay() + new Date(year, month + 1, 0).getDate()) / 7
        );
        var columns = state.monthOnly ? 4 : 7;
        var start = new Date(year, month, 1).getDay();
        var period = state.monthOnly ? String(year) + (state.lang === 'ko' ? '년' : '') :
            describe({ words: words, lang: state.lang, monthOnly: true }, date);
        if (state.$heading.text() !== period) state.$heading.text(period);

        updateYearOptions(state, year);
        state.$month.val(month);
        var step = state.monthOnly || state.fixedMonth !== null ? 12 : 1;
        state.$prev.prop('disabled', moveMonth(date, -step).getFullYear() < state.min.getFullYear());
        state.$next.prop('disabled', moveMonth(date, step).getFullYear() > state.max.getFullYear());
        var current = format(state.today, state.monthOnly);
        state.$today.prop('disabled', todayButtonDisabled(state, date));

        state.$body.empty();
        var $row;
        for (var i = 0; i < count; i++) {
            if (i % columns === 0) $row = $('<tr>').appendTo(state.$body);
            var item = state.monthOnly ? new Date(year, i, 1) : new Date(year, month, i - start + 1);
            var key = format(item, state.monthOnly);
            var inPeriod = state.monthOnly || item.getMonth() === month;
            var $cell = $('<td>').appendTo($row);
            if (!inPeriod) continue;

            var enabled = canSelect(state, item);
            var selected = enabled && $.inArray(key, state.draft) !== -1;
            var label = describe(state, item);
            var $item = $('<span class="w24dp_date">')
                .text(state.monthOnly ? (state.lang === 'ko' ? words.months[i] : words.months[i].slice(0, 3)) : (state.popup ? pad(item.getDate()) : item.getDate()))
                .appendTo($cell);

            $cell.attr('aria-label', label);
            if (key === current) $cell.attr('aria-current', state.monthOnly ? 'true' : 'date');
            if (!enabled) {
                $cell.attr('aria-disabled', 'true');
                continue;
            }

            var focused = key === format(date, state.monthOnly);
            $cell.attr({ 'w24-picker-date': key, tabindex: focused ? '0' : '-1', 'aria-selected': String(selected) });
            if (!state.monthOnly && selected) {
                var prev = format(new Date(item.getFullYear(), item.getMonth(), item.getDate() - 1), false);
                var next = format(new Date(item.getFullYear(), item.getMonth(), item.getDate() + 1), false);
                $cell.toggleClass('w24dp_joined_prev', i % columns !== 0 &&
                    item.getDate() > 1 && $.inArray(prev, state.draft) !== -1);
                $cell.toggleClass('w24dp_joined_next', i % columns !== columns - 1 && item.getDate() < new Date(year, month + 1, 0).getDate() &&
                    $.inArray(next, state.draft) !== -1);
            }
        }

        if (focusDate) focusCalendar(state);
    }

    function countOption($trigger, attribute, fallback) {
        var value = dateOption($trigger, attribute);
        return /^\d+$/.test(value) ? Number(value) : fallback;
    }

    function canApply(state) {
        var count = state.draft.length;
        if (!state.multi) return count === 1;
        return count >= countOption(state.$trigger, 'min', 0) &&
            count <= countOption(state.$trigger, 'max', Infinity);
    }

    function renderSelection(state) {
        if (state.$apply) state.$apply.prop('disabled', !canApply(state));
        if (!state.multi) return;
        state.$count.text((state.popup && state.lang === 'ko' ? '총 ' : '') + state.draft.length + (state.lang === 'ko' ? '일' : ''));
        state.$list.empty();
        $.each(state.draft, function (_, value) {
            var label = state.lang === 'ko' ? value + ' ' + state.words.remove : state.words.remove + ' ' + value;
            $('<li>').append($('<span>').text(value), button('×', 'remove', label).attr('w24-picker-remove', value))
                .appendTo(state.$list);
        });
    }

    function close(state, commit, restoreFocus) {
        var previous = state.$value.val();
        if (commit) setValue(state, state.draft);
        active = null;
        $(window).off('.work24Datepicker');
        state.$layer.remove();
        if (state.popup) {
            state.$background.removeAttr('inert');
            if (!commit) state.disableWeekends = state.originalRestriction;
        }
        state.$trigger.attr('aria-expanded', 'false').removeAttr('aria-controls');
        if (restoreFocus !== false) state.$trigger[0].focus();
        if (commit && previous !== state.$value.val()) {
            state.$value.trigger('change');
            if (state.multi) state.$display.trigger('change');
            state.$countTarget.trigger('change');
            state.$trigger.trigger('work24datepicker:change', [state.multi ? state.draft.slice() : state.$value.val()]);
        }
    }

    function select(state, key) {
        if (!state.multi) {
            state.draft = [key];
            if (!state.confirmSelection) {
                close(state, true);
                return;
            }
        } else {
            var index = $.inArray(key, state.draft);
            if (index === -1) state.draft.push(key);
            else state.draft.splice(index, 1);
            state.draft.sort();
        }
        render(state, true);
        renderSelection(state);
    }

    function gridKey(state, event) {
        var date = parse($(event.target).attr('w24-picker-date'), state.monthOnly);
        if (!date) return;
        var code = event.which || event.keyCode;
        var step = state.monthOnly ? 4 : 7;
        var offset = 0;

        if (code === 13 || code === 32) {
            event.preventDefault();
            event.stopPropagation();
            select(state, format(date, state.monthOnly));
            return;
        }
        if (code === 37) offset = -1;
        else if (code === 39) offset = 1;
        else if (code === 38) offset = -step;
        else if (code === 40) offset = step;
        else if (code === 36) offset = -(state.monthOnly ? date.getMonth() % step : date.getDay());
        else if (code === 35) offset = step - 1 - (state.monthOnly ? date.getMonth() % step : date.getDay());
        else if (code === 33 || code === 34) {
            date = moveMonth(date, (code === 33 ? -1 : 1) * (state.monthOnly || state.fixedMonth !== null || event.shiftKey ? 12 : 1));
        } else return;

        event.preventDefault();
        event.stopPropagation();
        if (state.monthOnly) date = moveMonth(date, offset);
        else date.setDate(date.getDate() + offset);
        var candidate = clamp(state, date);
        if ((!state.monthOnly || state.fixedMonth !== null) && !canSelect(state, candidate)) {
            var direction = code === 36 ? 1 : code === 35 ? -1 : (offset < 0 || code === 33 ? -1 : 1);
            var first = code === 36 ? date : null;
            var last = code === 35 ? date : null;
            if (first) last = new Date(first.getFullYear(), first.getMonth(), first.getDate() + 6);
            else if (last) first = new Date(last.getFullYear(), last.getMonth(), last.getDate() - 6);
            candidate = findDate(state, candidate, direction, first, last);
            if (!candidate) return;
        }
        state.cursor = candidate;
        render(state, true);
    }

    function handlePopupKey(state, event) {
        var code = event.which || event.keyCode;
        if (code === 27) {
            event.preventDefault();
            event.stopPropagation();
            close(state, false);
        } else if (code === 9) {
            var $stops = state.$dialog.find('button, select, input, [tabindex="0"]');
            if (!state.popup) $stops = state.$trigger.add($stops);
            $stops = $stops.filter(':visible:not(:disabled)');
            var index = $stops.index(document.activeElement);
            var next = index < 0 ? (event.shiftKey ? $stops.length - 1 : 0) :
                (index + (event.shiftKey ? -1 : 1) + $stops.length) % $stops.length;
            if (!$stops.length) return;
            event.preventDefault();
            event.stopPropagation();
            $stops[next].focus();
        } else {
            gridKey(state, event);
        }
    }

    function bind(state) {
        state.$layer.on('keydown', function (event) {
            handlePopupKey(state, event);
        }).on('click', function (event) {
            event.work24DatepickerInside = true;
            if (state.popup && event.target === this) close(state, false);
        }).on('click', '[w24-picker-date]', function () {
            state.cursor = parse($(this).attr('w24-picker-date'), state.monthOnly);
            select(state, $(this).attr('w24-picker-date'));
        }).on('change', '[w24-picker-restriction]', function () {
            state.disableWeekends = this.checked;
            state.draft = $.grep(state.draft, function (key) {
                return canSelect(state, parse(key, false));
            });
            render(state, false);
            renderSelection(state);
        }).on('change', 'select', function () {
            var month = state.monthOnly ? state.cursor.getMonth() : +state.$month.val();
            var amount = (+state.$year.val() - state.cursor.getFullYear()) * 12 + month - state.cursor.getMonth();
            state.cursor = clamp(state, moveMonth(state.cursor, amount));
            render(state, false);
        }).on('click', '[w24-picker-action]', function () {
            var action = $(this).attr('w24-picker-action');
            if (action === 'close') {
                close(state, false);
            } else if (action === 'apply') {
                if (canApply(state)) close(state, true);
            } else if (action === 'remove' || action === 'reset') {
                var index = state.$list.find('button').index(this);
                var value = $(this).attr('w24-picker-remove');
                state.draft = action === 'reset' ? [] : $.grep(state.draft, function (item) { return item !== value; });
                render(state, false);
                renderSelection(state);
                if (action === 'remove') {
                    var $remaining = state.$list.find('button');
                    ($remaining.length ? $remaining.eq(Math.min(index, $remaining.length - 1)) : state.$reset).trigger('focus');
                }
            } else {
                var amount = (action === 'prev' ? -1 : 1) * (state.monthOnly || state.fixedMonth !== null ? 12 : 1);
                state.cursor = clamp(state, action === 'today' ? state.today : moveMonth(state.cursor, amount));
                render(state, action === 'today');
                if (this.disabled) focusCalendar(state);
            }
        });
    }

    function open(state) {
        state.mobile = window.matchMedia ? window.matchMedia('(max-width: 768px)').matches : $(window).width() <= 768;
        state.confirmSelection = state.multi || state.mobile;
        state.$apply = null;
        var words = state.words;
        var now = new Date();
        state.today = new Date(now.getFullYear(), now.getMonth(), state.monthOnly ? 1 : now.getDate());
        if (state.multi) syncTypedDates(state);
        state.originalRestriction = state.disableWeekends;
        var current = state.$value.val();
        var selected = parse(current, state.monthOnly);
        state.draft = state.multi ? (current ? current.split(',') : []) :
            (selected && canSelect(state, selected) ? [current] : []);
        var initial = parse(state.draft[0], state.monthOnly) || state.today;
        if (state.fixedMonth !== null && initial.getMonth() !== state.fixedMonth) {
            initial = new Date(initial.getFullYear(), state.fixedMonth, 1);
        }
        state.cursor = clamp(state, initial);

        var id = 'w24dp_dialog';
        while (document.getElementById(id) || document.getElementById(id + '_heading')) id += '_1';
        state.$layer = $('<div class="w24dp_layer">').appendTo('body');
        state.$dialog = $(state.popup ?
            '<section class="full_pop large w24dp_dialog w24dp_popup" role="dialog" aria-modal="true">' :
            '<div class="w24dp_dialog" role="dialog">')
            .attr({ id: id, lang: state.lang, 'aria-label': state.label })
            .toggleClass('w24dp_month_dialog', state.monthOnly)
            .toggleClass('w24dp_mobile', state.mobile).appendTo(state.$layer);
        var $content = state.$dialog;
        if (state.popup) {
            state.$layer.addClass('w24dp_popup_layer');
            var $head = $('<div class="head">').appendTo(state.$dialog);
            $('<h1 class="h2_sb">').attr('id', id + '_title')
                .text(state.lang === 'ko' ? '근무일 선택' : 'Select workdays').appendTo($head);
            state.$dialog.removeAttr('aria-label').attr('aria-labelledby', id + '_title');
            button('×', 'close', words.close).addClass('closed w24dp_popup_close').appendTo(state.$dialog);
            $content = $('<div class="cont">').appendTo(state.$dialog);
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
        state.$prev = button('‹', 'prev', prevLabel);
        state.$next = button('›', 'next', nextLabel);
        state.$year = $('<select>').attr('aria-label', words.year);
        state.$month = $('<select>').attr('aria-label', words.monthField);
        if (!hideNavigation) state.$prev.appendTo($header);
        if (state.fixedYear) {
            var yearLabel = String(state.fixedYear) + (state.lang === 'ko' ? '년' : '');
            if (state.fixedMonth !== null) {
                yearLabel = state.popup ? state.fixedYear + '. ' + pad(state.fixedMonth + 1) :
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
        state.$today = button(state.monthOnly ? words.thisMonth : words.today, 'today');
        if (!state.popup) {
            var $footer = $('<div class="w24dp_footer">').appendTo($main);
            state.$today.appendTo($footer);
            $('<span>').text(format(state.today, state.monthOnly)).appendTo($footer);
            button(words.close, 'close').appendTo($footer);
            if (state.confirmSelection && !state.multi) {
                state.$apply = button(words.apply, 'apply').appendTo($footer);
            }
        }

        if (state.multi) {
            var $side = $('<div class="w24dp_side">').appendTo($content);
            var countLabel = state.popup && state.lang === 'ko' ? '선택한 근무일' : words.count;
            var $summary = $('<div class="w24dp_summary" aria-live="polite" aria-atomic="true">').text(countLabel).appendTo($side);
            state.$count = $('<strong>').appendTo($summary);
            state.$list = $('<ul class="w24dp_list">').attr('aria-label', countLabel).appendTo($side);
            var $actions = state.popup ?
                $('<div class="box_btn_wrap flex_al_r w24dp_popup_actions">').appendTo($content) :
                $('<div class="w24dp_footer">').appendTo($side);
            state.$reset = button(words.reset, 'reset').prepend($('<span aria-hidden="true">').text('⟲ '))
                .appendTo(state.popup ? $summary : $actions);
            if (state.popup) button(words.close, 'close').addClass('btn big type01 closed').appendTo($actions);
            state.$apply = button(words.apply, 'apply').appendTo($actions);
            if (state.popup) state.$apply.addClass('btn big type01 fill');
        }

        active = state;
        if (state.popup) state.$background = state.$layer.siblings().not('[inert], script, style, link').attr('inert', '');
        bind(state);
        renderSelection(state);
        state.$trigger.attr({ 'aria-expanded': 'true', 'aria-controls': id });
        render(state, false);
        position(state);
        focusCalendar(state);
        $(window).on('resize.work24Datepicker scroll.work24Datepicker', function () { position(state); });
    }

    $(function () {
        $(trigger).each(function () { setup(this); });
        $(document).on('click.work24Datepicker', trigger, function (event) {
            event.work24DatepickerInside = true;
            var state = setup(this);
            if (active === state) {
                close(state, false);
                return;
            }
            if (active) close(active, false, false);
            if (!state.$display.prop('disabled')) open(state);
        }).on('keydown.work24Datepicker', trigger, function (event) {
            if (active && active.$trigger[0] === this) handlePopupKey(active, event);
        }).on('click.work24Datepicker', function (event) {
            if (!active || event.work24DatepickerInside) return;
            var target = event.target;
            if (target === active.$trigger[0] || $.contains(active.$trigger[0], target) ||
                target === active.$dialog[0] || $.contains(active.$dialog[0], target)) return;
            var focused = document.activeElement;
            close(active, false, focused === document.body || $.contains(active.$dialog[0], focused));
        });
    });
})(jQuery);
