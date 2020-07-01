<template>
  <div>
    <div class="flex flex-wrap justify-center sm:justify-around">

      <condos-deal-card :deal="item" :key="index" v-for="item,index in deals"></condos-deal-card>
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

  .sort {
    margin-right: 1.5%;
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
    import CondosDealCard from "../layouts/components/CondosDealCard.vue";
    import {API, graphqlOperation} from "aws-amplify";
    import {listDeals} from "../graphql/custom-queries";

    export default {
        data() {
            return {
                items: [1, 2, 3, 4, 5, 6],
                favorites: [1, 2, 3, 4],
                myDeals: [1, 2, 3, 4],
                deals: [],
                collapseDeals: true,
                activeItem: true,
                collapseFav: true,
                activeSort: 1,
                buildingName: "Downtown Brickell",
                favBuilding: "Boulevard Royale",
                myBuildings: "Sunny Hills",
            };
        },
        methods: {
            async listDeals() {
              console.log(this.$store.state.userObject.id);
                this.deals = await API.graphql(graphqlOperation(listDeals, {
                    limit: 1000,
                    filter: {or: [{privacy: {eq: "Public"}}, {privacy: {eq: "Private"}}, {owner: {eq: this.$store.state.userObject.id}}]}
                }));
                this.deals = this.deals.data.listDeals.items;
                //console.log(this.deals[0]);
                //console.log(12);
            }
        },
        created() {
            this.listDeals();
        },
        components: {
            HNavMenu, CondosDealCard
        }
    };
</script>
