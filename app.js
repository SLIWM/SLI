var app = angular.module("myApp", ["ngRoute"]);


app.config(function ($routeProvider, $locationProvider) {
  $routeProvider
    .when("/", {
      redirectTo: "/home"
    })
    .when("/home", {
      templateUrl: "home.html",
      reloadOnSearch: false
    })
    .when("/community", {
      templateUrl: "community.html",
      reloadOnSearch: false
    })
    .otherwise({
      redirectTo: "/home"
    });

  // Optional: enable clean URLs (requires server-side support)
  // $locationProvider.html5Mode(true);
});

app.run(function ($rootScope, $timeout) {
  $rootScope.$on('$viewContentLoaded', function () {
    $timeout(function () {
      var $carousel = $('#carouselExampleIndicators');
      if ($carousel.length) {
        $carousel.carousel({
          interval: 5000,
          ride: 'carousel'
        });

        // Manually bind control buttons
        $('.carousel-control-next').off('click').on('click', function (e) {
          e.preventDefault();
          $carousel.carousel('next');
        });

        $('.carousel-control-prev').off('click').on('click', function (e) {
          e.preventDefault();
          $carousel.carousel('prev');
        });
      }
    }, 300);
  });
});



// Custom directive for nav behavior
app.directive('navReady', function () {
  return {
    restrict: 'A',
    link: function (scope, element) {
      const sidenav = document.getElementById("mySidenav");
      const menuWrapper = document.getElementById("myMenuWrapper");

      if (sidenav && menuWrapper) {
        sidenav.addEventListener("click", function (e) {
          const menuLink = e.target.closest && e.target.closest("#myMenuWrapper a");
          if (menuLink && !menuLink.classList.contains("closebtn")) {
            menuWrapper.classList.remove("open");
            sidenav.style.width = "0";
            return;
          }

          if (e.target === this) {
            menuWrapper.classList.remove("open");
            sidenav.style.width = "0";
          }
        });
      }
    }
  };
});

app.run(function ($rootScope, $timeout) {
  const footerId = 'footer';
  const modalId = 'loadingModal';
  const backdropId = 'loadingBackdrop';
  const MAX_WAIT = 5000; // fallback timeout in ms

  function showModal() {
    const modalEl = document.getElementById(modalId);
    const footer = document.getElementById(footerId);
    if (!modalEl) return;

    modalEl.classList.add('show');
    modalEl.style.display = 'block';
    document.body.classList.add('modal-open');
    if (footer) footer.style.display = 'none';

    if (!document.getElementById(backdropId)) {
      const backdrop = document.createElement('div');
      backdrop.classList.add('modal-backdrop', 'fade', 'show');
      backdrop.id = backdropId;
      document.body.appendChild(backdrop);
    }
  }

  function hideModal() {
    const modalEl = document.getElementById(modalId);
    const footer = document.getElementById(footerId);
    if (!modalEl) return;

    modalEl.classList.remove('show');
    modalEl.setAttribute('aria-hidden', 'true');

    setTimeout(() => {
      modalEl.style.display = 'none';
      document.body.classList.remove('modal-open');

      const backdrop = document.getElementById(backdropId);
      if (backdrop) backdrop.remove();
      if (footer) footer.style.display = 'block';
    }, 200); // matches Bootstrap fade timing
  }

  function waitForImagesToLoad(images) {
    const promises = Array.from(images).map(img => {
      return new Promise(resolve => {
        if (img.complete) {
          resolve();
        } else {
          img.addEventListener('load', resolve);
          img.addEventListener('error', resolve);
        }
      });
    });
    return Promise.all(promises);
  }

  $rootScope.$on('$routeChangeStart', () => {
    showModal();
  });

  $rootScope.$on('$viewContentLoaded', () => {
    $timeout(() => {
      const images = document.querySelectorAll('img');
      if (images.length === 0) {
        hideModal();
      } else {
        Promise.race([
          waitForImagesToLoad(images),
          new Promise(resolve => setTimeout(resolve, MAX_WAIT))
        ]).then(hideModal);
      }
    }, 300); // allow AngularJS to finish rendering
  });
});

app.directive("fadeInOnScroll", function () {
  return {
    restrict: "A",
    link: function (scope, element, attrs) {
      const parsedThreshold = Number.parseFloat(attrs.fadeInThreshold);
      const threshold = Number.isFinite(parsedThreshold) ? parsedThreshold : 0;
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
            element.addClass("show");
            observer.unobserve(entry.target); // animate once
          }
        });
      }, { threshold });
      observer.observe(element[0]);
    }
  };
});

// Per-page title and description
app.run(function ($rootScope, $route) {
  var siteName = "Salt and Light Church";
  var defaultDescription = "Join Salt and Light Church in San Pedro, Laguna, a Christ-centered community. Connect, grow in faith, and serve others.";
  var pages = {
    "/home": { title: "Home", description: defaultDescription },
    "/community": {
      title: "Community Ministry",
      description: "Community ministry at Salt and Light Church: scholarship and sponsorship, feeding ministry, medical missions, community services and emergency relief."
    }
  };

  $rootScope.$on('$routeChangeSuccess', function () {
    var info = ($route.current && pages[$route.current.originalPath]) || {};
    document.title = info.title ? info.title + " | " + siteName : siteName;
    var tag = document.querySelector('meta[name="description"]');
    if (tag) tag.setAttribute("content", info.description || defaultDescription);
  });
});
