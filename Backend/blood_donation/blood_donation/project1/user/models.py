from django.db import models

# Create your models here.
class Patient(models.Model):

    patient_name=models.CharField(max_length=255)
    age=models.IntegerField()
    blood_group=models.CharField(max_length=10)
    status=models.CharField(max_length=50)
    appointment_date=models.DateField()
    symptoms= models.CharField(max_length=255)
    donor_name=models.CharField(max_length=255)
    donor_contact=models.CharField(max_length=15)
      