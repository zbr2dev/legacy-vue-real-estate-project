<template>
  <div>
    <div class="flex flex-wrap justify-between w-full">
      <div
        class="flex sort w-full justify-between lg:justify-between items-center mt-4 md:mt-0 w-full flex-wrap"
      >
        <span class="section-header self-start">Featured Deals</span>
        <div class="sort-options">
          <span>Sort by</span>
          <v-select
            :options="['Alphabetical', 'Price', 'Most Recent']"
            :clearable="false"
            class="border-0 sort-select ml-2 w-9/12"
            placeholder="Alphabetical"
            v-model="sort_featured"
          ></v-select>
        </div>
      </div>
    </div>
    <div class="flex flex-wrap justify-between">
      <condos-deal-card :deal="deal" :key="deal.id" v-for="deal in featuredDeals"></condos-deal-card>
    </div>
    <div class="flex flex-wrap justify-between w-full">
      <div
        class="flex sort w-full justify-between lg:justify-between items-center mt-4 md:mt-0 w-full flex-wrap"
      >
        <span class="section-header self-start">Latest Listings</span>
        <div class="sort-options">
          <span>Sort by</span>
          <v-select
            :options="['Alphabetical', 'Price', 'Most Recent']"
            :clearable="false"
            class="border-0 sort-select ml-2 w-9/12"
            placeholder="Alphabetical"
            v-model="sort_latest"
          ></v-select>
        </div>
      </div>
    </div>
    <div class="flex flex-wrap justify-between">
      <condos-deal-card :deal="deal" :key="deal.id" v-for="deal in deals"></condos-deal-card>
    </div>
    <div
      class="flex sort w-full justify-between lg:justify-between items-center mt-4 md:mt-0 w-full flex-wrap"
    >
      <span class="section-header self-start">My Favorites</span>
      <div class="sort-options">
        <span>Sort by</span>
        <v-select
          :options="['Alphabetical', 'Price', 'Most Recent']"
          :clearable="false"
          class="border-0 sort-select ml-2 w-9/12"
          placeholder="Alphabetical"
          v-model="sort_favorites"
        ></v-select>
      </div>
    </div>
    <div class="flex flex-wrap justify-between">
      <condos-deal-card
        :deal="favorite"
        :key="index"
        @unFav="remove(index)"
        class="xl:flex-grow"
        v-for="(favorite, index) in favorites"
      ></condos-deal-card>
    </div>
    <div
      class="flex sort w-full justify-between lg:justify-between items-center mt-4 md:mt-0 w-full flex-wrap"
    >
      <span class="section-header self-start">My Deals</span>
      <div class="sort-options">
        <span>Sort by</span>
        <v-select
          :options="['Alphabetical', 'Price', 'Most Recent']"
          :clearable="false"
          class="border-0 sort-select ml-2 w-9/12"
          placeholder="Alphabetical"
          v-model="sort_my"
        ></v-select>
      </div>
    </div>
    <div class="flex flex-wrap justify-between">
      <condos-deal-card
        :deal="myDeal"
        :key="index"
        @unFav="remove(index)"
        class="xl:flex-grow"
        v-for="(myDeal, index) in myDeals"
      ></condos-deal-card>
    </div>
  </div>
</template>

