class UserService {
	constructor (userValidator, userRepository, notifier) {
		this.userValidator = userValidator;
		this.userRepository = userRepository;
		this.notifier = notifier;
	}

	createUser(user) {
		this.userValidator.validate(user);

		const result = this.userRepository.save(user);

		this.notifier.notify('Seja bem vindo usuário!')

		return result;
	}
}

export default UserService;
