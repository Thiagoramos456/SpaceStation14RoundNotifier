export default interface Server {
  address: string;
  statusData: {
		map: string;
		tags: string[];
		preset: string;
		name: string;
		round_id: number;
		run_level: number;
		panic_bunker: boolean;
		soft_max_players: number;
		players: number;
	};
}
