from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, redirect, render
from django.utils import timezone
from django.views.decorators.http import require_POST

from Web.models import Appointment, ClientProfile, Message, Payment


def _is_client(user):
    return user.is_authenticated and hasattr(user, "profile") and user.profile.role == "client"


@login_required(login_url="/accounts/login/")
def dashboard(request):
    if not _is_client(request.user):
        return redirect("web:home")
    client, _ = ClientProfile.objects.get_or_create(
        user=request.user,
        defaults={
            "phone": request.user.profile.phone,
            "city": request.user.profile.city,
        },
    )
    appointments = (
        Appointment.objects.filter(client=request.user)
        .select_related("lawyer__user", "service")
        .prefetch_related("messages__sender")
    )
    return render(
        request,
        "clients/dashboard.html",
        {"client": client, "appointments": appointments},
    )


@login_required(login_url="/accounts/login/")
@require_POST
def update_profile(request):
    if not _is_client(request.user):
        return redirect("web:home")
    client, _ = ClientProfile.objects.get_or_create(user=request.user)
    request.user.first_name = request.POST.get("full_name", "").strip()
    request.user.save(update_fields=["first_name"])
    client.phone = request.POST.get("phone", "").strip()
    client.city = request.POST.get("city", "").strip()
    client.address = request.POST.get("address", "").strip()
    client.save()
    request.user.profile.phone = client.phone
    request.user.profile.city = client.city
    request.user.profile.save(update_fields=["phone", "city"])
    messages.success(request, "Your profile was updated.")
    return redirect("client:dashboard")


@login_required(login_url="/accounts/login/")
@require_POST
def pay_appointment(request, appointment_id):
    if not _is_client(request.user):
        return redirect("web:home")
    appointment = get_object_or_404(
        Appointment, id=appointment_id, client=request.user, status="confirmed"
    )
    payment, _ = Payment.objects.get_or_create(
        appointment=appointment, defaults={"amount": appointment.fee}
    )
    payment.status = "paid"
    payment.transaction_id = f"DEMO-{appointment.id}-{timezone.now():%Y%m%d%H%M%S}"
    payment.paid_at = timezone.now()
    payment.save()
    messages.success(request, "Payment recorded successfully. This demo payment is ready for a real gateway integration.")
    return redirect("client:dashboard")


@login_required(login_url="/accounts/login/")
@require_POST
def send_message(request, appointment_id):
    if not _is_client(request.user):
        return redirect("web:home")
    appointment = get_object_or_404(Appointment, id=appointment_id, client=request.user)
    body = request.POST.get("body", "").strip()
    if body:
        Message.objects.create(appointment=appointment, sender=request.user, body=body)
    return redirect("client:dashboard")


@login_required(login_url="/accounts/login/")
@require_POST
def cancel_appointment(request, appointment_id):
    if not _is_client(request.user):
        return redirect("web:home")
    appointment = get_object_or_404(
        Appointment, id=appointment_id, client=request.user
    )
    if appointment.status in {"pending", "confirmed"}:
        appointment.status = "cancelled"
        appointment.save(update_fields=["status", "updated_at"])
        messages.info(request, "Appointment cancelled.")
    return redirect("client:dashboard")