<template>
  <div>
    <div class="flex flex-wrap justify-between">
      <condos-card  :unit="item" v-for="item in units" class="xl:flex-grow"></condos-card>
    </div>
  </div>
</template>

<style lang="scss">
  app{
    background-color: #FFFFFF !important;
  }
  body{
    background-color: #FFFFFF !important;
  }
  .tab-nav a{
    margin-right: 3.7rem;
    color: #707070;
  }
  .tab-nav a:hover{
    color: #fbbf81;
  }
  .sort span{
    margin-left: 1rem;
  }
  .section-header{
    font-size: 30px;
  }
  .tab-nav .last{
    margin-right: 0;
  }
  @media(max-width: 600px){
    .tab-nav a{
      margin-right: 1.5rem;
    }
  }
  @media(max-width:767px){
    .sort {
      width: 100%;
    }
  }
</style>

<script>
    import HNavMenu from '@/layouts/components/horizontal-nav-menu/HorizontalNavMenu.vue';
    import CondosCard from '../layouts/components/CondosCard.vue';
    import CondosCardBig from '../layouts/components/CondosCardBig.vue';
    import {getUser, getUnit} from '../graphql/queries'
    import {API, graphqlOperation, Storage} from "aws-amplify";
    export default{
        data(){
            return {
                items: [1,2,3,4,5,6,7,8,9],
                favorites: [1,2,3,4],
                myDeals: [1,2,3,4],
                collapseDeals: true,
                activeItem: true,
                collapseFav: true,
                activeSort: 1,
                units: [],
                buildingName: 'Sunny Hills',
                myBuildings: 'Boulevard Royale',
                favBuilding: 'Downtown Brickell',
            }
        },
        methods: {
          getFavorites(){
              let unitIDS = []
              this.$store.state.userObject.favorites.forEach(async function(item,index){
                  let unitObject = await API.graphql(graphqlOperation(getUnit, {id: item}))
                  unitIDS.push(unitObject.data.getUnit);
              })
              this.units = unitIDS;
              console.log(this.units);
          }
        },
        components: {
            HNavMenu, CondosCard, CondosCardBig,
        },
        mounted() {
            this.getFavorites();
        }
    }
</script>
