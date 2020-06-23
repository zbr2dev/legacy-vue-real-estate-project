<template>
  <div>
    <div class="flex flex-wrap justify-between">
      <condos-card :key="index" :unit="item" v-for="item,index in deals"></condos-card>
    </div>
  </div>
</template>

<style lang="scss">
  app {
    background-color: #FFFFFF !important;
  }

  body {
    background-color: #FFFFFF !important;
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

  @media(min-width: 1199px) {
    .sort {
      margin-right: 1.5%;
    }
    .view-all {
      margin-right: 1.5%;
    }
  }

  .section-header {
    font-size: 30px;
  }

  .tab-nav .last {
    margin-right: 0;
  }

  @media(max-width: 600px) {
    .tab-nav a {
      margin-right: 1.5rem;
    }
  }

  @media(max-width: 767px) {
    .sort {
      width: 100%;
    }
  }
</style>

<script>
    import HNavMenu from "@/layouts/components/horizontal-nav-menu/HorizontalNavMenu.vue";
    import CondosCard from "../layouts/components/CondosCard.vue";
    import CondosCardBig from "../layouts/components/CondosCardBig.vue";
    import {API, graphqlOperation} from "aws-amplify";
    import {listDeals} from "../graphql/custom-queries";

    export default {
        data() {
            return {
                items: [1, 2, 3, 4, 5, 6, 7, 8],
                favorites: [1, 2, 3, 4],
                deals: [],
                collapseDeals: true,
                activeItem: true,
                collapseFav: true,
                activeSort: 1,
                buildingName: "Sunny Hills",
                myBuildings: "Boulevard Royale",
                favBuilding: "Downtown Brickell",
            };
        },
        methods: {
            async getMyDeals() {
                this.deals = await API.graphql(graphqlOperation(listDeals, {filter: {owner: {eq: this.$store.state.userObject.id}}}));
                this.deals = this.deals.data.listDeals.items;
                //console.log(this.deals);
            }
        },
        created() {
            this.getMyDeals();
        },
        components: {
            HNavMenu, CondosCard, CondosCardBig,
        }
    };
</script>
