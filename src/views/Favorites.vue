<template>
  <div>
<!--<img src="https://maps.googleapis.com/maps/api/staticmap?center=12+Main+St,NY,NY&zoom=14&size=400x400&key=AIzaSyAnWJGsQaK0z0tQyLPKeuWHifPTmhR8zcI" :key="activePeriod">-->
<!--    <div class="chart-section">-->
<!--      <div class="chart-left">-->
<!--        <div class="chart-header">-->
<!--          <div class="chart-tabs">-->
<!--            <span>All</span>-->
<!--            <span>Favorites</span>-->
<!--            <span>My Deals</span>-->
<!--          </div>-->
<!--          <div class="chart-appreciation-switch">-->
<!--            <div class="appreciation-text-wrapper">-->
<!--              <span class="appreciation-text">{{activePeriod}} Year Appreciation</span>-->
<!--            </div>-->
<!--            <div class="buttons">-->
<!--              <vs-button @click="activePeriod = 5" :color="activePeriod == 5 ? '#FFFFFF' : '#009245'" :text-color="activePeriod == 5 ? '#000000' : '#FFFFFF' ">5 Yrs</vs-button>-->
<!--              <vs-button @click="activePeriod = 10" :color="activePeriod == 10 ? '#FFFFFF' : '#009245'" :text-color="activePeriod == 10 ? '#000000' : '#FFFFFF' ">10 Yrs</vs-button>-->
<!--              <vs-button @click="activePeriod = 20" :color="activePeriod == 20 ? '#FFFFFF' : '#009245'" :text-color="activePeriod == 20 ? '#000000' : '#FFFFFF' ">20 Yrs</vs-button>-->
<!--              <vs-button @click="activePeriod = 30" :color="activePeriod == 30 ? '#FFFFFF' : '#009245'" :text-color="activePeriod == 30 ? '#000000' : '#FFFFFF' ">30 Yrs</vs-button>-->
<!--            </div>-->
<!--          </div>-->
<!--          <div class="chart-return-distribution">-->
<!--            <span>Return Distribution</span>-->
<!--          </div>-->
<!--        </div>-->
<!--        <div class="chart-calculations" :key="counter" >-->


