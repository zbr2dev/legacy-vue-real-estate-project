<template>
  <div class="h-full">
    <div :key="parent_index" v-for="item, parent_index in myUnits" class="access-request flex flex-col w-1/2 justify-between items-start">
      <div class="h-full" v-if="item.accessRequets.items.length > null">
        <h2>Unit Nickname: {{item.nickname}}</h2>
      <div :key="index" v-for="request, index in item.accessRequets.items" class="flex items-center mt-2 flex-grow-1 justify-between">
        <span>User {{request.user}} had requested access to {{request.unit.nickname}}</span>
        <div class="flex">
        <vs-button class="ml-2" @click="allowAccess(request.unit.id, request.user, request.unit.userAccess, request.id, parent_index, index)">Allow</vs-button>
        <vs-button class="ml-2" @click="denyAccess(request.id, parent_index, index)">Deny</vs-button>
        </div>
      </div>
      </div>
      <div class="h-full" v-else>
        Nothing here right now...
      </div>
      </div>
    </div>
  </div>
</template>

<script>
    import { API, graphqlOperation, Storage } from 'aws-amplify'
    import { listMyUnits } from "../graphql/custom-queries"
    import { updateUnit, deleteAccessRequest } from "../graphql/mutations"
    export default{
        data(){
            return{
                myUnits: [],
            }
        },
        methods: {
            async listMyUnits(){
                this.myUnits = await API.graphql(graphqlOperation(listMyUnits, {filter: {owner: {eq: this.$store.state.userObject.id}}}))
                this.myUnits = this.myUnits.data.listUnits.items;
                console.log(this.myUnits);
            },
            async allowAccess(id, user, accessArray, requestID, parent_index, index){
                this.$vs.loading()
                if(accessArray == null)  accessArray = []
                    let updateInput = {
                        id: id,
                        userAccess: [...accessArray],
                   }
                   updateInput.userAccess.push(user);
                    await API.graphql(graphqlOperation(updateUnit, {input: updateInput}))
                   let deleteRequest = {
                        id: requestID
                   }
                   await API.graphql(graphqlOperation(deleteAccessRequest, {input: deleteRequest}))
                    console.log(this.myUnits[parent_index].accessRequets.items)
                    this.myUnits[parent_index].accessRequets.items.splice(index, 1);
                    console.log(this.myUnits[parent_index].accessRequets.items)
                this.$vs.loading.close();
            },
            async denyAccess(requestID, parent_index, index){
                this.$vs.loading();
                let deleteRequest = {
                    id: requestID
                }
                await API.graphql(graphqlOperation(deleteAccessRequest, {input: deleteRequest}));
                this.myUnits[parent_index].accessRequets.items.splice(index, 1);
                this.$vs.loading.close();
            }
        },
        mounted() {
            this.listMyUnits();
        }
    }
</script>

<style>

</style>
