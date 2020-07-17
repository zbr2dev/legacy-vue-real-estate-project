<template>
  <vs-navbar
      id="login-nav"
      type="flat"
      v-model="activeItem"
      color="#FFFFFF"
      text-color="#707070"
      active-text-color="#fbbf81">
    <div slot="title">
      <vs-navbar-title>
       <router-link to="./landing">CONDOS</router-link>
      </vs-navbar-title>
    </div>
    <vs-navbar-item index="0">
      <router-link to="./faq">How it works</router-link>
    </vs-navbar-item>
    <vs-navbar-item index="1">
      <router-link to="./devs">Developers</router-link>
    </vs-navbar-item>
    <vs-navbar-item index="2">
      <router-link to="./support">Support</router-link>
    </vs-navbar-item>
    <vs-navbar-item index="3">
      <router-link to="./contact">Contact</router-link>
    </vs-navbar-item>
    <vs-navbar-item index="4">
      <router-link to="./login">Login</router-link>
    </vs-navbar-item>
    <vs-navbar-item class="flex p-0" index="5">
      <router-link to="./register"><vs-button color="#fbbf81" text-color="#FFFFFF" class="float-right sign-up-button rounded-full">Sign Up</vs-button></router-link>
    </vs-navbar-item>
  </vs-navbar>
</template>

<script>
  export default {
      props:{
          activeItem: Number,
      }
  }
</script>

<style lang="scss" scoped>
  .vs-navbar{
    position: absolute;
    top: 0;
  }
  .vs-navbar a{
    color: inherit;
  }
  .vs-navbar a:hover{
    color: inherit;
  }
  .vs-navbar--title{
    font-size: 37px;
    opacity: 0.52;
    padding-left: 3rem;
    padding: 2rem;
    color: #fbbf81;
  }
  .vs-navbar--item{
    margin-right: 2rem;
  }
  .vs-con-items{
    padding-top: 2rem;
    padding-bottom: 2rem;
  }
  .sign-up-button{
    font-size: 18px;
  }
  .vs-navbar--item a{
    font-size: 15px;
    letter-spacing: 0;
    font-weight: 300;
  }
  @media(max-width: 1024px){
    .vs-navbar--item{
      margin-right: 0;
    }
    .sign-up-button{
      margin-left: -5px;
    }
    .vs-navbar--title{
      font-size: 25px;
    }
  }

</style>
