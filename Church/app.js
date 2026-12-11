var app = angular.module("myApp", ["ngRoute"]);

app.config(function ($routeProvider, $locationProvider) {
    $routeProvider
        .when("/", {
            redirectTo: "/home",
            title: "Church"
        })
        .when("/home", {
            templateUrl: "home.html",
            title: "Church"
        })
        .when("/ImNew", {
            templateUrl: "ImNew.html",
            title: "I'm New"
        })
        .when("/OurServices", {
            templateUrl: "OurServices.html",
            title: "Services"
        })
        .when("/contactUs", {
            templateUrl: "contactUs.html",
            title: "Contract Us"
        })
        .when("/Corramdeo", {
            templateUrl: "Corramdeo.html",
            title: "Coram Deo"
        })
        .when("/Grow", {
            templateUrl: "Grow.html",
            title: "Grow"

        })
        .when("/GrowTogether", {
            templateUrl: "GrowTogether.html",
            title: "Grow Together"
        })
        .when("/LifeGroup", {
            templateUrl: "LifeGroup.html",
            title: "Small Group"
        })
        .when("/Location", {
            templateUrl: "Location.html",
            title: "Location"
        })
        .when("/MeetTheTeam", {
            templateUrl: "MeetTheTeam.html",
            title: "Meet The Team"
        })
        .when("/MWF", {
            templateUrl: "MWF.html",
            title: "Men and Women"
        })
        .when("/PrayerWarriors", {
            templateUrl: "PrayerWarriors.html",
            title: "Prayer Warriors"
        })
        .when("/Remnant", {
            templateUrl: "Remnant.html",
            title: "Remant"
        })
        .when("/SaltAndLightKids", {
            templateUrl: "SaltAndLightKids.html",
            title: "Salt and Light Kids"
        })
        .when("/SundayWorship", {
            templateUrl: "SundayWorship.html"
        })
        .when("/tithes", {
            templateUrl: "tithes.html",
            title: "Tithes"
        })
        .when("/Volunteer", {
            templateUrl: "Volunteer.html",
            title: "Volunteer"
        })
        .when("/VolunteerForm", {
            templateUrl: "VolunteerForm.html",
            title: "Volunteer Form"
        })
        .when("/WednesdayWorship", {
            templateUrl: "WednesdayWorship.html"
        })
        .when("/whoweare", {
            templateUrl: "whoweare.html",
            title: "Who we are"
        })
        .when("/YAFC", {
            templateUrl: "YAFC.html",
            title: "YAFC"
        })
        .when("/ANC", {
            templateUrl: "announcement.html",
            title: "Announcement",
            controller: "ContentCont"

        })
        .when("/admin", {
            templateUrl: "admin.html",
            title: "Announcement",
            controller: "AdminCont"
        })
        .when("/beliefs", {
            templateUrl: "StatementOfBelief.html",
            title: "Statement of Beliefs"
        })
        .otherwise({
            redirectTo: "/home"
        });

    // Optional: enable clean URLs (requires server-side support)
    // $locationProvider.html5Mode(true);
});

app.directive('navReady', function () {
    return {
        restrict: 'A',
        link: function (scope, element) {
            const sidenav = document.getElementById("mySidenav");
            const menuWrapper = document.getElementById("myMenuWrapper");

            if (sidenav && menuWrapper) {
                sidenav.addEventListener("click", function (e) {
                    if (e.target === this) {
                        menuWrapper.classList.remove("open");
                        sidenav.style.width = "0";
                    }
                });
            }
        }
    };
});

var SITE_NAME = "Salt and Light Church";
var DEFAULT_DESCRIPTION = "Join Salt and Light Church in San Pedro, Laguna, a Christ-centered community. Connect, grow in faith, and serve others.";

// Per-page title and description, keyed by route path.
var PAGE_META = {
    "/home": { title: "Home", description: DEFAULT_DESCRIPTION },
    "/ImNew": { title: "I'm New", description: "New to Salt and Light Church? Start here to get to know us and plan your first visit." },
    "/OurServices": { title: "Services", description: "Baptisms, weddings, wakes and funerals, dedications and other special services at Salt and Light Church." },
    "/contactUs": { title: "Contact Us", description: "Get in touch with Salt and Light Church for general inquiries." },
    "/Corramdeo": { title: "Coram Deo Worship", description: "Meet Coram Deo, the worship ministry of Salt and Light Church." },
    "/Grow": { title: "Training and Equipping", description: "Training and equipping at Salt and Light Church to help you grow in faith." },
    "/GrowTogether": { title: "Seminars and Conferences", description: "Seminars and conferences to grow together as a church family at Salt and Light Church." },
    "/LifeGroup": { title: "Small Groups", description: "Join a small group at Salt and Light Church and grow in community." },
    "/Location": { title: "Location", description: "Find Salt and Light Church in San Pedro, Laguna, with address and directions." },
    "/MeetTheTeam": { title: "Meet Our Ministers", description: "Meet the pastors and ministers who serve at Salt and Light Church." },
    "/MWF": { title: "Men and Women of Faith", description: "Men and Women of Faith, a ministry of Salt and Light Church." },
    "/PrayerWarriors": { title: "Prayer Warriors", description: "Join the Prayer Warriors, the prayer ministry of Salt and Light Church." },
    "/Remnant": { title: "Remnant", description: "Remnant, a ministry of Salt and Light Church." },
    "/SaltAndLightKids": { title: "Salt and Light Kids", description: "Salt and Light Kids, the children's ministry of Salt and Light Church." },
    "/SundayWorship": { title: "Sunday Worship", description: "Watch Sunday worship services and sermons from Salt and Light Church." },
    "/tithes": { title: "Ways to Give", description: "Ways to give tithes and offerings to Salt and Light Church." },
    "/Volunteer": { title: "Volunteer", description: "Serve with us. Find a volunteer team at Salt and Light Church." },
    "/VolunteerForm": { title: "Volunteer Form", description: "Sign up to volunteer with Salt and Light Church." },
    "/WednesdayWorship": { title: "Wednesday Worship", description: "Watch Wednesday worship services and sermons from Salt and Light Church." },
    "/whoweare": { title: "Who We Are", description: "Learn who we are at Salt and Light Church." },
    "/YAFC": { title: "Youth Ambassadors for Christ", description: "Youth Ambassadors for Christ (YAFC), the youth ministry of Salt and Light Church." },
    "/ANC": { title: "Weekly Announcements", description: "Weekly announcements and updates from Salt and Light Church." },
    "/admin": { title: "Admin", description: DEFAULT_DESCRIPTION },
    "/beliefs": { title: "Statement of Beliefs", description: "What we believe: the statement of faith of Salt and Light Church." }
};

function setPageMeta(route) {
    var info = (route && PAGE_META[route.originalPath]) || {};
    document.title = info.title ? info.title + " | " + SITE_NAME : SITE_NAME;
    var tag = document.querySelector('meta[name="description"]');
    if (tag) tag.setAttribute("content", info.description || DEFAULT_DESCRIPTION);
}

app.run(function ($rootScope, $route) {
    $rootScope.$on('$routeChangeSuccess', function () {
        setPageMeta($route.current);
    });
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



app.run(function ($rootScope, $timeout) {
    $rootScope.$on('$viewContentLoaded', function () {
        $timeout(function () {
            baguetteBox.run('.tz-gallery');
        }, 0);
    });
});
