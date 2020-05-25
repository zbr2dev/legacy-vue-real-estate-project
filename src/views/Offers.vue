<template>
  <div>
    <div class="flex flex-wrap justify-between w-full">
      <div class="flex tab-nav">
        <router-link to="">Units</router-link>
        <router-link to="">Buildings</router-link>
        <router-link to="">Developers</router-link>
        <router-link class="last" to="">Cities</router-link>
      </div>
      <div class="flex sort justify-end lg:justify-between mt-4 md:mt-0">
        <span>Sort by</span>
        <span v-show="activeSort==1" @click="activeSort=2" class="font-bold cursor-pointer">Most Savings</span>
        <span v-show="activeSort==2" @click="activeSort=3" class="font-bold cursor-pointer">Most Recent</span>
        <span v-show="activeSort==3" @click="activeSort=1" class="font-bold cursor-pointer">Rating</span>
      </div>
    </div>
    <div class="flex flex-wrap justify-between">
      <condos-card-big></condos-card-big>
      <condos-card :buildingName="buildingName" v-for="item in items" class=""></condos-card>
    </div>
    <div class="w-full flex justify-between favorites mt-4 items-center">
      <span class="section-header">My Favorites</span>
      <span v-show="collapseFav" @click="collapseFav=!collapseFav, favorites=[1,2,3,4,5,6]"class="view-all font-bold cursor-pointer">View All</span>
      <span v-show="!collapseFav" @click="collapseFav=!collapseFav, favorites=[1,2,3,4]"class="view-all font-bold cursor-pointer">Collapse</span>
    </div>
    <div class="flex flex-wrap justify-between">
      <condos-card :buildingName="favBuilding"v-for="item in favorites"></condos-card>
    </div>
    <div class="w-full flex justify-between my-deals mt-4 items-center">
      <span class="section-header">My Deals</span>
      <span v-show="collapseDeals" @click="collapseDeals=!collapseDeals, myDeals=[1,2,3,4,5,6,7]"class="view-all font-bold cursor-pointer">View All</span>
      <span v-show="!collapseDeals" @click="collapseDeals=!collapseDeals, myDeals=[1,2,3,4]"class="view-all font-bold cursor-pointer">Collapse</span>
    </div>
    <div class="flex flex-wrap justify-between">
      <condos-card :buildingName="myBuildings" v-for="item in myDeals"></condos-card>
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

    .sort{
      margin-right: 1.5%;
    }
    .view-all{
      margin-right: 1.5%;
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
    export default{
        data(){
            return {
                items: [1,2,3,4,5,6],
                favorites: [1,2,3,4],
                myDeals: [1,2,3,4],
                collapseDeals: true,
                activeItem: true,
                collapseFav: true,
                activeSort: 1,
                buildingName: 'Sunny Hills',
                myBuildings: 'Boulevard Royale',
                favBuilding: 'Downtown Brickell',
            }
        },
        components: {
            HNavMenu, CondosCard, CondosCardBig,
        }
    }
</script>