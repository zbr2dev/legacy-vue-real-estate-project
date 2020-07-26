<!-- =========================================================================================
    File Name: Main.vue
    Description: Main layout
    ----------------------------------------------------------------------------------------
    Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
    Author: Pixinvent
    Author URL: http://www.themeforest.net/user/pixinvent
========================================================================================== -->


<template>
  <div :class="[layoutTypeClass, navbarClasses, footerClasses, {'no-scroll': isAppPage}]" class="layout--main"
       v-if="this.$store.state.isLoggedIn">


    <div :class="[contentAreaClass, {'show-overlay': bodyOverlay}]" id="content-area">
      <div id="content-overlay"/>

      <!-- Navbar -->
      <template v-if="mainLayoutType === 'horizontal' && windowWidth >= 1024">
        <the-navbar-horizontal
            :activePage="routeIndex"
            :class="[
          {'text-white' : isNavbarDark  && !isThemeDark},
          {'text-base'  : !isNavbarDark && isThemeDark}
        ]"
            :navbarType="navbarType"
            text-color="#707070"
        />
        </the-navbar-horizontal>
        <div style="height: 62px" v-if="navbarType === 'static'"></div>

      </template>

      <template v-else>
        <the-navbar-vertical
            :class="[
          {'text-white' : isNavbarDark  && !isThemeDark},
          {'text-base'  : !isNavbarDark && isThemeDark}
        ]"
            :navbarColor="navbarColor"/>
      </template>
      <!-- /Navbar -->
      <!--      <div class="main-nav" v-if="mainNav && windowWidth >= 1024">-->
      <!--        <div class="nav-section items-center">-->
      <!--          <router-link :to="{name: 'dashboard'}" v-bind:class="{ active: isDashboard }" v-show="!detailedView">-->
      <!--            Dashboard-->
      <!--          </router-link>-->
      <!--          <vs-dropdown class="ml-4" v-show="detailedView" vs-trigger-click>-->
      <!--            <feather-icon class="cursor-pointer" icon="MenuIcon" v-show="detailedView"/>-->
      <!--            <vs-dropdown-menu class="back">-->
      <!--              <vs-dropdown-item>-->
      <!--                <router-link :to="{name: 'dashboard'}">Dashboard</router-link>-->
      <!--              </vs-dropdown-item>-->
      <!--            </vs-dropdown-menu>-->
      <!--          </vs-dropdown>-->
      <!--          <router-link :to="{name: 'deals'}" v-bind:class="{active: isDeals}">Deals</router-link>-->
      <!--          <span class="text-2xl" v-show="detailedView">CND-4201</span>-->
      <!--        </div>-->
      <!--        <div class="nav-section">-->
      <!--          <router-link :to="{name: 'favorites'}" v-bind:class="{active: isFavorites}">Favorites</router-link>-->
      <!--          <router-link :to="{name: 'my-deals'}" v-bind:class="{active: isMyDeals}">My Deals</router-link>-->
      <!--        </div>-->
      <!--      </div>-->
      <div class="content-wrapper">

        <div class="router-view">
          <div class="router-content">

            <transition :name="routerTransition">

              <div class="router-header flex flex-wrap items-center mb-6"
                   v-if="$route.meta.breadcrumb || $route.meta.pageTitle">
                <div
                    :class="{'pr-4 border-0 md:border-r border-solid border-grey-light' : $route.meta.breadcrumb}"
                    class="content-area__heading">
                  <h2 class="mb-1">{{ routeTitle }}</h2>
                </div>

                <!-- BREADCRUMB -->
                <vx-breadcrumb :isRTL="$vs.rtl" :route="$route" class="ml-4 md:block hidden"
                               v-if="$route.meta.breadcrumb"/>

                <!-- DROPDOWN -->
                <vs-dropdown class="ml-auto md:block hidden cursor-pointer">
                  <vs-button icon="icon-settings" icon-pack="feather" radius/>

                  <vs-dropdown-menu class="w-32 back">
                    <vs-dropdown-item>
                      <div @click="$router.push('/pages/profile').catch(() => {})" class="flex items-center">
                        <feather-icon class="inline-block mr-2" icon="UserIcon" svgClasses="w-4 h-4"/>
                        <span>Profile</span>
                      </div>
                    </vs-dropdown-item>
                    <vs-dropdown-item>
                      <div @click="$router.push('/apps/todo').catch(() => {})" class="flex items-center">
                        <feather-icon class="inline-block mr-2" icon="CheckSquareIcon" svgClasses="w-4 h-4"/>
                        <span>Tasks</span>
                      </div>
                    </vs-dropdown-item>
                    <vs-dropdown-item>
                      <div @click="$router.push('/apps/email').catch(() => {})" class="flex items-center">
                        <feather-icon class="inline-block mr-2" icon="MailIcon" svgClasses="w-4 h-4"/>
                        <span>Inbox</span>
                      </div>
                    </vs-dropdown-item>
                  </vs-dropdown-menu>

                </vs-dropdown>

              </div>
            </transition>

            <div class="content-area__content">
              <div class="chart-section" v-if="(isDashboard || isFavorites || isMyDeals) && this.$store.state.lineDataNoi[0] != 0">
                <div class="chart-left">
                  <div class="chart-header">
                    <div class="chart-tabs">
                      <span>All</span>
                      <span>Favorites</span>
                      <span>My Deals</span>
                    </div>
                    <div class="chart-appreciation-switch">
                      <div class="appreciation-text-wrapper">
                        <span class="appreciation-text">{{activePeriod}} Year Appreciation</span>
                      </div>
                      <div class="buttons">
                        <vs-button :color="activePeriod == 5 ? '#FFFFFF' : '#009245'" :text-color="activePeriod == 5 ? '#000000' : '#FFFFFF' "
                                   @click="setLabelsLength(5)">5 Yrs
                        </vs-button>
                        <vs-button :color="activePeriod == 10 ? '#FFFFFF' : '#009245'" :text-color="activePeriod == 10 ? '#000000' : '#FFFFFF' "
                                   @click="setLabelsLength(10)">10 Yrs
                        </vs-button>
                        <vs-button :color="activePeriod == 20 ? '#FFFFFF' : '#009245'" :text-color="activePeriod == 20 ? '#000000' : '#FFFFFF' "
                                   @click="setLabelsLength(20)">20 Yrs
                        </vs-button>
                        <vs-button :color="activePeriod == 30 ? '#FFFFFF' : '#009245'" :text-color="activePeriod == 30 ? '#000000' : '#FFFFFF' "
                                   @click="setLabelsLength(30)">30 Yrs
                        </vs-button>
                      </div>
                    </div>
                    <div class="chart-return-distribution">
                      <span>Return Distribution</span>
                    </div>
                  </div>
                  <div class="chart-calculations">


                    <div class="values">
                      <div class="key-value">
              <span class="key">
                TOTAL SQ. FT.
              </span>
                        <span class="value">
                {{$store.state.favoritesSquareFootage.toLocaleString("en")}}
              </span>
                      </div>
                      <div class="key-value">
              <span class="key">
                #OF UNITS
              </span>
                        <span class="value">
                {{$store.state.favoritesUnitQuantity.toLocaleString("en")}}
              </span>
                      </div>
                      <div class="key-value">
              <span class="key">
                MARKET PRICE
              </span>
                        <span class="value">
                {{$store.state.favoritesMarketPrice.toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
              minimumFractionDigits: 0,
    maximumFractionDigits: 0,
          })}}
              </span>
                      </div>
                      <div class="key-value">
              <span class="key">
                MARKET PRICE (SQ. FT.)
              </span>
                        <span class="value">
                {{($store.state.favoritesMarketPrice / $store.state.favoritesSquareFootage).toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
              minimumFractionDigits: 0,
    maximumFractionDigits: 2,
          })}}/sq.ft.
              </span>
                      </div>
                      <div class="key-value">
              <span class="key">
                DEAL PRICE
              </span>
                        <span class="value">
                {{$store.state.favoritesDealPrice.toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
              minimumFractionDigits: 0,
    maximumFractionDigits: 0,
          })}}
              </span>
                      </div>
                      <div class="key-value">
              <span class="key">
                DEAL PRICE (SQ. FT.)
              </span>
                        <span class="value">
                {{($store.state.favoritesDealPrice / $store.state.favoritesSquareFootage).toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
              minimumFractionDigits: 0,
    maximumFractionDigits: 2,
          })}}/sq.ft.
              </span>
                      </div>
                      <vs-divider></vs-divider>
                      <div class="key-value">
              <span class="key">
                {{activePeriod}} YR SELLING PRICE
              </span>
                        <span class="value">
                $4,070,830
              </span>
                      </div>
                      <div class="key-value">
              <span class="key">
                {{activePeriod}} YR SELLING PRICE
              </span>
                        <span class="value">
                $1,200/sq.ft.
              </span>
                      </div>
                    </div>
                    <div class="line-chart flex items-center justify-center" :key="counter">
                      <stacked-chart :chartdata="lineData" :options="optionsLines"
                                     class="h-full w-full" :key="this.$store.state.lineDataLabels.length"></stacked-chart>
                    </div>
                    <div class="doughnut-chart flex items-center justify-center">
                      <doughnut-chart :chartdata="chartDataAll" :options="options" class="w-full" :key="this.$store.state.lineDataLabels.length"></doughnut-chart>
                    </div>
                  </div>
                </div>
                <div class="chart-right">
                  <div class="right-header">
                    <span>Investment Returns</span>
                  </div>
                  <div class="values">
                    <div class="key-value border-left border-left-yellow">
          <span class="key">
            DAY 1 GAIN DUE TO DISCOUNT
          </span>
                      <span class="value">
            {{$store.state.lineDataDiscount[(activePeriod * 12) - 1].toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
              minimumFractionDigits: 0,
    maximumFractionDigits: 0,
          })}}
          </span>
                    </div>
                    <div class="key-value border-left border-left-blue">
          <span class="key">
            {{activePeriod}} YR APPRECIATION FROM MARKET
          </span>
                      <span class="value">
            {{$store.state.lineDataAppreciation[(activePeriod * 12) - 1].toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
              minimumFractionDigits: 0,
    maximumFractionDigits: 0,
          })}}
          </span>
                    </div>
                    <div class="key-value border-left border-left-green" v-if="this.$store.state.lineDataNoi[0] != 0">
          <span class="key">
            {{activePeriod}} YR RENTAL CASHFLOW (NOI)
          </span>
                      <span class="value">
            {{$store.state.lineDataNoi[(activePeriod * 12) - 1].toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
              minimumFractionDigits: 0,
    maximumFractionDigits: 0,
          })}}
          </span>
                    </div>
                    <vs-divider></vs-divider>
                    <div class="key-value" v-if="this.$store.state.lineDataNoi[0] != 0">
          <span class="key">
            TOTAL RETURN
          </span>
                      <span class="value">
            {{($store.state.lineDataNoi[(activePeriod * 12) - 1] + $store.state.lineDataAppreciation[(activePeriod * 12) - 1] + $store.state.lineDataDiscount[(activePeriod * 12) - 1]).toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
              minimumFractionDigits: 0,
    maximumFractionDigits: 0,
          })}}
          </span>
                    </div>
                  </div>
                </div>
              </div>
              <back-to-top :right="$vs.rtl ? 'calc(100% - 2.2rem - 38px)' : '30px'" bottom="5%" v-if="!hideScrollToTop"
                           visibleoffset="500">
                <vs-button class="shadow-lg btn-back-to-top" icon="icon-arrow-up" icon-pack="feather"/>
              </back-to-top>

              <transition :name="routerTransition" mode="out-in">
                <router-view @changeRouteTitle="changeRouteTitle"
                             @setAppClasses="(classesStr) => $emit('setAppClasses', classesStr)"/>
              </transition>
            </div>
          </div>
        </div>
      </div>
      <the-footer/>
    </div>
  </div>
