<template>
  <div class="h-full w-full bg-img vx-row no-gutter items-center justify-center" id="page-support">
    <login-nav :activeItem="activeItem"></login-nav>
    <div class="flex-col justify-center h-full content">
      <h1>Support</h1>
      <h2>
        <div>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consequuntur cumque, est fuga illum itaque
          laudantium numquam obcaecati quae repudiandae? Adipisci delectus facilis laudantium mollitia neque nesciunt
          nihil, officiis reprehenderit sint.
        </div>
        <div>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium amet eius iste labore odit, omnis
          optio pariatur porro provident quis repudiandae sed tempora veritatis. Cum dicta dolores modi nihil odit!
        </div>
        <div>A aliquid consectetur corporis deserunt dignissimos eius eos error explicabo facilis fugiat hic ipsa ipsam
          magni, necessitatibus, neque numquam odio officia porro quaerat quibusdam quisquam quo ratione sequi suscipit
          ullam.
        </div>
        <div>Ab adipisci aliquid amet aspernatur atque consectetur, cumque debitis delectus doloribus error esse eum,
          explicabo inventore iure libero necessitatibus nostrum odit, perferendis possimus quos ratione rem sed sunt
          vel vitae?
        </div>
        <div>Asperiores doloribus, porro. Accusantium aperiam assumenda aut consequuntur dignissimos ducimus earum error
          facere facilis fuga harum illum molestias nam odio optio praesentium provident, quasi qui rem reprehenderit
          saepe, tempore veritatis?
        </div>
        <div>Ab accusantium aperiam aspernatur at beatae, consequatur consequuntur dolorum ducimus, eius esse id illo
          inventore iusto libero recusandae rerum similique veritatis vitae? Deleniti et ipsa laboriosam quod,
          recusandae sed veniam.
        </div>
      </h2>
    </div>
  </div>
</template>

<script>
    import LoginNav from "../../layouts/condos-navbars/LoginNav";

    export default {
        data() {
            return {
                activeItem: 2,
            };
        },
        components: {
            LoginNav,
        }
    };
</script>

<style lang="scss" scoped>
  #page-support {
    background-color: #FFFFFF;

    .vs-navbar {
      position: static;
    }

    .content {
      width: 75%;
      margin: auto;
      padding-top: 12rem;
      padding-bottom: 12rem;
      background-color: #FFFFFF
    }

    h1 {
      font-size: 48px;
      margin-bottom: 0.5rem;
      text-transform: uppercase;
    }

    h2 {
      font-size: 30px;
      font-weight: 300;
    }

    @media(max-width: 1024px) {
      .content {
        width: 85%;
        padding: 1rem;
      }
      h1 {
        font-size: 38px;
      }
      h2 {
        font-size: 25px;
      }
    }
    @media(max-width: 768px) {
      h1 {
        font-size: 30px;
      }
      h2 {
        font-size: 20px;
      }
    }
  }
</style>
