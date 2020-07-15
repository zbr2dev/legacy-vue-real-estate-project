<template>
  <div class="sellers">
    <div class="hero">
      <img class="hero__img" src="../../../public/ipad.png">
      <div class="hero__cta hero__text">
        <h1>Confidentially Post<br>Deals to Our Global <br>Investor Network</h1>
        <h3>Anonymous selling keeps deals private</h3>
        <div class="cta__buttons">
          <vs-button color="#01b143">Get Started</vs-button>
          <vs-button color="#ffffff" text-color="#9c9c9c">Learn More</vs-button>
        </div>
      </div>
    </div>

    <div class="banner">
      <div class="banner__card">
        <div class="banner__card--inner">
          <h1>New Construction Marketplace to Promote Exceptional Private Investment Opportunities</h1>
          <img src="../../../public/planet.png">
          <h3>The Condos.com marketplace was built by developers, for developers (and other new construction sellers).
            The team has significant luxury condo development and financing expertise in order to help you value, market
            and sell individual and bulk units fast and for the highest price.</h3>
        </div>
      </div>
    </div>

    <div class="about">
      <div class="about__row">
        <div class="row--left">
          <p class="row-text--upper">Accelerate Sales through Confidential Discount Pricing</p>
          <p class="row-text--lower">Despite the slowdown in luxury condo sales, we can accelerate liquidity and sell
            out your remaining inventory if you are willing to provide meaningful discounts of 20% to 50% from retail
            pricing. Deep discounting is not for every seller, but if you need the cash or releases fast, price
            appropriately for our investor audience and we’ll deliver results.</p>
        </div>
        <div class="row--right flex items-end">
          <img src="../../../public/bars.png" class="row__img">
        </div>
      </div>
      <div class="about__row">
        <div class="row--left">
          <img src="../../../public/buildings.png" class="row__img buildings">
        </div>
        <div class="row--right flex flex-col justify-end items-end">
          <p class="row-text--upper">Maintain Retail Pricing & Protect Your Brand</p>
          <p class="row-text--lower">Unlike with other listing sites or brokerage firms, deals on Condos.com can be
            posted confidentially to avoid discounted pricing from becoming public. Confidential pricing allows sellers
            to continue selling to end-users with full retail prices and eliminates the perception of a distressed
            project or sponsor.</p>
        </div>
      </div>
      <div class="about__row items-start">
        <div class="row--left">
          <p class="row-text--upper">Save Big with Reduced Success-Based Fees</p>
          <p class="row-text--lower">Selling condo inventory in bulk or by the unit will save you money. We heard time
            and again that new construction sellers were forced to pay significant brokerage fees to attract buyers and
            their agents and we developed a solution. Our marketplace fee schedule is simple to understand, reflects our
            lower overhead compared to traditional brokerage firms and will save you several points on every deal. And
            we only get paid when you close.</p>
        </div>
        <div class="row--right flex justify-end">
          <img src="../../../public/visualise.png" class="row__img visualise">
        </div>
      </div>
      <div class="about__row items-center">
        <div class="row--left">
          <img src="../../../public/circle.png" class="row__img circle">
        </div>
        <div class="row--right flex flex-col items-end">
          <p class="row-text--upper">Access Our Vetted Global Investor Network</p>
          <p class="row-text--lower">Our team has a combined 50+ years experience with equity investors and lenders in
            the luxury condo niche. Relationships with hundreds of potential investors from the leading financial
            centers around the world ensures that your deal will get seen and sold at the highest price - often with
            multiple buyers at the table.
          </p>
        </div>
      </div>
    </div>



    <div class="demo">
      <span>Interactive Financial Tools to</span>
      <h2 class="analyze">Help Investors Analyze Your Deal</h2>
      <img src="../../../public/demo.png" class="demo-img">
    </div>
  </div>
</template>

<script>

</script>

<style lang="scss" scoped>
  .sellers{
    background-color: #f4f4f4;
  }
  .hero {
    width: 100%;
    display: flex;
    align-items: center;
    height: 80vh;
    justify-content: flex-end;
  }

  .hero__img {
    width: 100%;
    position: absolute;
    left: -35%;
  }

  .hero__cta {
    width: 50%;
    z-index: 2;
  }

  .hero__text {
    font-size: 50px;
    line-height: 0.904;

    h1 {
      font-size: 50px;

      font-family: "Khmer MN";
    }

    h3 {
      font-size: 24.633px;
      font-family: "Helvetica Neue";

    }

    .vs-button {
      margin-right: 10px;
    }

  }


  .banner {
    display: flex;
    width: 100%;
    justify-content: center;
    margin-top: 100px;
    margin-bottom: 300px;

    .banner__card {
      width: 75%;
      border-radius: 14px;
      background-color: rgb(255, 255, 255);
      box-shadow: 2.939px 4.045px 1px 0px rgba(0, 0, 0, 0.04);

      .banner__card--inner {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        padding: 60px;

        h1 {
          width: 40%;
          font-size: 30px;
        }

        img {
          width: 8%
        }

        h3 {
          width: 40%;
          font-size: 16px;
        }
      }

    }
  }


  .about {
    .about__row {
      display: flex;
      justify-content: space-between;
      margin-top: 200px;
      margin-bottom: 200px;
      .row--left {
        width: 45%;

        .row-text--upper {
          font-size: 47px;
          font-family: "Khmer MN";
          width: 58%;
          line-height: 1.1;
          margin-left: 20%;
        }
        .row-text--lower{
          font-size: 17px;
          font-family: "Helvetica Neue";
          line-height: 1.5;
          margin-left: 20%;
          width: 58%;
        }
        .row__img{
          max-width: 100%;
        }
        .circle{
          height: 400px;
          width: auto;
          margin-left: 20%;
        }
        .buildings{
          height: 500px;
          width: auto;
        }
      }

      .row--right {
        width: 45%;

        .row-text--upper {
          font-size: 47px;
          font-family: "Khmer MN";
          width: 58%;
          line-height: 1.1;
          margin-right: 20%;
        }
        .row-text--lower{
          font-size: 17px;
          font-family: "Helvetica Neue";
          line-height: 1.5;
          margin-right: 20%;
          width: 58%;
        }
        .row__img{
          max-width: 100%;
        }
        .visualise{
          height: 450px;
          width: auto;
        }
      }
    }
  }

  .demo{

    margin-top: 100px;
    padding-bottom: 100px;
    display: flex;
    flex-direction: column;
    align-items: center;
    span{

        font-size: 25px;
        font-family: "Helvetica Neue";
        margin-bottom: 15px;
    }

      h2{
          margin-bottom: 80px;
          font-size: 60px;
          font-family: "Khmer MN";
      }

    .demo-img{
      width: 70%;
    }
    }

</style>
