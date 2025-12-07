class DbConnection {
	save(user) {
		console.log("Saving user in database");

		return {
			id: 1,
			...user
		}
	}
}

export default DbConnection;