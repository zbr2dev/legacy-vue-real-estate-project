<template>
  <div>

  </div>
</template>

<script>
    import { Auth, API, graphqlOperation, Storage } from 'aws-amplify'
    import { updateUser, updateDeveloper, createDeveloper } from '../graphql/mutations'
    import { getDeveloper } from '../graphql/queries'
    export default{
        data() {
            return {
              user: {},
              developer: {
                  name: "",
                  phone: "",
                  email: "",
                  developerUserId: this.$store.state.userObject.id,
                  yearFormed: 1971,
                  state: "",
                  zip: "",
                  address: "",
              },
                developerExists: false,
            }
        },
        methods: {
            async getDeveloper() {

            }
        }
    }
</script>

<style>

</style>