<style lang="scss" scoped>
app {
  background-color: #ffffff;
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

.tab-nav .active {
  color: #fbbf81;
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

.sort-options {
  min-width: 286px;
  max-width: 286px;
  display: flex;
  align-items: center;
  justify-content: end;
  margin-right: 1.5%;
}

@media (max-width: 568px) {
  .sort-options {
    width: 100%;
  }
  .sort {
    justify-content: flex-start !important;
  }
}
</style>

<script>
import HNavMenu from "@/layouts/components/horizontal-nav-menu/HorizontalNavMenu.vue";
import CondosUnitCard from "../layouts/components/CondosUnitCard.vue";
import CondosDealCard from "../layouts/components/CondosDealCard.vue";
import CondosCard from "../layouts/components/CondosCard.vue";
import CondosCardBig from "../layouts/components/CondosCardBig.vue";
import { API, graphqlOperation } from "aws-amplify";
import { getUnit, listUnits, getDeal } from "../graphql/queries";
import { listBuildingsDashboard, listDeals } from "../graphql/custom-queries";
import vSelect from "vue-select";
import pdf from "vue-pdf";

export default {
  data() {
    return {
      items: [],
      favorites: [],
      myDeals: [],
      deals: [],
      collapseDeals: true,
      activeItem: true,
      collapseFav: true,
      activeSort: 1,
      buildingName: "Sunny Hills",
      myBuildings: "Boulevard Royale",
      favBuilding: "Downtown Brickell",
      units: {},
      sort: "Alphabetical",
      type: 1,
      active: "unit",
      getAccesibleFilter: {
        or: [{ privacy: { eq: "Public" } }, { privacy: { eq: "Private" } }]
      },
      featuredDeals: [],
      sort_featured: "Alphabetical",
      sort_my: "Alphabetical",
      sort_favorites: "Alphabetical",
      sort_latest: "Most Recent",
      loaded: 0
    };
  },
  methods: {
    async listUnits() {
      this.units = {};
      this.$vs.loading({ background: "white" });
      this.units = await API.graphql(
        graphqlOperation(listUnits, {
          limit: 1000,
          filter: {
            or: [
              { privacy: { eq: "Public" } },
              { privacy: { eq: "Private" } },
              { owner: { eq: this.$store.state.currentUserID } }
            ]
          }
        })
      );
      this.units = this.units.data.listUnits.items;
      this.$vs.loading.close();
    },
    async getFeaturedDeals() {
      let buffer = await API.graphql(
        graphqlOperation(listDeals, {
          limit: 1000,
          filter: {
            featured: { eq: "True" }
          }
        })
      );
      this.featuredDeals = buffer.data.listDeals.items;
    },
    async getMyDeals() {
      this.myDeals = await API.graphql(
        graphqlOperation(listDeals, {
          limit: 1000,
          filter: { owner: { eq: this.$store.state.currentUserID } }
        })
      );
      this.myDeals = this.myDeals.data.listDeals.items;
    },
    async listBuildings() {
      this.units = {};
      this.$vs.loading({ background: "white" });
      this.units = await API.graphql(
        graphqlOperation(listBuildingsDashboard, {
          limit: 1000,
          filter: {
            or: [
              { privacy: { eq: "Public" } },
              { privacy: { eq: "Private" } },
              { owner: { eq: this.$store.state.currentUserID } }
            ]
          }
        })
      );
      this.units = this.units.data.listBuildings.items;
      this.loaded = this.loaded + 1;
      this.$vs.loading.close();
    },
    getFavorites() {
      let dealIDS = [];
      this.$store.state.userObject.favorites.forEach(async function(
        item,
        index
      ) {
        //console.log("LOLOLO");
        let dealObject = await API.graphql(
          graphqlOperation(getDeal, { id: item })
        );

        if (dealObject.data.getDeal != null)
          dealIDS.push(dealObject.data.getDeal);
      });
      this.favorites = dealIDS;
      console.log(this.favorites);
      this.loaded = this.loaded + 1;
    },
    remove(index) {
      this.favorites.splice(index, 1);
    },
    async getMyDeals() {
      this.myDeals = await API.graphql(
        graphqlOperation(listDeals, {
          filter: { owner: { eq: this.$store.state.userObject.id } }
        })
      );
      this.myDeals = this.myDeals.data.listDeals.items;
      //console.log(this.deals);
      this.loaded = this.loaded + 1;
    },
    async listAllDeals() {
      let buffer = await API.graphql(
        graphqlOperation(listDeals, {
          limit: 1000,
          filter: {
            or: [
              { privacy: { eq: "Public" } },
              { privacy: { eq: "Private" } },
              { owner: { eq: this.$store.state.currentUserID } }
            ]
          }
        })
      );
      this.deals = buffer.data.listDeals.items;
      this.loaded = this.loaded + 1;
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
    sortAlphaFavorites() {
      this.favorites.sort(this.dynamicSort("title"));
      console.log("sorted");
    },
    sortPriceFavorites() {
      this.favorites.sort(this.dynamicSort("dollarValues"));
      console.log("sorted");
    },
    sortDateFavorites() {
      this.favorites.sort(this.dynamicSort("-createdAt"));
      console.log("sorted");
    },
    sortAlphaFeatured() {
      this.featuredDeals.sort(this.dynamicSort("title"));
      console.log("sorted");
    },
    sortPriceFeatured() {
      this.featuredDeals.sort(this.dynamicSort("dollarValues"));
      console.log("sorted");
    },
    sortDateFeatured() {
      this.featuredDeals.sort(this.dynamicSort("-createdAt"));
      console.log("sorted");
    },
    sortAlphaMy() {
      this.myDeals.sort(this.dynamicSort("title"));
      console.log("sorted");
    },
    sortPriceMy() {
      this.myDeals.sort(this.dynamicSort("dollarValues"));
      console.log("sorted");
    },
    sortDateMy() {
      this.myDeals.sort(this.dynamicSort("-createdAt"));
      console.log("sorted");
    },
    sortAlphaLatest() {
      this.deals.sort(this.dynamicSort("title"));
      console.log("sorted");
    },
    sortPriceLatest() {
      this.deals.sort(this.dynamicSort("dollarValues"));
      console.log("sorted");
    },
    sortDateLatest() {
      this.deals.sort(this.dynamicSort("-createdAt"));
      console.log("sorted");
    }
  },
  components: {
    HNavMenu,
    CondosCard,
    CondosCardBig,
    CondosUnitCard,
    CondosDealCard,
    vSelect,
    pdf
  },
  watch: {
    type: function() {
      if (this.type == 1) this.listUnits();
      if (this.type == 2) this.listBuildings();
      if (this.type == 3) this.active = "developer";
      if (this.type == 4) this.active = "city";
    },
    sort_featured: function() {
      console.log("sorted");
      if (this.sort_featured == "Alphabetical") this.sortAlphaFeatured();
      if (this.sort_featured == "Price") this.sortPriceFeatured();
      if (this.sort_featured == "Most Recent") this.sortDateFeatured();
    },
    sort_my: function() {
      console.log("sorted");
      if (this.sort_my == "Alphabetical") this.sortAlphaMy();
      if (this.sort_my == "Price") this.sortPriceMy();
      if (this.sort_my == "Most Recent") this.sortDateMy();
    },
    sort_favorites: function() {
      console.log("sorted");
      if (this.sort_favorites == "Alphabetical") this.sortAlphaFavorites();
      if (this.sort_favorites == "Price") this.sortPriceFavorites();
      if (this.sort_favorites == "Most Recent") this.sortDateFavorites();
    },
    sort_latest: function() {
      console.log("sorted");
      if (this.sort_latest == "Alphabetical") this.sortAlphaLatest();
      if (this.sort_latest == "Price") this.sortPriceLatest();
      if (this.sort_latest == "Most Recent") this.sortDateLatest();
    },
    loaded: function() {
      this.sortDateLatest();
      this.sortAlphaMy();
      this.sortAlphaFavorites();
      this.sortAlphaFeatured();
    }
  },
  mounted() {
    this.listUnits();
    this.getFavorites();
    this.getMyDeals();
    this.getFeaturedDeals();
    this.getMyDeals();
    this.listAllDeals();
    this.sortDateLatest();
    this.sortAlphaMy();
    this.sortAlphaFavorites();
    this.sortAlphaFeatured();
  }
};
</script>
