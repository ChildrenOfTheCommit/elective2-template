from django.db import models


class Note(models.Model):
	id = models.AutoField(primary_key=True)
	title = models.CharField(max_length=200, blank=True, null=True)
	content = models.TextField()
	create_date = models.DateTimeField(auto_now_add=True)
	is_deleted = models.BooleanField(default=False)

	def __str__(self):
		return self.title