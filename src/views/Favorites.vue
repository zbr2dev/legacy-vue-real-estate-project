<template>
  <div>
    <div class="flex sort w-full justify-end items-center mt-4 md:mt-0 w-full flex-wrap">
      <div class="sort-options">
        <span>Sort by</span>
        <v-select
          :options="['Alphabetical', 'Price', 'Most Recent', 'Cap Rate', 'Total Return']"
          :clearable="false"
          class="border-0 sort-select ml-2 w-9/12"
          placeholder="Alphabetical"
          v-model="sort"
        ></v-select>
      </div>
    </div>
    <div class="flex flex-wrap justify-between">
      <condos-deal-card
        :deal="item"
        :key="item.id"
        @unFav="remove(index)"
        class="xl:flex-grow"
        v-for="item,index in deals"
        @capRate="addCapRate(index, ...arguments)"
        @totalReturn="addTotalReturn(index, ...arguments)"
        @noi="addNoi(index, ...arguments)"
        @discount="addDiscount(index, ...arguments)"
        @appreciation="addAppreciation(index, ...arguments)"
      ></condos-deal-card>
    </div>

<!--    <div class="flex flex-wrap justify-between" :key="counter">-->
<!--      <doughnut-chart :chartdata="chartData"-->
<!--                      :options="options" class="w-full lg:w-5/12" ></doughnut-chart>-->
<!--      <doughnut-chart :chartdata="chartDataBaths"-->
<!--                      :options="options" class="w-full lg:w-5/12"></doughnut-chart>-->
<!--    </div>-->
  </div>
</template>

<style lang="scss">
app {
  background-color: #ffffff !important;
}

body {
  background-color: #ffffff !important;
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
import CondosDealCard from "../layouts/components/CondosDealCard.vue";
import { getDealGraph } from "../graphql/custom-queries";
import { API, graphqlOperation } from "aws-amplify";
import vSelect from "vue-select";
import DoughnutChart from "../layouts/components/DoughnutChart.vue";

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
      loaded: 0,
        counter: 0,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                animateRotate: false
            }
        },
    };
  },
  methods: {
    getFavorites() {
      let dealIDS = [];
      this.$store.state.userObject.favorites.forEach(async function(
        item,
        index
      ) {
        //console.log("LOLOLO");
        let dealObject = await API.graphql(
          graphqlOperation(getDealGraph, { id: item })
        );
        if (dealObject.data.getDeal != null)
          dealIDS.push(dealObject.data.getDeal);
      });
      this.deals = dealIDS;
      //console.log(this.deals);
      this.loaded = this.loaded + 1;
      setTimeout(this.graphCalc, 2000)
        this.noiArray = new Array(60)
        this.appreciationArray = new Array(60);
        this.noiArray.fill(0);
        this.appreciationArray.fill(0);
    },
      randomColor() {
        return "#"+((1<<24)*Math.random()|0).toString(16)
      },
      graphCalc(){
        // if(this.deals.length > 0){
        // let buffer = this.deals;
        // console.log(buffer);
        // this.deals.forEach((deal) => {
        //     deal.units.items.forEach((item) => {
        //         console.log(item.unit.bed);
        //         if(item.unit.bed <= 100 && item.unit.bath <= 100)
        //         this.chartData.labels[item.unit.bed - 1] = item.unit.bed + 'bd';
        //         this.chartDataBaths.labels[item.unit.bath - 1] = item.unit.bath + 'bth';
        //             this.chartData.datasets[0].data[item.unit.bed - 1] += 1 * item.quantity;
        //             this.chartData.datasets[0].backgroundColor[item.unit.bed - 1] = this.randomColor();
        //             this.chartDataBaths.datasets[0].data[item.unit.bath - 1] += 1 * item.quantity;
        //             this.chartDataBaths.datasets[0].backgroundColor[item.unit.bed - 1] = this.randomColor();
        //             this.counter++;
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
      return function(a, b) {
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

      addCapRate(index, value){
          this.deals[index].capRate = value;
      },
      addNoi(index, value) {
          this.deals[index].noi = value;
          this.noiArray = this.noiArray.map((a, i) => a + value[i]);

          console.log(this.noiArray);
      },

      addDiscount(index, value){
          this.deals[index].discount = value;

          this.discount += value;
          console.log(this.discount)
      },

      addAppreciation(index, value){
          //console.log(this.appreciationArray);
          this.deals[index].appreciation = value;
          this.appreciationArray = this.appreciationArray.map((a, i) => a + value[i]);
          console.log(this.appreciationArray);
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
    sort: function() {
      //console.log("sorted");
      if (this.sort == "Alphabetical") this.sortAlphabetical();
      if (this.sort == "Price") this.sortPrice();
      if (this.sort == "Most Recent") this.sortDate();
        if (this.sort == "Cap Rate") this.sortCap();
        if (this.sort == "Total Return") this.sortReturn();
    },
    loaded: function() {
      this.sortAlphabetical();
    }
  },
  components: {
    CondosDealCard,
    vSelect,
      DoughnutChart
  },
  created() {
    this.getFavorites();

      this.graphCalc();
  },
    mounted() {
      this.sumGraph();
    }
};
</script>
