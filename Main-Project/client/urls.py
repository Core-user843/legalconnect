from django.urls import path
from . import views

app_name = 'client'

urlpatterns = [
    path("dashboard/", views.dashboard, name="dashboard"),
    path("profile/save/", views.update_profile, name="update_profile"),
    path("appointments/<int:appointment_id>/pay/", views.pay_appointment, name="pay_appointment"),
    path("appointments/<int:appointment_id>/message/", views.send_message, name="send_message"),
    path("appointments/<int:appointment_id>/cancel/", views.cancel_appointment, name="cancel_appointment"),
]