</template>


<script>
    import BackToTop from "vue-backtotop";
    import navMenuItems from "@/layouts/components/vertical-nav-menu/navMenuItems.js";
    import TheNavbarHorizontal from "@/layouts/components/navbar/CondosNavbar.vue";
    import TheNavbarVertical from "@/layouts/components/navbar/CondosNavbarMobile.vue";
    import TheFooter from "@/layouts/components/CondosFooter.vue";
    import themeConfig from "@/../themeConfig.js";
    import {API, graphqlOperation} from "aws-amplify";
    import {listNotifications} from "../../graphql/queries";
    import {getUserNotifications} from "../../graphql/custom-queries";
    import {onCreateNotification} from "../../graphql/subscriptions";
    import DoughnutChart from "../../layouts/components/DoughnutChart.vue";
    import StackedChart from "../../layouts/components/StackedChart.vue";

    export default {
        components: {
            BackToTop,
            TheFooter,
            TheNavbarHorizontal,
            TheNavbarVertical,
            DoughnutChart,
            StackedChart,
        },
        data() {
            return {
                footerType: themeConfig.footerType || "static",
                hideScrollToTop: themeConfig.hideScrollToTop,
                isNavbarDark: false,
                navbarColor: themeConfig.navbarColor || "#fff",
                navbarType: themeConfig.navbarType || "floating",
                navMenuItems: navMenuItems,
                routerTransition: themeConfig.routerTransition || "none",
                routeTitle: this.$route.meta.pageTitle,
                routeIndex: this.$route.meta.index,
                isDashboard: this.$route.meta.isDashboard,
                isDeals: this.$route.meta.isDeals,
                isOffers: this.$route.meta.isOffers,
                isFavorites: this.$route.meta.isFavorites,
                isMyDeals: this.$route.meta.isMyDeals,
                mainNav: this.$route.meta.nav,
                detailedView: this.$route.meta.detailedView,
                itemID: this.$route.meta.ID,
                counter: 0,
                options: {
                    tooltips: {
                        mode: 'label',
                        callbacks: {
                            label: function(tooltipItem, data) {
                                var indice = tooltipItem.index;
                                return  data.labels[indice] +': '+data.datasets[0].data[indice].toLocaleString("en-US", {
                                    style: "currency",
                                    currency: "USD"
                                });;
                            }
                        }
                    },
                elements: {
                    arc: {
                        borderWidth: 0, // <-- Set this to zero
                        borderColor:'#333'
                    }
                },
                    legend: {
                        display: false,
                    },
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: {
                        animateRotate: false
                    }
                },
                optionsLines: {
                    legend: {
                        display: false,
                    },
                    tooltips: {
                        callbacks: {
                            label: function (tooltipItem, data) {
                                var label = data.datasets[tooltipItem.datasetIndex].label || "";

                                if (label) {
                                    label += ": ";
                                }
                                label += tooltipItem.yLabel.toLocaleString("en-US", {
                                    style: "currency",
                                    currency: "USD"
                                });
                                return label;
                            }
                        }
                    },
                    responsive: true,

                    maintainAspectRatio: false,
                    // Can't just just `stacked: true` like the docs say
                    scales: {
                        yAxes: [{
                            stacked: true,
                        }],
                        xAxes: [{
                            ticks: {
                                suggestedMin: 0,
                                suggestedMax: 60,
                            }
                        }]
                    },
                    animation: {
                        duration: 750,
                    },
                },
                lineData: {
                    datasets: [{
                        label: "Discount",
                        fill: true,
                        borderCapStyle: "round",
                        data: this.$store.state.lineDataDiscount.slice(0,60),
                        backgroundColor: "#00ff00",
                    }, {
                        label: "Appreciation",
                        fill: true,
                        borderCapStyle: "round",
                        data: this.$store.state.lineDataAppreciation.slice(0,60),
                        backgroundColor: "#006f35",

                    }, {
                        label: "NOI",
                        fill: true,
                        borderCapStyle: "round",
                        data: this.$store.state.lineDataNoi.slice(0,60),

                        backgroundColor: "#fbed20"
                    }],
                    labels: this.$store.state.lineDataLabels.slice(0,60),
                },
                chartDataAll: {
                    datasets: [{
                        data: [10, 20, 30],
                        backgroundColor: ["#00ff00", "#006f35", "#fbed20"]
                    }],
                    labels: [
                        "Discount",
                        "Appreciation",
                        "NOI"
                    ]
                },
                activePeriod: 5,
            };
        },
        watch: {
            "$route"() {
                this.routeTitle = this.$route.meta.pageTitle;
                this.isDashboard = this.$route.meta.isDashboard;
                this.isDeals = this.$route.meta.isDeals;
                this.isOffers = this.$route.meta.isOffers;
                this.isFavorites = this.$route.meta.isFavorites;
                this.isMyDeals = this.$route.meta.isMyDeals;
                this.mainNav = this.$route.meta.nav;
                this.detailedView = this.$route.meta.detailedView;
                this.itemID = this.$route.meta.ID;
            },
            "$store.state.lineDataLabels"() {
              this.counter++;
            },
            isThemeDark(val) {
                const color = this.navbarColor == "#fff" && val ? "#10163a" : "#fff";
                this.updateNavbarColor(color);
            },
            "$store.state.mainLayoutType"(val) {
                this.setNavMenuVisibility(val);
            }
        },
        computed: {
            setDoughnut() {
              this.chartDataAll.datasets[0].data[0] = this.$store.state.lineDataDiscount[(this.activePeriod * 12) - 1];
              this.chartDataAll.datasets[0].data[1] = this.$store.state.lineDataAppreciation[(this.activePeriod * 12) - 1];
              this.chartDataAll.datasets[0].data[2] = this.$store.state.lineDataNoi[(this.activePeriod * 12) - 1];
            },
            bodyOverlay() {
                return this.$store.state.bodyOverlay;
            },
            contentAreaClass() {
                if (this.mainLayoutType === "vertical") {
                    if (this.verticalNavMenuWidth == "default") return "content-area-reduced";
                    else if (this.verticalNavMenuWidth == "reduced") return "content-area-lg";
                    else return "content-area-full";
                }
                // else if(this.mainLayoutType === "boxed") return "content-area-reduced"
                else return "content-area-full";
            },
            footerClasses() {
                return {
                    "footer-hidden": this.footerType == "hidden",
                    "footer-sticky": this.footerType == "sticky",
                    "footer-static": this.footerType == "static",
                };
            },
            isAppPage() {
                return this.$route.meta.no_scroll;
            },
            isThemeDark() {
                return this.$store.state.theme == "dark";
            },
            layoutTypeClass() {
                return `main-${this.mainLayoutType}`;
            },
            mainLayoutType() {
                return this.$store.state.mainLayoutType;
            },
            navbarClasses() {
                return {
                    "navbar-hidden": this.navbarType == "hidden",
                    "navbar-sticky": this.navbarType == "sticky",
                    "navbar-static": this.navbarType == "static",
                    "navbar-floating": this.navbarType == "floating",
                };
            },
            verticalNavMenuWidth() {
                return this.$store.state.verticalNavMenuWidth;
            },
            windowWidth() {
                console.log(this.$store.state.windowWidth);
                return this.$store.state.windowWidth;
            }
        },
        methods: {
            setLabelsLength(holdPeriod){
                this.activePeriod = holdPeriod;
                let newArray = new Array(holdPeriod * 12);
                this.$store.commit('setLineDataLabels', newArray);
                for (let i = 0; i < (holdPeriod * 12); i++) {
                    newArray[i] = i + 1;
                }
                console.log(newArray);
                this.$store.commit('setLineDataLabels', newArray);
                let newObject = this.lineData;
                newObject.labels = newArray;
                let newDatasetNoi = this.$store.state.lineDataNoi.slice(0,(holdPeriod * 12));
                let newDatasetAppreciation = this.$store.state.lineDataAppreciation.slice(0,(holdPeriod * 12));
                let newDatasetDiscount = this.$store.state.lineDataDiscount.slice(0,(holdPeriod * 12));
                console.log(newDatasetNoi);
                newObject.datasets[0].data = newDatasetDiscount;
                newObject.datasets[1].data = newDatasetAppreciation;
                newObject.datasets[2].data = newDatasetNoi;
                this.lineData = {};
                this.lineData = newObject;
                // console.log(this.$store.state.lineDataLabels);

                let newDoughnutData = this.chartDataAll;
                newDoughnutData.datasets[0].data[0] = newObject.datasets[0].data[(holdPeriod * 12) - 1];
                newDoughnutData.datasets[0].data[1] = newObject.datasets[1].data[(holdPeriod * 12) - 1];
                newDoughnutData.datasets[0].data[2] = newObject.datasets[2].data[(holdPeriod * 12) - 1];
                this.chartDataAll = {};
                this.chartDataAll = newDoughnutData;
            },
            changeRouteTitle(title) {
                this.routeTitle = title;
            },
            updateNavbarColor(val) {
                this.navbarColor = val;
                if (val == "#fff") this.isNavbarDark = false;
                else this.isNavbarDark = true;
            },
            setNavMenuVisibility(layoutType) {
                if ((layoutType === "horizontal" && this.windowWidth >= 1200) || (layoutType === "vertical" && this.windowWidth < 1200)) {
                    this.$store.commit("TOGGLE_IS_VERTICAL_NAV_MENU_ACTIVE", false);
                    this.$store.dispatch("updateVerticalNavMenuWidth", "no-nav-menu");
                } else {
                    this.$store.commit("TOGGLE_IS_VERTICAL_NAV_MENU_ACTIVE", true);
                }
            },
            pushBack() {
                ////console.log(this.$store.state.isLoggedIn);
                this.$router.push("/login");
            },
            async getUser() {
                console.log(this.$store.state.userObject)
                let currentUser = await API.graphql(graphqlOperation(getUserNotifications, {id: this.$store.state.currentUserID}));
                currentUser = currentUser.data.getUser;
                if (currentUser.notifications.items.length > 0) {
                    currentUser.notifications.items.forEach((notification, index) => {
                        if (notification.deal == null) {
                            currentUser.notifications.items.splice(index, 1);
                        }
                        if (currentUser.notificationDenied != true && notification.type == 3) {
                            currentUser.notifications.items.splice(index, 1);
                        }
                        if (currentUser.notificationGranted != true && notification.type == 2) {
                            currentUser.notifications.items.splice(index, 1);
                        }
                        if (currentUser.notificationRequests != true && notification.type == 1) {
                            currentUser.notifications.items.splice(index, 1);
                        }
                    });
                }

                if (currentUser.notificationNew == true) {
                    let newDealNotifications = await API.graphql(
                        graphqlOperation(listNotifications, {
                            limit: 1000,
                            filter: {
                                type: {eq: 4}
                            }
                        })
                    );
                    newDealNotifications = newDealNotifications.data.listNotifications.items;
                    newDealNotifications.forEach((item) => {
                        if (this.$store.state.userObject.ignoreDeals == null) this.$store.commit("updateUserIgnore", []);
                        if (!this.$store.state.userObject.ignoreDeals.includes(item.id) && item.deal != null) {
                            currentUser.notifications.items.push(item);
                        }
                        ////console.log(currentUser);
                    });
                }
                if (currentUser.notificationDigest == true) {
                    let digestNotifications = await API.graphql(
                        graphqlOperation(listNotifications, {
                            limit: 1000,
                            filter: {
                                type: {eq: 5}
                            }
                        })
                    );
                    digestNotifications = digestNotifications.data.listNotifications.items;
                    digestNotifications.forEach((item) => {
                        if (this.$store.state.userObject.ignoreDeals == null) this.$store.commit("updateUserIgnore", []);
                        if (!this.$store.state.userObject.ignoreDeals.includes(item.id)) {
                            currentUser.notifications.items.push(item);
                        }
                        ////console.log(currentUser);
                    });
                }
                this.$store.commit("setUserObject", currentUser);
                ////console.log(this.$store.state.userObject);
                if (this.$store.state.userObject.favorites == null)
                    this.$store.commit("updateUserFav", 1);
                if (this.$store.state.userObject.accessRequests == null)
                    this.$store.commit("updateUserAccessRequests", 1);
                ////console.log("I'm here :))")
                if (this.$store.state.userObject.configured === false) this.$router.push("../../../edit-profile/initial");

            },
            async checkNotifications() {
                let notifications = await API.graphql(graphqlOperation(getUserNotifications, {id: this.$store.state.userObject.id}));
                this.$store.commit("setUserObject", notifications.data.getUser);
                //console.log(this.$store.state.userObject);
            }
        },
        created() {
            this.getUser();
            const color = this.navbarColor == "#fff" && this.isThemeDark ? "#10163a" : this.navbarColor;
            this.updateNavbarColor(color);
            this.setNavMenuVisibility(this.$store.state.mainLayoutType);
            if (!this.$store.state.isLoggedIn) this.pushBack();
            API.graphql(
                graphqlOperation(onCreateNotification)
            ).subscribe({
                //Push the new items onto our listItems array for dispay
                next: action => {
                    this.getUser();
                }
            });
            this.setLabelsLength(this.activePeriod);
        },
        beforeUpdate() {
            this.getUser();
            // this.setLabelsLength(this.activePeriod);
        },
    };

