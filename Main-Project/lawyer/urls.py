from django.urls import path
from . import views

app_name = "lawyer"

urlpatterns = [
    path("", views.dashboard, name="dashboard"),
    path("login/", views.login, name="login"),
    path("login_check/", views.login_check, name="login_check"),
    path("logout/", views.logout, name="logout"),
    path("profile/save/", views.update_profile, name="update_profile"),
    path("services/add/", views.add_service, name="add_service"),
    path("appointments/<int:appointment_id>/status/", views.update_appointment, name="update_appointment"),
    path("appointments/<int:appointment_id>/message/", views.send_message, name="send_message"),
]