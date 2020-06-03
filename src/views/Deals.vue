<template>
	<div>
		<div class="flex flex-wrap justify-between">
			<condos-card-big></condos-card-big>
			<condos-card :unit="item"v-for="item in deals"></condos-card>
		</div>
	</div>
</template>

<style lang="scss">
	app{
		background-color: #FFFFFF !important;
	}
	body{
		background-color: #FFFFFF !important;
	}
	.tab-nav a{
		margin-right: 3.7rem;
		color: #707070;
	}
	.tab-nav a:hover{
		color: #fbbf81;
	}
	.sort span{
		margin-left: 1rem;
	}

		.sort{
			margin-right: 1.5%;
		}
		.view-all{
			margin-right: 1.5%;
		}

	.section-header{
		font-size: 30px;
	}
	.tab-nav .last{
		margin-right: 0;
	}
	@media(max-width: 600px){
		.tab-nav a{
			margin-right: 1.5rem;
		}
	}
	@media(max-width:767px){
		.sort {
			width: 100%;
		}
	}
</style>

<script>
	import HNavMenu from '@/layouts/components/horizontal-nav-menu/HorizontalNavMenu.vue';
	import CondosCard from '../layouts/components/CondosCard.vue';
	import CondosCardBig from '../layouts/components/CondosCardBig.vue';
	import { API, graphqlOperation } from 'aws-amplify'
	import {listDeals} from "../graphql/custom-queries";
	export default{
		data(){
			return {
				items: [1,2,3,4,5,6],
				favorites: [1,2,3,4],
				myDeals: [1,2,3,4],
				deals: [],
				collapseDeals: true,
				activeItem: true,
				collapseFav: true,
				activeSort: 1,
				buildingName: 'Downtown Brickell',
				favBuilding: 'Boulevard Royale',
				myBuildings: 'Sunny Hills',
			}
		},
		methods: {
			async listDeals(){
				this.deals = await API.graphql(graphqlOperation(listDeals, {limit: 1000, filter: {or: [{privacy: {eq: "Public"}},{privacy: {eq: "Private"}}]}}));
				this.deals = this.deals.data.listDeals.items
				console.log(this.deals[0])
				console.log(12)
			}
		},
		created() {
			this.listDeals();
		},
		components: {
			HNavMenu, CondosCard, CondosCardBig,
		}
	}
</script>
