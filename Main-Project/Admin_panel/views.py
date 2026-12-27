from django.contrib import messages
from django.contrib.auth import authenticate, login as auth_login, logout as auth_logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404, redirect, render
from django.utils import timezone
from django.views.decorators.http import require_POST

from Web.models import Appointment, LawyerProfile, Login, SiteContent
from .models import (
    Browse_law, Client_st, Home1, Home2, Home3, Library, Profile,
    Pro_abt, Pro_serv, Team_bh, Yr_estab,
)

LEGACY_MODELS = {
    "home1": ("Featured lawyers", Home1),
    "home2": ("Homepage dossier cards", Home2),
    "home3": ("Homepage statistics", Home3),
    "client_st": ("Client stories", Client_st),
    "browse_law": ("Browse lawyer records", Browse_law),
    "yr_estab": ("Platform statistics", Yr_estab),
    "team_bh": ("Team members", Team_bh),
    "profile": ("Legacy profile records", Profile),
    "pro_abt": ("Legacy profile about records", Pro_abt),
    "pro_serv": ("Legacy profile services", Pro_serv),
    "library": ("Legal library", Library),
}


def login(request):
    if request.user.is_authenticated and request.user.is_staff:
        return redirect("admin_panel:home")
    if request.method == "POST":
        identifier = (
            request.POST.get("username") or request.POST.get("email") or ""
        ).strip()
        password = request.POST.get("password", "")
        user = authenticate(request, username=identifier, password=password)
        if user and user.is_staff:
            auth_login(request, user)
            return redirect("admin_panel:home")
        # Also allow staff to use their email address.
        by_email = User.objects.filter(email__iexact=identifier).first()
        user = authenticate(
            request, username=by_email.username if by_email else identifier, password=password
        )
        if user and user.is_staff:
            auth_login(request, user)
            return redirect("admin_panel:home")
        # The supplied project also keeps the original admin credential in
        # the legacy Login table.  Its email remains a valid admin alias.
        legacy = Login.objects.filter(email__iexact=identifier).first()
        if legacy:
            staff_user = User.objects.filter(is_staff=True, is_active=True).first()
            user = authenticate(
                request,
                username=staff_user.username if staff_user else "",
                password=password,
            )
            if user and user.is_staff:
                auth_login(request, user)
                return redirect("admin_panel:home")
        messages.error(request, "Staff credentials are invalid.")
    return render(request, "admin_panal/login.html", {"is_admin_login": True})


def logout(request):
    auth_logout(request)
    return redirect("admin_panel:login")


@login_required(login_url="/admin37/login/")
def home(request):
    if not request.user.is_staff:
        return redirect("admin_panel:login")
    pending = LawyerProfile.objects.filter(is_approved=False, is_rejected=False)
    return render(
        request,
        "web/admin_dashboard.html",
        {
            "pending": pending.select_related("user"),
            "pending_count": pending.count(),
            "lawyer_count": LawyerProfile.objects.filter(is_approved=True).count(),
            "client_count": User.objects.filter(profile__role="client").count(),
            "appointment_count": Appointment.objects.count(),
            "approved_lawyers": LawyerProfile.objects.filter(is_approved=True),
        },
    )


@login_required(login_url="/admin37/login/")
def lawyer_list(request):
    if not request.user.is_staff:
        return redirect("admin_panel:login")
    return render(
        request,
        "admin_panal/lawyer_list.html",
        {"lawyers": LawyerProfile.objects.select_related("user").all()},
    )


@login_required(login_url="/admin37/login/")
def lawyer_edit(request, lawyer_id):
    if not request.user.is_staff:
        return redirect("admin_panel:login")
    lawyer = get_object_or_404(LawyerProfile, id=lawyer_id)
    if request.method == "POST":
        for field in (
            "specialization", "city", "phone", "bar_council_number", "bio",
            "education", "languages", "practice_courts", "consultation_types",
        ):
            setattr(lawyer, field, request.POST.get(field, "").strip())
        try:
            lawyer.experience_years = max(0, int(request.POST.get("experience_years", 0)))
            lawyer.fee_from = max(0, float(request.POST.get("fee_from", 0)))
        except (TypeError, ValueError):
            messages.error(request, "Experience and fee must be numbers.")
            return redirect("admin_panel:lawyer_edit", lawyer_id=lawyer.id)
        lawyer.save()
        messages.success(request, "Lawyer profile updated.")
        return redirect("admin_panel:lawyers")
    return render(request, "admin_panal/lawyer_edit.html", {"lawyer": lawyer})


@require_POST
@login_required(login_url="/admin37/login/")
def approve_lawyer(request, lawyer_id):
    if not request.user.is_staff:
        return redirect("admin_panel:login")
    lawyer = get_object_or_404(LawyerProfile, id=lawyer_id)
    lawyer.is_approved = True
    lawyer.is_rejected = False
    lawyer.approved_at = timezone.now()
    lawyer.save(update_fields=["is_approved", "is_rejected", "approved_at", "updated_at"])
    lawyer.user.profile.is_verified = True
    lawyer.user.profile.save(update_fields=["is_verified"])
    messages.success(request, f"{lawyer.display_name} is now visible in the marketplace.")
    return redirect("admin_panel:lawyers")


