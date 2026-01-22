from django.db import models

class Employee(models.Model):
    name = models.CharField(max_length=100)
    companyname = models.CharField(max_length=100)
    department = models.CharField(max_length=100)
    yearsofexperience = models.IntegerField()
    position = models.TextField(blank=True)

    def __str__(self):
        return self.name
