from django.urls import path
from . import views

app_name = "admin_panel"

urlpatterns = [
    path("", views.home, name="home"),
    path("login/", views.login, name="login"),
    path("logout/", views.logout, name="logout"),
    path("lawyers/", views.lawyer_list, name="lawyers"),
    path("lawyers/<int:lawyer_id>/edit/", views.lawyer_edit, name="lawyer_edit"),
    path("lawyers/<int:lawyer_id>/approve/", views.approve_lawyer, name="approve_lawyer"),
    path("lawyers/<int:lawyer_id>/reject/", views.reject_lawyer, name="reject_lawyer"),
    path("content/", views.content_edit, name="content"),
    path("legacy/<slug:model_key>/", views.legacy_list, name="legacy_list"),
    path("legacy/<slug:model_key>/new/", views.legacy_edit, name="legacy_new"),
    path("legacy/<slug:model_key>/<int:object_id>/edit/", views.legacy_edit, name="legacy_edit"),
    path("legacy/<slug:model_key>/<int:object_id>/delete/", views.legacy_delete, name="legacy_delete"),
]