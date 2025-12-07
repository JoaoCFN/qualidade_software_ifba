import DbConnection from "../DbConnection";

export class UserRepository {
	constructor() {
		this.dbConnection = new DbConnection();
	}

	save(user) {
		const result = this.dbConnection.save(user);

		return result;
	}
}