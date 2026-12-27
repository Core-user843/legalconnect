from django.contrib import admin
from Web.models import (
    Appointment, ClientProfile, LawyerProfile, LawyerService, Message, Payment,
    SiteContent,
)

for model in (
    LawyerProfile, LawyerService, ClientProfile, Appointment, Payment, Message, SiteContent
):
    try:
        admin.site.register(model)
    except admin.sites.AlreadyRegistered:
        pass