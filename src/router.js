/*=========================================================================================
  File Name: router.js
  Description: Routes for vue-router. Lazy loading is enabled.
  ----------------------------------------------------------------------------------------
  Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
  Author: Pixinvent
  Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/


import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

const router = new Router({
    mode: 'history',
    base: process.env.BASE_URL,
    scrollBehavior () {
        return { x: 0, y: 0 }
    },
    routes: [

        {
    // =============================================================================
    // MAIN LAYOUT ROUTES
    // =============================================================================
            path: '/pages',
            component: () => import('./layouts/main/Main.vue'),
            children: [
        // =============================================================================
        // Theme Routes
        // =============================================================================
              {
                path: '',
                name: 'dashboard',
                component: () => import('./views/Dashboard.vue'),
                  meta: {
                    nav: true,
                      isDashboard: true,

                      isMyDeals:false,
                  }
              },
                {
                    path: '/dashboard',
                    name: 'dashboard',
                    component: () => import('./views/Dashboard.vue'),
                    meta: {
                        nav: true,
                        isDashboard: true,

                        isMyDeals:false,
                    }
                },
              {
                path: '/deals',
                name: 'deals',
                component: () => import('./views/Deals.vue'),
                  meta: {
                      isDeals: true,

                      nav: true,
                  }
              },
                {
                    path: '/offers',
                    name: 'offers',
                    component: () => import('./views/Offers.vue'),
                    meta: {
                        isOffers: true,

                        nav: true,
                    }
                },
                {
                    path: '/favorites',
                    name: 'favorites',
                    component: () => import('./views/Favorites.vue'),
                    meta: {
                        isFavorites: true,

                        nav: true,
                    }
                },
                {
                    path: '/my-deals',
                    name: 'my-deals',
                    component: () => import('./views/MyDeals.vue'),
                    meta: {
                        isMyDeals: true,

                        nav: true,
                    }
                },
                {
                    path: '/detailed-view/:id',
                    name: 'detailed-view',
                    component: () => import('./views/DetailedView'),
                    meta: {
                        nav: true,
                        isDeals: true,
                    }
                },
                {
                    path: '/edit-profile/:id',
                    name: 'edit-profile',
                    component: () => import('./views/EditProfile'),
                    meta: {
                        nav: false,
                    }
                },
                {
                    path: '/edit-developer',
                    name: 'edit-developer',
                    component: () => import('./views/EditDeveloper'),
                    meta: {
                        nav: false,
                    }
                },
                {
                    path: '/create-card',
                    name: 'create-card',
                    component: () => import('./views/CreateCard'),
                    meta: {
                        nav: true,
                    }
                },
                // {
                //     path: '/deal-details/:id',
                //     name: 'deal-details',
                //     component: () => import('./views/DealDetailed'),
                //     meta: {
                //         nav: true,
                //     }
                // },

                {
                    path: '/deal-details/:id',
                    name: 'deal-details',
                    component: () => import('./views/DealDetailsNew'),
                    meta: {
                        nav: true,
                    }
                },
                {
                    path:'/building-details/:id',
                    name: 'building-details',
                    component: () => import('./views/BuildingDetailed'),
                    meta: {
                        nav: true,
                    }
                },
                {
                    path:'/unit-details/:id',
                    name: 'unit-details',
                    component: () => import('./views/UnitDetailed'),
                    meta: {
                        nav: true,
                    }
                },
                {
                    path:'/create-deal/:id/:mode?',
                    name: 'create-deal',
                    component: () => import('./views/CreateDeal'),
                    meta: {
                        nav: true,
                    }
                },
                {
                    path:'/create-unit/:id?/:mode?',
                    name: 'create-unit',
                    component: () => import('./views/CreateUnit'),
                    meta: {
                        nav: true,
                    }
                },
                {
                    path:'/create-building/:id?/:mode?',
                    name: 'create-building',
                    component: () => import('./views/CreateBuilding'),
                    meta: {
                        nav: true,
                    }
                },
                {
                    path: '/access-requests',
                    name: 'access-requests',
                    component: () => import('./views/AccessRequests'),
                    meta: {
                        nav: true,
                    }
                },
                {
                    path: '/profile',
                    name: 'profile',
                    component: () => import('./views/Profile'),
                },
                {
                    path: '/devtools/:index?/:action?/:mode?/:id?',
                    name: 'devtools',
                    component: () => import('./views/DeveloperTools'),
                    meta: {
                        nav: true,
                    }
                },
                {
                    path: '/notification-settings',
                    name: 'notification-settings',
                    component: () => import('./views/NotificationSettings'),
                    meta: {
                        nav: true,
                    }
                },
                {
                    path: '/notifications',
                    name: 'notifications',
                    component: () => import('./views/Notifications'),
                    meta: {
                        nav: true,
                    }
                },
                {
                    path: '/deal-card',
                    name: 'deal-card',
                    component: () => import('./layouts/components/DealCardNew'),
                    meta: {
                        nav: true,
                    }
                },
            ],
        },
    // =============================================================================
    // FULL PAGE LAYOUTS
    // =============================================================================
        {
            path: '',
            component: () => import('@/layouts/full-page/FullPage.vue'),
            children: [
        // =============================================================================
        // PAGES
        // =============================================================================
                {
                    path: '',
                    name: 'page-landing',
                    component: () => import('@/views/pages/Investors.vue'),
                    meta: {
                        index: 0,
                    }
                },
                {
                    path: 'sellers',
                    name: 'page-sellers',
                    component: () => import('@/views/pages/Sellers.vue'),
                    meta: {
                        index: 1,
                    }
                },
                {
                    path: 'investors',
                    name: 'page-investors',
                    component: () => import('@/views/pages/Investors.vue')
                },
                {
                path: 'login',
                name: 'page-login',
                component: () => import('@/views/pages/Login.vue')
              },
                {
                    path: 'register',
                    name: 'page-register',
                    component: () => import('@/views/pages/Register.vue')
                },
                {
                    path: 'reset',
                    name: 'page-reset',
                    component: () => import('@/views/pages/Reset.vue')
                },
              {
                path: 'error-404',
                name: 'page-error-404',
                component: () => import('@/views/pages/Error404.vue')
              },
                {
                    path: 'devs',
                    name: 'page-developers',
                    component: () => import('@/views/pages/Developers.vue')
                },
                {
                    path: 'company',
                    name: 'page-company',
                    component: () => import('@/views/pages/Company.vue')
                },
                {
                    path: 'contact',
                    name: 'page-contact',
                    component: () => import('@/views/pages/Contact.vue')
                },
                {
                    path: 'support',
                    name: 'page-support',
                    component: () => import('@/views/pages/Support.vue')
                },
                {
                    path: 'landing',
                    name: 'page-landing',
                    component: () => import('@/views/pages/Landing.vue'),

                },
                {
                    path: 'query',
                    name: 'query',
                    component: () => import('@/views/pages/QueryTestPage.vue')
                },
                {
                    path: 'team',
                    name: 'page-team',
                    component: () => import('@/views/pages/Team.vue'),
                    meta: {
                        index: 1,
                    }
                },
                {
                    path: 'news',
                    name: 'page-news',
                    component: () => import('@/views/pages/News.vue'),
                    meta: {
                        index: 1,
                    }
                },
                {
                    path: 'how-it-works-sellers',
                    name: 'faq-seller',
                    component: () => import('@/views/pages/FAQSeller.vue'),
                    meta: {
                        index: 1,
                    }
                },
                {
                    path: 'how-it-works-buyers',
                    name: 'faq-investor',
                    component: () => import('@/views/pages/FAQInvestor.vue'),
                    meta: {
                        index: 1,
                    }
                },
                {
                    path: 'how-it-works-brokers',
                    name: 'faq-broker',
                    component: () => import('@/views/pages/FAQBroker.vue'),
                    meta: {
                        index: 1,
                    }
                },
                {
                    path: 'bulk-condo-sales',
                    name: 'bulk',
                    component: () => import('@/views/pages/BulkSales.vue'),
                    meta: {
                        index: 1,
                    }
                },
                {
                    path: 'pre-construction-condo-buyers-guide',
                    name: 'pre-construction',
                    component: () => import('@/views/pages/PreConstruction.vue'),
                    meta: {
                        index: 1,
                    }
                },
                {
                    path: 'terms',
                    name: 'page-terms',
                    component: () => import('@/views/pages/Terms.vue'),
                    meta: {
                        index: 1,
                    }
                },
                {
                    path: 'privacy',
                    name: 'page-privacy',
                    component: () => import('@/views/pages/Privacy.vue'),
                    meta: {
                        index: 1,
                    }
                },
                {
                    path: 'access-agreement',
                    name: 'page-agreement',
                    component: () => import('@/views/pages/Agreement.vue'),
                    meta: {
                        index: 1,
                    }
                },
                {
                    path: 'accessibility-statement',
                    name: 'page-statement',
                    component: () => import('@/views/pages/Statement.vue'),
                    meta: {
                        index: 1,
                    }
                },
            ]
        },
        // Redirect to 404 page, if no match found
        {
            path: '*',
            redirect: '/pages/error-404'
        }
    ],
})

router.afterEach(() => {
  // Remove initial loading
  const appLoading = document.getElementById('loading-bg')
    if (appLoading) {
        appLoading.style.display = "none";
    }
})

export default router