<!--          <div class="values">-->
<!--            <div class="key-value">-->
<!--              <span class="key">-->
<!--                TOTAL SQ. FT.-->
<!--              </span>-->
<!--              <span class="value">-->
<!--                32,000-->
<!--              </span>-->
<!--            </div>-->
<!--            <div class="key-value">-->
<!--              <span class="key">-->
<!--                #OF UNITS-->
<!--              </span>-->
<!--              <span class="value">-->
<!--                12-->
<!--              </span>-->
<!--            </div>-->
<!--            <div class="key-value">-->
<!--              <span class="key">-->
<!--                MARKET PRICE-->
<!--              </span>-->
<!--              <span class="value">-->
<!--                $2,775,000-->
<!--              </span>-->
<!--            </div>-->
<!--            <div class="key-value">-->
<!--              <span class="key">-->
<!--                MARKET PRICE (SQ. FT.)-->
<!--              </span>-->
<!--              <span class="value">-->
<!--                $800/sq.ft.-->
<!--              </span>-->
<!--            </div>-->
<!--            <div class="key-value">-->
<!--              <span class="key">-->
<!--                DEAL PRICE-->
<!--              </span>-->
<!--              <span class="value">-->
<!--                $1,775,000-->
<!--              </span>-->
<!--            </div>-->
<!--            <div class="key-value">-->
<!--              <span class="key">-->
<!--                DEAL PRICE (SQ. FT.)-->
<!--              </span>-->
<!--              <span class="value">-->
<!--                $700/sq.ft.-->
<!--              </span>-->
<!--            </div>-->
<!--            <vs-divider></vs-divider>-->
<!--            <div class="key-value">-->
<!--              <span class="key">-->
<!--                5 YR SELLING PRICE-->
<!--              </span>-->
<!--              <span class="value">-->
<!--                $4,070,830-->
<!--              </span>-->
<!--            </div>-->
<!--            <div class="key-value">-->
<!--              <span class="key">-->
<!--                5 YR SELLING PRICE-->
<!--              </span>-->
<!--              <span class="value">-->
<!--                $1,200/sq.ft.-->
<!--              </span>-->
<!--            </div>-->
<!--          </div>-->
<!--          <div class="line-chart flex items-center justify-center">-->
<!--            <stacked-chart :chartdata="lineData" :options="optionsLines" class="h-full w-full"></stacked-chart>-->
<!--          </div>-->
<!--          <div class="doughnut-chart flex items-center justify-center">-->
<!--            <doughnut-chart :chartdata="chartDataAll" :options="options" class="w-full"></doughnut-chart>-->
<!--          </div>-->
<!--        </div>-->
<!--      </div>-->
<!--      <div class="chart-right">-->
<!--        <div class="right-header">-->
<!--          <span>Investment Returns</span>-->
<!--        </div>-->
<!--        <div class="values">-->
<!--        <div class="key-value border-left border-left-yellow">-->
<!--          <span class="key">-->
<!--            DAY 1 GAIN DUE TO DISCOUNT-->
<!--          </span>-->
<!--          <span class="value">-->
<!--            $1,500,000-->
<!--          </span>-->
<!--        </div>-->
<!--        <div class="key-value border-left border-left-blue">-->
<!--          <span class="key">-->
<!--            5 YR APPRECIATION FROM MARKET-->
<!--          </span>-->
<!--          <span class="value">-->
<!--            $1,795,830-->
<!--          </span>-->
<!--        </div>-->
<!--        <div class="key-value border-left border-left-green">-->
<!--          <span class="key">-->
<!--            5 YR RENTAL CASHFLOW (NOI)-->
<!--          </span>-->
<!--          <span class="value">-->
<!--            $775,000-->
<!--          </span>-->
<!--        </div>-->
<!--        <vs-divider></vs-divider>-->
<!--        <div class="key-value">-->
<!--          <span class="key">-->
<!--            TOTAL RETURN-->
<!--          </span>-->
<!--          <span class="value">-->
<!--            $4,070,830-->
<!--          </span>-->
<!--        </div>-->
<!--        </div>-->
<!--      </div>-->
<!--    </div>-->
    <div class="flex sort w-full justify-end items-center mt-4 md:mt-0 w-full flex-wrap">
      <div class="sort-options">
        <span>Sort by</span>
        <v-select
            :clearable="false"
            :options="['Alphabetical', 'Price', 'Most Recent', 'Cap Rate', 'Total Return']"
            class="border-0 sort-select ml-2 w-9/12"
            placeholder="Alphabetical"
            v-model="sort"
        ></v-select>
      </div>
    </div>
    <div class="flex flex-wrap justify-around">
      <deal-card-new
          :deal="item"
          :key="item.id"
          @appreciation="addAppreciation(index, ...arguments)"
          @capRate="addCapRate(index, ...arguments)"
          @discount="addDiscount(index, ...arguments)"
          @noi="addNoi(index, ...arguments)"
          @totalReturn="addTotalReturn(index, ...arguments)"
          @unFav="remove(index)"
          v-for="item,index in deals"
      ></deal-card-new>
    </div>

    <div :key="counter" class="flex flex-wrap justify-between mt-8" v-if="counter != 0">

      <!--      <doughnut-chart :chartdata="chartData"-->
      <!--                      :options="options" class="w-full lg:w-5/12" ></doughnut-chart>-->
      <!--      <doughnut-chart :chartdata="chartDataBaths"-->
      <!--                      :options="options" class="w-full lg:w-5/12"></doughnut-chart>-->
    </div>
  </div>
</template>

<style lang="scss">
  app {
    background-color: #ffffff !important;
  }

  body {
    background-color: #ffffff !important;
  }

  .content-wrapper {
    background-color: #f6f6f6;
  }

  .tab-nav a {
    margin-right: 3.7rem;
    color: #707070;
  }

  .tab-nav a:hover {
    color: #fbbf81;
  }

  .sort span {
    margin-left: 1rem;
  }

  .sort {
    margin-top: 20px !important;
  }

  .view-all {
    margin-right: 1.5%;
  }

  .section-header {
    font-size: 30px;
  }

  .tab-nav .last {
    margin-right: 0;
  }

  @media (max-width: 767px) {
    .sort {
      width: 100%;
    }
  }

  .sort-options {
    min-width: 286px;
    max-width: 286px;
    display: flex;
    align-items: center;
    justify-content: end;
    margin-right: 2%;
  }

  @media (max-width: 568px) {
    .sort-options {
      width: 100%;
    }
    .sort {
      justify-content: flex-start !important;
    }
  }

  @media (max-width: 600px) {
    .tab-nav a {
      margin-right: 1.5rem;
    }
  }

  @media (max-width: 767px) {
    .sort {
      width: 100%;
    }
  }
