from wallet import Wallet

import pytest

def test_wallet_init_with_zero():
	wallet = Wallet()

	assert wallet.get_total() == 0

def test_add_money():
	wallet = Wallet()

	wallet.add_money(20)

	assert wallet.get_total() == 20

def test_acumulate_money():
	wallet = Wallet()

	wallet.add_money(20)
	wallet.add_money(30)

	assert wallet.get_total() == 50

def test_handle_negative_values():
	wallet = Wallet()

	with pytest.raises(ValueError):
		wallet.add_money(-25)