@require_POST
@login_required(login_url="/admin37/login/")
def reject_lawyer(request, lawyer_id):
    if not request.user.is_staff:
        return redirect("admin_panel:login")
    lawyer = get_object_or_404(LawyerProfile, id=lawyer_id)
    lawyer.is_approved = False
    lawyer.is_rejected = True
    lawyer.save(update_fields=["is_approved", "is_rejected", "updated_at"])
    lawyer.user.profile.is_verified = False
    lawyer.user.profile.save(update_fields=["is_verified"])
    messages.info(request, f"{lawyer.display_name}'s application was rejected.")
    return redirect("admin_panel:lawyers")


@login_required(login_url="/admin37/login/")
def content_edit(request):
    if not request.user.is_staff:
        return redirect("admin_panel:login")
    content, _ = SiteContent.objects.get_or_create(key="profile")
    if request.method == "POST":
        content.profile_heading = request.POST.get("profile_heading", "").strip()
        content.profile_subheading = request.POST.get("profile_subheading", "").strip()
        content.profile_notice = request.POST.get("profile_notice", "").strip()
        content.save()
        messages.success(request, "Public lawyer profile page copy updated.")
    return render(request, "admin_panal/content_edit.html", {"content": content})


def _staff_or_login(request):
    return request.user.is_authenticated and request.user.is_staff


@login_required(login_url="/admin37/login/")
def legacy_list(request, model_key):
    if not _staff_or_login(request):
        return redirect("admin_panel:login")
    label, model = LEGACY_MODELS.get(model_key, (None, None))
    if model is None:
        return redirect("admin_panel:home")
    fields = [field for field in model._meta.fields if field.name != "id"]
    rows = [
        {"object": obj, "cells": [(field.verbose_name, getattr(obj, field.name)) for field in fields]}
        for obj in model.objects.all()
    ]
    return render(
        request,
        "admin_panal/legacy_list.html",
        {"model_key": model_key, "label": label, "rows": rows},
    )


@login_required(login_url="/admin37/login/")
def legacy_edit(request, model_key, object_id=None):
    if not _staff_or_login(request):
        return redirect("admin_panel:login")
    label, model = LEGACY_MODELS.get(model_key, (None, None))
    if model is None:
        return redirect("admin_panel:home")
    obj = get_object_or_404(model, id=object_id) if object_id else model()
    fields = [field for field in model._meta.fields if field.name != "id"]
    if request.method == "POST":
        for field in fields:
            setattr(obj, field.name, request.POST.get(field.name, "").strip())
        obj.save()
        messages.success(request, f"{label} record saved.")
        return redirect("admin_panel:legacy_list", model_key=model_key)
    form_fields = [
        {"name": field.name, "label": field.verbose_name, "value": getattr(obj, field.name, "")}
        for field in fields
    ]
    return render(
        request,
        "admin_panal/legacy_edit.html",
        {"model_key": model_key, "label": label, "object": obj, "fields": form_fields},
    )


@require_POST
@login_required(login_url="/admin37/login/")
def legacy_delete(request, model_key, object_id):
    if not _staff_or_login(request):
        return redirect("admin_panel:login")
    _, model = LEGACY_MODELS.get(model_key, (None, None))
    if model is not None:
        get_object_or_404(model, id=object_id).delete()
        messages.success(request, "Website content record deleted.")
    return redirect("admin_panel:legacy_list", model_key=model_key)


# Legacy links from the original panel now point to the working admin surfaces.
def home_edit(request):
    return redirect("admin_panel:content")


def home_list(request):
    return redirect("admin_panel:home")


def home_edit_save(request):
    return redirect("admin_panel:content")


def rate_edit(request):
    return redirect("admin_panel:content")


def rate_list(request):
    return redirect("admin_panel:home")


def rate_edit_save(request):
    return redirect("admin_panel:content")


def veri_edit(request):
    return redirect("admin_panel:home")


def veri_list(request):
    return redirect("admin_panel:lawyers")


def veri_edit_save(request):
    return redirect("admin_panel:home")


def client_edit(request):
    return redirect("admin_panel:home")


def client_list(request):
    return redirect("admin_panel:home")


def client_edit_save(request):
    return redirect("admin_panel:home")


def lawyer_edit_save(request):
    return redirect("admin_panel:lawyers")


def about_edit(request):
    return redirect("admin_panel:content")


def about_list(request):
    return redirect("admin_panel:content")


def about_edit_save(request):
    return redirect("admin_panel:content")


def team_edit(request):
    return redirect("admin_panel:content")


def team_list(request):
    return redirect("admin_panel:content")


def team_edit_save(request):
    return redirect("admin_panel:content")


def profile_edit(request):
    return redirect("admin_panel:content")


def profile_list(request):
    return redirect("admin_panel:lawyers")


def profile_edit_save(request):
    return redirect("admin_panel:content")


def lib_edit(request):
    return redirect("admin_panel:content")


def lib_list(request):
    return redirect("admin_panel:content")


def lib_edit_save(request):
    return redirect("admin_panel:content")