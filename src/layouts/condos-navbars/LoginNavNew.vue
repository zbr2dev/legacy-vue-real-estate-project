<template>
  <vs-navbar
      id="login-nav"
      type="flat"
      v-model="routeMeta"
      color="#FFFFFF"
      text-color="#707070"
      active-text-color="#49A25A">
    <div slot="title">
      <vs-navbar-title>
       <router-link :to="{name:'page-landing'}">
         <img src="../../../public/logo-new.png" class="logo">
       </router-link>
      </vs-navbar-title>
    </div>
    <vs-navbar-item index="0">
      <router-link to="./investors">Investors</router-link>
    </vs-navbar-item>
    <vs-navbar-item index="1">
      <router-link to="./sellers">Sellers</router-link>
    </vs-navbar-item>
    <vs-navbar-item index="2">
      <router-link to="./company">Company</router-link>
    </vs-navbar-item>
    <vs-navbar-item index="3">
      <router-link to="./support">Support</router-link>
    </vs-navbar-item>
    <vs-navbar-item index="4">
      <router-link to="./contact">Contact</router-link>
    </vs-navbar-item>
    <vs-navbar-item class="flex p-0" index="5">
      <vs-button color="dark" type="border" to="../login">Login</vs-button>
    </vs-navbar-item>
    <vs-navbar-item class="flex p-0" index="6">
      <vs-button color="#01b143" to="../register">Get Started</vs-button>
    </vs-navbar-item>
  </vs-navbar>
</template>

<script>
  export default {
      data(){
          return {
              routeMeta: 0,
          }
      },
      props:{
          activeItem: Number,
      },
      watch: {
          "$route.meta.index": function(){
              this.routeMeta = this.$route.meta.index;
          }
      }
  }
</script>

<style lang="scss" scoped>
  .vs-navbar{
    padding-left: 10%;
    padding-right: 10%;
    padding-top: 20px;
    padding-bottom: 20px;
    border-top: 15px #00A551 solid;
  }
  .vs-navbar a{
    color: inherit;
  }
  .vs-navbar a:hover{
    color: inherit;
  }
  .vs-navbar--title{
    width: 100%;
    max-width: 200px;
    font-size: 37px;
    color: #fbbf81;
  }
  .vs-navbar--item{
    margin-left: 30px;
  }
  .vs-navbar--item:last-child{
    margin-left: 10px;
    @media(max-width: 800px){
      margin-left: 0;
      margin-top: 10px;
    }
  }
  .vs-con-items{

  }
  .sign-up-button{
    font-size: 18px;
  }
  .vs-navbar--item a{
    font-size: 15px;
    letter-spacing: 0;
    font-weight: 300;
  }
  @media(max-width:1400px){
    .vs-navbar{
      padding-left: 5%;
      padding-right: 5%;
    }
  }
  @media(max-width:1250px){
    .vs-navbar{
      padding-left: 2%;
      padding-right: 2%;
    }
    .vs-navbar--item a{
      font-size: 13px;
      letter-spacing: 0;
      font-weight: 300;
    }
    .sign-up-button{
      font-size: 15px;
    }
  }
  @media(max-width:1150px){
    .vs-navbar{
      padding-left: 1%;
      padding-right: 1%;
    }
    .vs-navbar--item{
      margin-left: 5px;
    }
    .vs-navbar--title{
      width: 100%;
      max-width: 150px;
      font-size: 37px;
      color: #fbbf81;
    }
  }
  @media(max-width: 1024px){
    .vs-navbar{
      padding-left: 2%;
      padding-right: 2%;
    }
    .vs-navbar--item{
      margin-left: 0;
    }
    .sign-up-button{
      margin-left: -5px;
    }
    .vs-navbar--title{
      font-size: 25px;
    }
    .vs-navbar--item a{
      padding: 10px 8px;
    }
  }

  .logo{
    width: 100%;
    height: auto;
  }
</style>
