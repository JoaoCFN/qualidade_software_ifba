export class UserValidator {
	validate(user) {
		const { name, email } = user;

		if (!name || !email) {
			throw new Error('Dados do usuário inválidos');
		}
	}
}