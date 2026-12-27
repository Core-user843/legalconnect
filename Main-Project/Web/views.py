from datetime import date

from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.db.models import Q
from django.shortcuts import get_object_or_404, redirect, render
from django.utils import timezone
from django.views.decorators.http import require_POST

from Admin_panel.models import Client_st, Home2, Home3, Library, Team_bh, Yr_estab
from .models import (
    Appointment,
    LawyerProfile,
    LawyerService,
    Payment,
    SiteContent,
)


def home(request):
    lawyers = LawyerProfile.objects.filter(is_approved=True).select_related("user")[:6]
    specialization_choices = (
        LawyerProfile.objects.filter(is_approved=True)
        .values_list("specialization", flat=True)
        .distinct()
    )
    try:
        stats = Home3.objects.latest("id")
    except Home3.DoesNotExist:
        stats = type("Stats", (), {
            "no_law": LawyerProfile.objects.filter(is_approved=True).count(),
            "no_coun": Appointment.objects.count(),
            "no_spec": LawyerProfile.objects.filter(is_approved=True)
            .values("specialization").distinct().count(),
            "no_satis": "98",
        })()
    return render(
        request,
        "web/home.html",
        {
            "active": "home",
            "lawyers": lawyers,
            "lawyer_details": Home2.objects.all(),
            "data": Client_st.objects.all()[:3],
            "stats": stats,
            "specialization_choices": specialization_choices,
        },
    )


def about(request):
    return render(
        request,
        "web/about.html",
        {
            "active": "about",
            "datat": Team_bh.objects.all(),
            "datayr": Yr_estab.objects.order_by("-id").first(),
        },
    )


def browse(request):
    lawyers = LawyerProfile.objects.filter(is_approved=True).select_related("user")
    query = request.GET.get("q", "").strip()
    specialization = request.GET.get("specialization", "").strip()
    city = request.GET.get("city", "").strip()
    if query:
        lawyers = lawyers.filter(
            Q(specialization__icontains=query)
            | Q(city__icontains=query)
            | Q(user__first_name__icontains=query)
        )
    if specialization:
        lawyers = lawyers.filter(specialization__icontains=specialization)
    if city:
        lawyers = lawyers.filter(city__icontains=city)
    return render(
        request,
        "web/browse.html",
        {
            "active": "browse",
            "lawyers": lawyers,
            "query": query,
            "specialization": specialization,
            "city": city,
            "specialization_choices": LawyerProfile.objects.filter(
                is_approved=True
            ).values_list("specialization", flat=True).distinct(),
        },
    )


def lawyer_profile(request, lawyer_id):
    lawyer = get_object_or_404(
        LawyerProfile.objects.select_related("user"),
        id=lawyer_id,
        is_approved=True,
    )
    services = lawyer.service_list.filter(is_active=True)
    if not services.exists():
        LawyerService.objects.create(
            lawyer=lawyer,
            name="Initial legal consultation",
            description="A focused first conversation about your matter.",
            fee=lawyer.fee_from,
        )
        services = lawyer.service_list.filter(is_active=True)
    content, _ = SiteContent.objects.get_or_create(key="profile")
    return render(
        request,
        "web/profile.html",
        {
            "active": "profile",
            "lawyer": lawyer,
            "services": services,
            "content": content,
            "today": date.today().isoformat(),
        },
    )


def profile(request):
    first = LawyerProfile.objects.filter(is_approved=True).order_by("id").first()
    return redirect("web:lawyer_profile", lawyer_id=first.id) if first else redirect("web:browse")


def docs(request):
    return render(
        request, "web/docs.html", {"active": "docs", "data": Library.objects.all()}
    )


@login_required
@require_POST
def book_appointment(request, lawyer_id):
    if not hasattr(request.user, "profile") or request.user.profile.role != "client":
        messages.error(request, "Only registered client accounts can book appointments.")
        return redirect("accounts:login")
    lawyer = get_object_or_404(LawyerProfile, id=lawyer_id, is_approved=True)
    service = get_object_or_404(
        LawyerService, id=request.POST.get("service_id"), lawyer=lawyer, is_active=True
    )
    try:
        appointment_date = date.fromisoformat(request.POST.get("appointment_date", ""))
        from datetime import time
        appointment_time = time.fromisoformat(request.POST.get("appointment_time", ""))
    except (TypeError, ValueError):
        messages.error(request, "Choose a valid consultation date and time.")
        return redirect("web:lawyer_profile", lawyer_id=lawyer.id)
    if appointment_date < date.today():
        messages.error(request, "Choose a future date for your consultation.")
        return redirect("web:lawyer_profile", lawyer_id=lawyer.id)
    appointment = Appointment.objects.create(
        client=request.user,
        lawyer=lawyer,
        service=service,
        service_name=service.name,
        appointment_date=appointment_date,
        appointment_time=appointment_time,
        consultation_type=request.POST.get("consultation_type", "video"),
        matter=request.POST.get("matter", "").strip(),
        fee=service.fee,
    )
    Payment.objects.create(appointment=appointment, amount=service.fee)
    messages.success(
        request,
        "Appointment request sent. The lawyer will review it from their dashboard.",
    )
    return redirect("client:dashboard")