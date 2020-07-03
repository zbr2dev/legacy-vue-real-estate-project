<template>
  <div>
    <div class="flex flex-wrap justify-between w-full">
      <div
        class="flex sort w-full justify-end lg:justify-between items-center mt-4 md:mt-0"
      >
        <span>Sort by</span>
        <v-select
          :options="['Alphabetical', 'Price', 'Most Recent']"
          class="border-0 sort-select ml-2 w-9/12"
          placeholder="Alphabetical"
          v-model="sort"
        ></v-select>
      </div>
    </div>
    <div class="flex flex-wrap justify-between">
      <condos-deal-card
        :deal="deal"
        :key="deal.id"
        v-for="deal in featuredDeals"
      >
      </condos-deal-card>
    </div>
    <div class="w-full flex justify-between favorites mt-4 items-center">
      <span class="section-header">My Favorites</span>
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
    <div class="w-full flex justify-between my-deals mt-4 items-center">
      <span class="section-header">My Deals</span>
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
  margin-right: 1.5%;
  min-width: 286px;
  max-width: 286px;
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

.sort-select * {
  border: 0;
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
        or: [{ privacy: { eq: "Public" } }, { privacy: { eq: "Private" } }],
      },
      featuredDeals: [],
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
              { owner: { eq: this.$store.state.currentUserID } },
            ],
          },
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
            featured: { eq: "True" },
          },
        })
      );
      this.featuredDeals = buffer.data.listDeals.items;
    },
    async getMyDeals() {
      this.myDeals = await API.graphql(
        graphqlOperation(listDeals, {
          limit: 1000,
          filter: { owner: { eq: this.$store.state.currentUserID } },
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
              { owner: { eq: this.$store.state.currentUserID } },
            ],
          },
        })
      );
      this.units = this.units.data.listBuildings.items;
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
        dealIDS.push(dealObject.data.getDeal);
      });
      this.favorites = dealIDS;
      //console.log(this.deals);
    },
    remove(index) {
      this.favorites.splice(index, 1);
    },
    async getMyDeals() {
      this.myDeals = await API.graphql(
        graphqlOperation(listDeals, {
          filter: { owner: { eq: this.$store.state.userObject.id } },
        })
      );
      this.myDeals = this.myDeals.data.listDeals.items;
      //console.log(this.deals);
    },
  },
  components: {
    HNavMenu,
    CondosCard,
    CondosCardBig,
    CondosUnitCard,
    CondosDealCard,
    vSelect,
    pdf,
  },
  watch: {
    type: function() {
      if (this.type == 1) this.listUnits();
      if (this.type == 2) this.listBuildings();
      if (this.type == 3) this.active = "developer";
      if (this.type == 4) this.active = "city";
    },
  },
  mounted() {
    this.listUnits();
    this.getFavorites();
    this.getMyDeals();
    this.getFeaturedDeals();
    this.getMyDeals();
  },
};
</script>
