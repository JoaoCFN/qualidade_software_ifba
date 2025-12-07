import { jest } from '@jest/globals';

import UserService from "../UserService";

const mockUserValidator = { validate: jest.fn() };
const mockUserRepository = { save: jest.fn().mockReturnValue({ id: 1, name: 'Fernanda', email: 'fernanda@teste.com' }) };
const mockNotifier = { notify: jest.fn() };

describe('UserService', () => {
	describe('createUser', () => {
		test('should create user correctly', () => {
			const userService = new UserService(mockUserValidator, mockUserRepository, mockNotifier);

			const user = { name: 'fernanda', email: 'fernanda@teste.com' };

			const result = userService.createUser(user);

			expect(mockUserValidator.validate).toHaveBeenCalledWith(user);
			expect(mockUserRepository.save).toHaveBeenCalledWith(user);
			expect(mockNotifier.notify).toHaveBeenCalledWith('Seja bem vindo usuário!');

			expect(result.id).toBe(1);
		});
	});
});