</style>

<script>
    import DealCardNew from "../layouts/components/DealCardNew.vue";
    import {getDealGraph} from "../graphql/custom-queries";
    import {API, graphqlOperation} from "aws-amplify";
    import vSelect from "vue-select";
    import DoughnutChart from "../layouts/components/DoughnutChart.vue";
    import StackedChart from "../layouts/components/StackedChart.vue";

    export default {
        data() {
            return {
                items: [1, 2, 3, 4, 5, 6, 7, 8, 9],
                favorites: [1, 2, 3, 4],
                myDeals: [1, 2, 3, 4],
                collapseDeals: true,
                activeItem: true,
                collapseFav: true,
                activeSort: 1,
                deals: [],
                buildingName: "Sunny Hills",
                myBuildings: "Boulevard Royale",
                favBuilding: "Downtown Brickell",
                sort: "Alphabetical",
                discount: 0,
                noiArray: [],
                appreciationArray: [],
                labelsArray: [],
                discountArray: [],
                loaded: 0,
                counter: 0,
                options: {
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
                        data: 1,
                        backgroundColor: "#00ff00",
                    }, {
                        label: "Appreciation",
                        fill: true,
                        borderCapStyle: "round",
                        data: 1,
                        backgroundColor: "#006f35",

                    }, {
                        label: "NOI",
                        fill: true,
                        borderCapStyle: "round",
                        data: 1,

                        backgroundColor: "#fbed20"
                    }],
                    labels: ["1", "2", "NOI"]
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
        methods: {
            getFavorites() {
                ////console.log(this.options.tooltips.callbacks)
                let dealIDS = [];
                let squareFootage = 0;
                let favoritesQuantity = 0;
                let marketPrice = 0;
                let discountedPrice = 0;
                this.$store.state.userObject.favorites.forEach(async (item,index) =>  {
                    ////console.log("LOLOLO");
                    let dealObject = await API.graphql(
                        graphqlOperation(getDealGraph, {id: item})
                    );
                    if (dealObject.data.getDeal != null) {
                        dealObject.data.getDeal.units.items.forEach((quantity) => {
                            squareFootage += quantity.unit.squareFootage * quantity.quantity;
                            favoritesQuantity += quantity.quantity;
                            marketPrice += quantity.unit.price * quantity.quantity;
                            discountedPrice += quantity.unit.dealPrice * quantity.quantity;
                            dealObject.data.getDeal.squareFootage = squareFootage;
                        })
                        dealIDS.push(dealObject.data.getDeal);
                        console.log(marketPrice);
                        console.log(squareFootage);
                        this.$store.commit('setFavoritesDealPrice', discountedPrice);
                        this.$store.commit('setFavoritesMarketPrice', marketPrice);
                          this.$store.commit('setFavoritesQuantity', favoritesQuantity);
                        this.$store.commit('setFavoritesSquareFootage', squareFootage);
                    }
                });
                this.deals = dealIDS;
                ////console.log(this.deals);
                this.loaded = this.loaded + 1;
                //setTimeout(this.graphCalc, 2000)
                this.noiArray = new Array(360);
                this.appreciationArray = new Array(360);
                this.noiArray.fill(0);
                this.appreciationArray.fill(0);
                this.labelsArray = new Array(360);
                this.discountArray = new Array(360);
                for (let i = 0; i < 360; i++) {
                    this.labelsArray[i] = i + 1;
                }
                this.lineData.labels = this.labelsArray;
                this.$store.commit('setLineDataLabels', this.labelsArray);
                //console.log(this.$store.state.lineDataLabels);
            },
            randomColor() {
                return "#" + ((1 << 24) * Math.random() | 0).toString(16);
            },
            graphCalc() {
                // if(this.deals.length > 0){
                // let buffer = this.deals;
                // //console.log(buffer);
                // this.deals.forEach((deal) => {
                //     deal.units.items.forEach((item) => {
                //         //console.log(item.unit.bed);
                //         if(item.unit.bed <= 100 && item.unit.bath <= 100)
                //         this.chartData.labels[item.unit.bed - 1] = item.unit.bed + 'bd';
                //         this.chartDataBaths.labels[item.unit.bath - 1] = item.unit.bath + 'bth';
                //             this.chartData.datasets[0].data[item.unit.bed - 1] += 1 * item.quantity;
                //             this.chartData.datasets[0].backgroundColor[item.unit.bed - 1] = this.randomColor();
                //             this.chartDataBaths.datasets[0].data[item.unit.bath - 1] += 1 * item.quantity;
                //             this.chartDataBaths.datasets[0].backgroundColor[item.unit.bed - 1] = this.randomColor();
                //
                //         }
                //     })
                // })
                // }
            },
            remove(index) {
                this.deals.splice(index, 1);
            },
            dynamicSort(property) {
                var sortOrder = 1;
                if (property[0] === "-") {
                    sortOrder = -1;
                    property = property.substr(1);
                }
                return function (a, b) {
                    /* next line works with strings and numbers,
                     * and you may want to customize it to your needs
                     */
                    var result = 0;
                    if (property != "dollarValues")
                        result =
                            a[property].toString().toLowerCase() <
                            b[property].toString().toLowerCase()
                                ? -1
                                : a[property].toString().toLowerCase() >
                                b[property].toString().toLowerCase()
                                ? 1
                                : 0;
                    else
                        result =
                            a[property] < b[property] ? -1 : a[property] > b[property] ? 1 : 0;
                    return result * sortOrder;
                };
            },
            addTotalReturn(index, value) {
                this.deals[index].totalReturn = value;
            },

            addCapRate(index, value) {
                this.deals[index].capRate = value;
            },
            addNoi(index, value) {
                console.log(value);
                if(this.deals.length == 0) {
                    {this.$store.commit('setDoughnutDataNoi', 0)};
                    this.$store.commit('setLineDataNoi', [0]);
                }
                else {
                this.deals[index].noi = value;
                // //console.log(value);
                this.noiArray = this.noiArray.map((a, i) => a + value[i]);

                this.lineData.datasets[2].data = this.noiArray;
                this.chartDataAll.datasets[0].data[2] = this.noiArray[59];
                //console.log(this.noiArray);
                this.$store.commit('setLineDataNoi', this.noiArray);
                this.$store.commit('setDoughnutDataNoi', this.noiArray[59]);
                //console.log(this.$store.state);
                }
                ////console.log(this.noiArray);
                ////console.log(this.noiArray);
            },

            addDiscount(index, value) {
                this.deals[index].discount = value;

                this.discount += value;
                this.discountArray.fill(this.discount);
                this.lineData.datasets[0].data = this.discountArray;
                this.chartDataAll.datasets[0].data[0] = this.discount;
                this.$store.commit('setLineDataDiscount', this.discountArray);
                this.$store.commit('setDoughnutDataDiscount', this.discount);
                //console.log(this.$store.state);
                ////console.log(this.discount)
            },

            addAppreciation(index, value) {
                ////console.log(this.appreciationArray);
                this.deals[index].appreciation = value;
                this.appreciationArray = this.appreciationArray.map((a, i) => a + value[i]);
                this.lineData.datasets[1].data = this.appreciationArray;
                this.chartDataAll.datasets[0].data[1] = this.appreciationArray[59];
                this.counter++;
                this.$store.commit('setLineDataAppreciation', this.appreciationArray);
                this.$store.commit('setDoughnutDataAppreciation', this.appreciationArray[59]);
                //console.log(this.$store.state);
                // //console.log(this.counter);
                ////console.log(this.counter);
                ////console.log(this.appreciationArray);
            },
            sortAlphabetical() {
                this.deals.sort(this.dynamicSort("title"));
            },
            sortPrice() {
                this.deals.sort(this.dynamicSort("dollarValues"));
            },
            sortDate() {
                this.deals.sort(this.dynamicSort("-createdAt"));
            },
            sortCap() {
                this.deals.sort(this.dynamicSort("-capRate"));
            },
            sortReturn() {
                this.deals.sort(this.dynamicSort("-totalReturn"));
            },
        },
        watch: {
            "$store.state.lineDataAppreciation": function() {
              //console.log("State changed!");
            },
            sort: function () {
                ////console.log("sorted");
                if (this.sort == "Alphabetical") this.sortAlphabetical();
                if (this.sort == "Price") this.sortPrice();
                if (this.sort == "Most Recent") this.sortDate();
                if (this.sort == "Cap Rate") this.sortCap();
                if (this.sort == "Total Return") this.sortReturn();
            },
            loaded: function () {
                this.sortAlphabetical();
            }
        },
        components: {
            DealCardNew,
            vSelect,
            DoughnutChart,
            StackedChart,
        },
        created() {
            this.getFavorites();

            this.graphCalc();
        },
    };
</script>
