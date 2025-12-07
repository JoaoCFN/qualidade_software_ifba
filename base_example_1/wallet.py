class Wallet:
	def __init__(self):
		self.total = 0
	
	def get_total(self):
		return self.total

	def add_money(self, value):
		if value < 0:
			raise ValueError('Valor inválido')

		self.total += value