<template>
  <div>
    <div class="flex flex-wrap justify-between">
      <condos-deal-card :deal="item" :key="index" @unFav="remove(index)" class="xl:flex-grow"
                        v-for="item,index in deals"></condos-deal-card>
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
    import CondosDealCard from "../layouts/components/CondosDealCard.vue";
    import {getDeal} from "../graphql/queries";
    import {API, graphqlOperation} from "aws-amplify";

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
            };
        },
        methods: {
            getFavorites() {
                let dealIDS = [];
                this.$store.state.userObject.favorites.forEach(async function (item, index) {
                    //console.log("LOLOLO");
                    let dealObject = await API.graphql(graphqlOperation(getDeal, {id: item}));
                    dealIDS.push(dealObject.data.getDeal);
                });
                this.deals = dealIDS;
                //console.log(this.deals);
            },
            remove(index) {
                this.deals.splice(index, 1);
            }
        },
        components: {
            CondosDealCard
        },
        created() {
            this.getFavorites();
        }
    };
</script>
