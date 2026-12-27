from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, redirect, render
from django.views.decorators.http import require_POST

from Web.models import Appointment, LawyerProfile, LawyerService, Message


def _lawyer(user):
    if not user.is_authenticated or not hasattr(user, "profile") or user.profile.role != "lawyer":
        return None
    return LawyerProfile.objects.filter(user=user, is_approved=True).first()


@login_required(login_url="/accounts/login/")
def dashboard(request):
    lawyer = _lawyer(request.user)
    if not lawyer:
        messages.warning(request, "Your approved lawyer dashboard is not available yet.")
        return redirect("accounts:login")
    appointments = (
        Appointment.objects.filter(lawyer=lawyer)
        .select_related("client", "service")
        .prefetch_related("messages__sender")
    )
    return render(
        request,
        "lawyer/dashboard.html",
        {
            "lawyer": lawyer,
            "requests": appointments.filter(status="pending"),
            "appointments": appointments.exclude(status="pending"),
            "services": lawyer.service_list.all(),
        },
    )


def login(request):
    return redirect("accounts:login")


def login_check(request):
    return redirect("accounts:login")


def logout(request):
    return redirect("accounts:logout")


@login_required(login_url="/accounts/login/")
@require_POST
def update_profile(request):
    lawyer = _lawyer(request.user)
    if not lawyer:
        return redirect("accounts:login")
    lawyer.specialization = request.POST.get("specialization", "").strip()
    lawyer.city = request.POST.get("city", "").strip()
    lawyer.phone = request.POST.get("phone", "").strip()
    lawyer.bio = request.POST.get("bio", "").strip()
    lawyer.education = request.POST.get("education", "").strip()
    lawyer.languages = request.POST.get("languages", "").strip()
    lawyer.practice_courts = request.POST.get("practice_courts", "").strip()
    lawyer.consultation_types = request.POST.get("consultation_types", "").strip()
    try:
        lawyer.experience_years = max(0, int(request.POST.get("experience_years", 0)))
        lawyer.fee_from = max(0, float(request.POST.get("fee_from", 0)))
    except (TypeError, ValueError):
        messages.error(request, "Experience and starting fee must be numbers.")
        return redirect("lawyer:dashboard")
    lawyer.save()
    request.user.profile.phone = lawyer.phone
    request.user.profile.city = lawyer.city
    request.user.profile.save(update_fields=["phone", "city"])
    messages.success(request, "Your public lawyer profile was updated.")
    return redirect("lawyer:dashboard")


@login_required(login_url="/accounts/login/")
@require_POST
def add_service(request):
    lawyer = _lawyer(request.user)
    if not lawyer:
        return redirect("accounts:login")
    try:
        fee = max(0, float(request.POST.get("fee", 0)))
        duration = max(1, int(request.POST.get("duration_minutes", 45)))
    except (TypeError, ValueError):
        messages.error(request, "Fee and duration must be valid numbers.")
        return redirect("lawyer:dashboard")
    LawyerService.objects.create(
        lawyer=lawyer,
        name=request.POST.get("name", "").strip(),
        description=request.POST.get("description", "").strip(),
        fee=fee,
        duration_minutes=duration,
    )
    messages.success(request, "Service published.")
    return redirect("lawyer:dashboard")


@login_required(login_url="/accounts/login/")
@require_POST
def update_appointment(request, appointment_id):
    lawyer = _lawyer(request.user)
    if not lawyer:
        return redirect("accounts:login")
    appointment = get_object_or_404(Appointment, id=appointment_id, lawyer=lawyer)
    action = request.POST.get("action")
    if action == "accept" and appointment.status == "pending":
        appointment.status = "confirmed"
        messages.success(request, "Appointment accepted. The client can now pay.")
    elif action == "decline" and appointment.status == "pending":
        appointment.status = "declined"
        messages.info(request, "Appointment declined.")
    elif action == "complete" and appointment.status == "confirmed":
        appointment.status = "completed"
        messages.success(request, "Appointment marked complete.")
    appointment.save(update_fields=["status", "updated_at"])
    return redirect("lawyer:dashboard")


@login_required(login_url="/accounts/login/")
@require_POST
def send_message(request, appointment_id):
    lawyer = _lawyer(request.user)
    if not lawyer:
        return redirect("accounts:login")
    appointment = get_object_or_404(Appointment, id=appointment_id, lawyer=lawyer)
    body = request.POST.get("body", "").strip()
    if body:
        Message.objects.create(appointment=appointment, sender=request.user, body=body)
    return redirect("lawyer:dashboard")