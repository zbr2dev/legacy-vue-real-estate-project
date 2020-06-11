<template>
  <div>
    <vs-tabs>
      <vs-tab label="Create Deal">
        <div class="con-tab-ejemplo">
          <create-deal></create-deal>
        </div>
      </vs-tab>

      <vs-tab label="Create Unit">
        <div class="con-tab-ejemplo">
          <create-unit></create-unit>
        </div>
      </vs-tab>

      <vs-tab label="Create Building">
        <div class="con-tab-ejemplo">
          <create-building></create-building>
        </div>
      </vs-tab>
      <vs-tab label="Manage Units">
        <div class="con-tab-ejemplo">
          <manage-units></manage-units>
        </div>
      </vs-tab>
      <vs-tab label="Manage Buildings">
        <div class="con-tab-ejemplo">
          <manage-buildings></manage-buildings>
        </div>
      </vs-tab>
      <vs-tab label="Manage Deals">
        <div class="con-tab-ejemplo">
          <manage-deals></manage-deals>
        </div>
      </vs-tab>
    </vs-tabs>
  </div>
</template>

<script>
import CreateDeal from "./CreateDeal"
  import CreateUnit from "./CreateUnit"
  import CreateBuilding from "./CreateBuilding"
  import ManageUnits from "./ManageUnits"
  import ManageBuildings from "./ManageBuildings"
  import ManageDeals from "./ManageDeals"
  export default {
    data(){
        return{

        }
    },
      components: {
          CreateDeal, CreateUnit, CreateBuilding, ManageUnits, ManageBuildings, ManageDeals
      },
  }
</script>

<style>

</style>
