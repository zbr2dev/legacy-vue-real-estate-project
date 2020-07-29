<template>
  <div>
    <div class="flex w-full justify-start items-center mb-2">
      <h1 class="page-title">Seller Tools</h1>
    </div>
    <vs-tabs :value="value">
      <vs-tab label="Create Deal">
        <div class="con-tab-ejemplo">
          <create-deal></create-deal>
        </div>
      </vs-tab>

      <vs-tab label="Create Building">
        <div class="con-tab-ejemplo">
          <create-building></create-building>
        </div>
      </vs-tab>

      <vs-tab label="Create Unit">
        <div class="con-tab-ejemplo">
          <create-unit :dealMode="false"></create-unit>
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
    import CreateDeal from "./CreateDeal";
    import CreateUnit from "./CreateUnit";
    import CreateBuilding from "./CreateBuilding";
    import ManageUnits from "./ManageUnits";
    import ManageBuildings from "./ManageBuildings";
    import ManageDeals from "./ManageDeals";

    export default {
        data() {
            return {
                value: undefined,
            };
        },
        components: {
            CreateDeal, CreateUnit, CreateBuilding, ManageUnits, ManageBuildings, ManageDeals
        },
        methods: {
            checkRoute() {
                if (this.$route.params.index) {
                    this.value = this.$route.params.index;
                    if (this.$route.params.index == 3 && this.$route.params.action == "create") {
                        this.$vs.notify({
                            color: "success",
                            title: "Success",
                            text: "Success, unit added!"
                        });
                    }
                    if (this.$route.params.index == 4 && this.$route.params.action == "create") {
                        this.$vs.notify({
                            color: "success",
                            title: "Success",
                            text: "Success, building added!"
                        });
                    }
                    if (this.$route.params.index == 5 && this.$route.params.action == "create") {
                        this.$vs.notify({
                            color: "success",
                            title: "Success",
                            text: "Success, deal added!"
                        });
                    }
                    if (this.$route.params.index == 3 && this.$route.params.action == "update") {
                        this.$vs.notify({
                            color: "success",
                            title: "Success",
                            text: "Success, unit updated!"
                        });
                    }
                    if (this.$route.params.index == 4 && this.$route.params.action == "update") {
                        this.$vs.notify({
                            color: "success",
                            title: "Success",
                            text: "Success, building updated!"
                        });
                    }
                    if (this.$route.params.index == 5 && this.$route.params.action == "update") {
                        this.$vs.notify({
                            color: "success",
                            title: "Success",
                            text: "Success, deal updated!"
                        });
                    }
                }
            },
        },
        watch: {
            "$route"() {
                this.value = this.$route.params.index;
                this.$vs.notify({
                    color: "success",
                    title: "Success",
                    text: "Saved successfully"
                });
            },
        },
        created() {
            this.checkRoute();

        }
    };
</script>

<style>

</style>
