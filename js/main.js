$(function (){

  $(".hamburger").on("click", function () {
    // headerにopenクラスがあるか判定する
    if ($("header").hasClass("open")) {
      // headerにopenクラスが存在する場合、openクラスを削除する
      $("header").removeClass("open");
    } else {
      // headerにopenクラスが存在しない場合、openクラスを加える
      $("header").addClass("open");
    }
  });

  // メニューが表示されている時に画面をクリックした場合
  $('.nav ul').on('click', function () {
    // openクラスを削除して、メニューを閉じる
    $('header').removeClass('open');
  });


  $(".slide-items").slick({
    arrows: false, /* 矢印の表示 */
    centerMode: true, /* 真ん中基準で並べる */
    centerPadding: "100px", /* 両端の「はみ出し量」*/
    slidesToShow: 3, /* 一画面に何枚表示するか */
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          centerPadding: "19px",
          slidesToShow: 1,
        },
      },
    ],
  });

  $(window).scroll(function () {
    $(".slide-left").each(function () {

      var scroll = $(window).scrollTop();

      var target = $(this).offset().top;

      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + 100) {
        // outerHeight()はpaddingを含めた高さを取得する
        $(this).addClass("left-slide");
      }
    });
  });

  $(window).scroll(function () {
    $(".slide-right").each(function () {

      var scroll = $(window).scrollTop();

      var target = $(this).offset().top;

      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + 100) {
        // outerHeight()はpaddingを含めた高さを取得する
        $(this).addClass("right-slide");
      }
    });
  });

  $(window).scroll(function () {
    $(".fade-up").each(function () {

      var scroll = $(window).scrollTop();
      var target = $(this).offset().top;
      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + 80) {
        $(this).addClass("show");
      }

    });
  });  

  $(window).scroll(function () {
    $(".map-fade-in").each(function () {

      var scroll = $(window).scrollTop();
      var target = $(this).offset().top;
      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + 80) {
        $(this).addClass("show");
      }

    });

  });

  $(window).scroll(function () {
    $(".fade-in").each(function () {

      var scroll = $(window).scrollTop();
      var target = $(this).offset().top;
      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + 80) {
        $(this).addClass("show");
      }

    });
  

  });

  $(window).scroll(function () {
    $(".initial_fee").each(function () {

      var scroll = $(window).scrollTop();
      var target = $(this).offset().top;
      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + 80) {
        $(this).addClass("show");
      }

    });
  

  });

  $(window).scroll(function () {
    $(".monthly_fee").each(function () {

      var scroll = $(window).scrollTop();
      var target = $(this).offset().top;
      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + 80) {
        $(this).addClass("show");
      }

    });
  

  });

  $(".room-btn .btn").click(function (e) {
    e.preventDefault();

    $(".room-type").hide();
    $(".room-tab").hide();

    if ($(this).hasClass("a")) {
      $(".a-type").show();
    } else if ($(this).hasClass("b")) {
      $(".b-type").show();
    } else {
      $(".c-type").show();
    }

    $(".room-btn .btn").removeClass("active");
    $(this).addClass("active");
  });

  $(".room-tab").slick({
    slidesToShow: 1,
    dots: true,
    arrows: false,
    autoplay: true,
    fade: true,
    autoplaySpeed: 5000
  });



  





});


