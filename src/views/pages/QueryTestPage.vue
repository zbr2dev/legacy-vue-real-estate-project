<template>
  <div class="flex flex-wrap" v-if="queries_loaded==4">

    <div class="w-1/2 section-border flex flex-col justify-between self-stretch">
      <h1 class="ml-8 mt-2">Deals</h1>
      <div class="m-8 deals justify-between" v-for="(deal, index) in deals.data.listDeals.items">
        <h2>{{index+1}}</h2>
        <div class="flex">
          <span class="desc">Deal ID:</span>
          <span class="mr-2">{{deal.id}}</span>
        </div>
        <div class="flex" v-if="deal.building!=null">
          <span class="desc">Deal Building:</span>
          <span class="mr-2">{{deal.building.name}}</span>
        </div>
        <div v-if="deal.unitNumbers.items!=null">
          <div class="flex" v-if="deal.unitNumbers!=null">
            <span class="desc">Deal Units:</span>
            <div class="flex flex-wrap">
              <span class="m-5 mt-0" v-for="item in deal.unitNumbers.items">{{item.id}} </span>
            </div>
          </div>
          <div class="flex" v-if="deal.unitNumbers!=null">
            <span class="desc">Deal Units Nicknames:</span>
            <div class="flex flex-wrap">
              <span class="m-5 mt-0 ml-0" v-for="item in deal.unitNumbers.items">{{item.nickname}}</span>
            </div>
          </div>
        </div>
        <div class="flex" v-if="deal.developer!=null">
          <span class="desc">Deal Developer:</span>
          <div>
            <span class="mr-2">{{deal.developer.name}} </span>
          </div>
        </div>
      </div>
    </div>

    <div class="w-1/2 section-border flex flex-col justify-between">
      <h1 class="ml-8 mt-2">Units</h1>
      <div class="m-8" v-for="(unit,index) in units.data.listUnits.items">
        <h2>{{index+1}}</h2>
        <div class="flex">
          <span class="desc">Unit ID:</span>
          <span class="mr-2">{{unit.id}}</span>
        </div>
        <div class="flex">
          <span class="desc">Unit Nickname:</span>
          <span class="mr-2">{{unit.nickname}}</span>
        </div>
        <div class="flex">
          <span class="desc">Unit Deal ID:</span>
          <span class="mr-2" v-if="unit.deal!=null">{{unit.deal.id}}</span>
          <span v-if="unit.deal==null">Not Assigned</span>
        </div>
        <div class="flex">
          <span class="desc">Unit Building:</span>
          <span class="mr-2">{{unit.buildingName.name}}</span>
        </div>
        <div class="flex">
          <span class="desc">Unit Price:</span>
          <span class="mr-2">{{unit.price.toLocaleString("en-US", {style: "currency", currency: "USD"})}}</span>
        </div>
        <div class="flex">
          <span class="desc">Unit Beds/Baths:</span>
          <span class="mr-2">{{unit.bed}}/{{unit.bath}}</span>
        </div>
        <div class="flex"></div>
      </div>
    </div>

    <div class="w-1/2 section-border flex flex-col justify-between">
      <h1 class="ml-8 mt-2">Buildings</h1>
      <div class="m-8" v-for="(building, index in buildings.data.listBuildings.items">
        <h2>{{index+1}}</h2>
        <div class="flex">
          <span class="desc">Building ID:</span>
          <span class="mr-2">{{building.id}}</span>
        </div>
        <div class="flex">
          <span class="desc">Building Name:</span>
          <span class="mr-2">{{building.name}}</span>
        </div>
        <div class="flex" v-if="building.developer!=null">
          <span class="desc">Building Developer:</span>
          <span class="mr-2">{{building.developer.name}}</span>
        </div>
        <div class="flex">
          <span class="desc">Building Units:</span>
          <div class="flex flex-wrap">
            <span class="m-5 mt-0" v-for="item in building.units.items">{{item.nickname}}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="w-1/2 section-border flex flex-col justify-between">
      <h1 class="ml-8 mt-2">Developers</h1>
      <div class="m-8" v-for="(developer, index in developers.data.listDevelopers.items">
        <h2>{{index+1}}</h2>
        <div class="flex">
          <span class="desc">Developer ID:</span>
          <span class="mr-2">{{developer.id}}</span>
        </div>
        <div class="flex">
          <span class="desc">Developer Name:</span>
          <span class="mr-2">{{developer.name}}</span>
        </div>
        <div class="flex">
          <span class="desc">Year Formed:</span>
          <span class="mr-2">{{developer.yearFormed}}</span>
        </div>
        <div class="flex">
          <span class="desc">Developer Buildings:</span>
          <div>
            <span class="mr-2" v-for="item in developer.buildings.items">{{item.name}} </span>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
    import {listBuildings, listDeals, listDevelopers, listUnits} from "../../graphql/queries";
    import {API, graphqlOperation} from "aws-amplify";

    export default {
        data() {
            return {
                email: "",
                units: {},
                deals: {},
                buildings: {},
                developers: {},
                queries_loaded: 0,
            };
        },
        methods: {
            async getDeals() {
                this.deals = await API.graphql(graphqlOperation(listDeals));
                this.queries_loaded = this.queries_loaded + 1;
            },
            async getUnits() {
                this.units = await API.graphql(graphqlOperation(listUnits));
                this.queries_loaded = this.queries_loaded + 1;
            },
            async getBuildings() {
                this.buildings = await API.graphql(graphqlOperation(listBuildings));
                this.queries_loaded = this.queries_loaded + 1;
            },
            async getDevelopers() {
                this.developers = await API.graphql(graphqlOperation(listDevelopers));
                this.queries_loaded = this.queries_loaded + 1;
            }
        },
        mounted() {
            this.getDeals();
            this.getUnits();
            this.getBuildings();
            this.getDevelopers();
        }
    };
</script>

<style lang="scss">
  .deals div {
  }

  .desc {
    width: 250px !important;
  }

  .section-border {
    border: 2px solid;
  }

  .section-border div {
    margin-bottom: 10px;
  }
</style>
