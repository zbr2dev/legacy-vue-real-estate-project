<template>
    <div>





    </div>
</template>

<script>
import {API, graphqlOperation} from "aws-amplify";
import {getUser} from "../graphql/queries";
export default {
    data() {
        return {
            notifications: [],
        }
    },
    methods: {
        async getUserNotifications() {
            this.$vs.loading({background: "white"});
            let userObject = await API.graphql(graphqlOperation(getUser, {id: this.$store.state.currentUserID}));
            this.$store.commit('setUserObject', userObject.data.getUser);
            this.notifications = userObject.notifications;
            console.log(userObject);
            console.log("lol");
            this.$vs.loading.close();
        }
    },
    mounted() {
        this.getUserNotifications();
    }
}
</script>

<style scoped>

</style>