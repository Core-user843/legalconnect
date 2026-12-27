from django.urls import path
from . import views

app_name = "web"

urlpatterns = [
    path("", views.home, name="home"),
    path("about/", views.about, name="about"),
    path("browse/", views.browse, name="browse"),
    path("profile/", views.profile, name="profile"),
    path("lawyers/<int:lawyer_id>/", views.lawyer_profile, name="lawyer_profile"),
    path("lawyers/<int:lawyer_id>/book/", views.book_appointment, name="book_appointment"),
    path("docs/", views.docs, name="docs"),
]