</script>

<style lang="scss">
  #app {
    background-color: #FFFFFF;
  }

  body {
    background-color: #FFFFFF;
  }

  .vs-sidebar--item i.material-icons {
    font-size: 1.5rem;
  }

  .vs-sidebar--item a {
    font-size: 1.5rem;
  }

  .dashboard {
    margin-top: 100px;
  }

  .dashboard .vx-navbar-wrapper {
    margin-top: 100px;
  }

  @media (min-width: 1024px) {
    .navbar-floating .router-content {
      margin-top: 0;
    }
  }

  .vx-navbar-wrapper {
    background: none;
  }

  .main-nav {
    width: 100%;
    height: 100px;
    background-color: #EAEAEA;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 30px;
  }

  .nav-section {
    display: flex;
  }

  .nav-section a {
    margin: 0 2.2rem;
    color: #707070;
    font-weight: 300;
  }

  @media (min-width: 1024px) {
    .content-wrapper .router-view .router-content {

      margin-top: 0;
    }
  }

  .main-nav .nav-section .active {
    color: #fbbf81;
    font-weight: 400;
  }

  .nav-section a:hover {
    color: #fbbf81;
  }

  .back {
    left: 135px !important;
  }

  .vs-component .vs-dropdown--item a {
    font-size: 20px;
    color: #707070;
  }
  .chart-section {
    width: 100%;
    display: flex;
    border-radius: 15px;
    overflow: hidden;
  @media(max-width: 1260px){
    flex-direction: column;
  }
  .chart-left {
    width: 85%;
    background-color: #009b3a;
    padding: 15px;
  @media(max-width: 1260px){
    width: 100%
  }

  .chart-header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
    flex-wrap: wrap;
  .chart-tabs {
    width: 25%;
    display: flex;
    justify-content: flex-start;
    align-items: center;
  @media(max-width: 1024px){
    width: 40%;
  }
  @media(max-width: 700px){
    width: 100%;
  }
  @media(max-width: 400px){
    justify-content: space-around;
    margin-bottom: 10px;
  }
  span{
    margin-right: 5%;
    font-size: 22px;
    color: #006225;
  @media(max-width: 1370px){
    font-size: 18px;
  }
  @media(max-width: 400px){
    margin-right: 0;
  }
  }
  }

  .chart-appreciation-switch {
    width: 45%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  @media(max-width: 1024px){
    width: 60%;
  }
  @media(max-width: 700px){
    width: 100%;
  }
  @media(max-width: 400px){
    flex-wrap: wrap;
  }
  }
  @media(max-width: 400px){
    .appreciation-text-wrapper{
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
  .appreciation-text{
    font-size: 22px;
    color: #FFFFFF;
  @media(max-width: 1370px){
    font-size: 18px;
  }

  @media(max-width: 550px){
    font-size: 13px;
  }
  }
  .chart-return-distribution {
    width: 25%;
    display: flex;
    align-items: center;
  @media(max-width: 1024px){
    display: none;
    width: unset;
  }
  span{
    font-size: 22px;
    color: #FFFFFF;
  @media(max-width: 1370px){
    font-size: 18px;
  }
  }
  }
  div {
  .vs-button{
    margin-left: 10px;
  }
  }
  .buttons{
  @media(max-width: 1790px){
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    width: 50%;
    .vs-button{
      width: 40%;
      margin: 5px;
    }
    .vs-button:not(.vs-radius):not(.includeIconOnly):not(.small):not(.large){
      padding: .75rem 1rem;
    }
  }
  @media(max-width: 550px){
    width: 60%;
  }
  @media(max-width: 400px){
    width: 100%;
    justify-content: space-around;
  }
  }
  }

  .chart-calculations {
    width: 100%;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
  .values {
    width: 25%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: space-around;
  @media(max-width: 1024px){
    width: 40%;
  }
  @media(max-width: 700px){
    width: 100%;
  }
  .vs-divider{
    margin: 7px 0;
  }
  .key-value{
    width: 45%;
    min-width: 140px;
    display: flex;
    flex-direction: column;
    margin-top: 5px;
    margin-bottom: 5px;

  .key{
    color: #FFFFFF;
    font-size: 11px;
  }
  .value{
    color: #FFFFFF;
    font-size: 23px;
    font-family : Helvetica Neue;
    font-weight : bold;
  }
  }
  }

  .line-chart {
    width: 45%;
  @media(max-width: 1024px){
    width: 60%;
  }
  @media(max-width: 700px){
    width: 100%;
  }
  }

  .doughnut-chart {
    width: 25%;
  @media(max-width: 1024px){
    width: 100%;
    padding: 0 15% 0 15%;
    margin: 20px 0 20px 0;
  }
  }
  }
  }

  .chart-right {
    padding: 15px;
    width: 15%;
    background-color: #008938;
  @media(max-width: 1260px){
    width: 100%
  }
  .right-header{
    width: 100%;
    display: flex;
    margin-bottom: 20px;
  span{
    font-size: 22px;
    color: #FFFFFF;
  @media(max-width: 1370px){
    font-size: 18px;
  }
  }
  }
  .values{
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: normal;
    height: 100%;
  .border-left {
    position: relative;
    padding-left: 12px;
  }
  .border-left::before {
    content: "";
    position: absolute;
    height: 57%;
    width: 2px;
    border: 1px solid #000;
    background: #000;
    border-radius: 12px;
    left: 0;
  }

  .border-left-yellow::before {
    border: 1px solid #006f35;
    background: #006f35;
  }
  .border-left-blue:before {
    border: 1px solid #00ff00;
    background: #00ff00;
  }
  .border-left-green:before {
    border: 1px solid #fbed20;
    background: #fbed20;
  }
  .key-value{
    width: 100%;
    display: flex;
    flex-direction: column;
  @media(max-width: 1260px){
    width: 25%
  }
  @media(max-width: 1024px){
    width: 45%;
    margin-bottom: 15px;
  }
  @media(max-width:768px){
    width: 100%;
    margin-bottom: 7px;
  }
  .key{
    color: #FFFFFF;
    font-family : Helvetica Neue;
    font-size: 11px;
  }
  .value{
    color: #FFFFFF;
    font-size: 23px;
    font-family : Helvetica Neue;
    font-weight : bold;
  }
  }
  .key-value:nth-child(5n){
    width: 100%;
    display: flex;
    flex-direction: column;
    height: auto;
    margin-bottom: 45px;
  @media(max-width: 1260px){
    margin-bottom: 0;
  }
  .key{
    color: #FFFFFF;
    font-family : Helvetica Neue;
    font-size: 15px;
  }
  .value{
    color: #FFFFFF;
    font-size: 30px;
    font-family : Helvetica Neue;
    font-weight : bold;
  }
  }
  }
  }
  }
</style>
