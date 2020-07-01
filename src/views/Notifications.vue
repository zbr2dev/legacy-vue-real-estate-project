<template>
    <div class="flex flex-wrap">

        <div :key="notification.id" v-for="(notification, index) in notifications" class="notification-card relative">
            <div class="notification-type absolute"> 
                <span class="mr-2" color="warning">{{index + 1}}</span>
                <span v-if="notification.type == 1">Access Requested</span>
                <span v-if="notification.type == 2">Access Granted</span>
                <span v-if="notification.type == 3">Access Denied</span>
            </div>
            <div class="notification-text">
                <span v-if="notification.type == 1">Someone has requested access to <span class="deal-link" @click="pushLink(notification.deal.id)">"{{notification.deal.title}}"</span> deal</span>
                <span v-if="notification.type == 2">You was granted access to <span class="deal-link" @click="pushLink(notification.deal.id)">"{{notification.deal.title}}"</span> deal</span>
                <span v-if="notification.type == 3">You was refused to access "{{notification.deal.title}}" deal</span>
            </div>
            <div class="notification-delete">
                <vs-icon @click="deleteNotification(notification.id, index)" icon="clear" size="small"> </vs-icon>
            </div>
        </div>



    </div>
</template>

<script>
import {API, graphqlOperation} from "aws-amplify";
import {getUserNotifications} from "../graphql/custom-queries";
import {deleteNotification} from "../graphql/mutations";
export default {
    data() {
        return {
            notifications: [],
        }
    },
    methods: {
        async getUserNotifications() {
            this.$vs.loading({background: "white"});
            let userObject = await API.graphql(graphqlOperation(getUserNotifications, {id: this.$store.state.currentUserID}));
            this.$store.commit('setUserObject', userObject.data.getUser);
            this.notifications = this.$store.state.userObject.notifications.items;
            console.log(userObject);
            console.log("lol");
            this.$vs.loading.close();
        },
        async deleteNotification(target_id, target_index){
            console.log(target_id);
            let deleteInput = {};
            deleteInput.id = target_id;
            await API.graphql(graphqlOperation(deleteNotification, {input:deleteInput}))
            this.notifications.splice(target_index, 1);
        },
        pushLink(id){
            this.$router.push('../deal-details/' + id);
        }
    },
    mounted() {
        this.getUserNotifications();
    }
}
</script>

<style scoped>
    .notification-card{
        width: 100%;
        display: flex;
        align-items: center;
        margin: 10px;
        padding: 10px;
        border-radius: 2px;
        box-shadow: 0 3px 6px rgba(0,0,0,0.16), 0 3px 6px rgba(0,0,0,0.23);
        height: 70px;
        justify-content: space-between;
    }
    .notification-type{
        top: 0;
        left: 0;
        margin-left: 10px;
        margin-top: 2px;
    }
    .notification-text{
        margin-top: 2px;
    }
    .notification-delete{
        margin-top: 2px;
        cursor: pointer;
    }
    .deal-link{
        color: #FBBF81;
        cursor: pointer;
    }
</style>