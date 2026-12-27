from django.conf import settings
from django.db import models


class Login(models.Model):
    """Legacy table kept so existing project data remains importable."""

    email = models.CharField(max_length=100)
    password = models.CharField(max_length=100)


class LawyerProfile(models.Model):
    """The public, admin-approved profile shown in the marketplace."""

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="lawyer_profile",
    )
    specialization = models.CharField(max_length=120)
    city = models.CharField(max_length=120, blank=True)
    phone = models.CharField(max_length=30, blank=True)
    bar_council_number = models.CharField(max_length=120)
    experience_years = models.PositiveIntegerField(default=0)
    bio = models.TextField(blank=True)
    education = models.CharField(max_length=255, blank=True)
    languages = models.CharField(max_length=255, blank=True)
    practice_courts = models.CharField(max_length=255, blank=True)
    consultation_types = models.CharField(
        max_length=255, default="Video, Audio, Chat, In-person"
    )
    fee_from = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=0)
    is_approved = models.BooleanField(default=False)
    is_rejected = models.BooleanField(default=False)
    approved_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ("-is_approved", "-created_at")

    def __str__(self):
        return f"{self.display_name} — {self.specialization}"

    @property
    def display_name(self):
        return self.user.get_full_name() or self.user.username

    @property
    def initials(self):
        parts = self.display_name.split()
        return "".join(part[0] for part in parts[:2]).upper()

    @property
    def services(self):
        return self.service_list.filter(is_active=True)


class LawyerService(models.Model):
    lawyer = models.ForeignKey(
        LawyerProfile, on_delete=models.CASCADE, related_name="service_list"
    )
    name = models.CharField(max_length=160)
    description = models.TextField(blank=True)
    fee = models.DecimalField(max_digits=10, decimal_places=2)
    duration_minutes = models.PositiveIntegerField(default=45)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} — {self.lawyer.display_name}"


class ClientProfile(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="client_profile",
    )
    phone = models.CharField(max_length=30, blank=True)
    city = models.CharField(max_length=120, blank=True)
    address = models.TextField(blank=True)

    def __str__(self):
        return self.user.get_full_name() or self.user.username


class Appointment(models.Model):
    STATUS_CHOICES = (
        ("pending", "Pending"),
        ("confirmed", "Confirmed"),
        ("declined", "Declined"),
        ("cancelled", "Cancelled"),
        ("completed", "Completed"),
    )
    TYPE_CHOICES = (
        ("video", "Video call"),
        ("audio", "Audio call"),
        ("chat", "Chat"),
        ("in_person", "In person"),
    )
    client = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="client_appointments",
    )
    lawyer = models.ForeignKey(
        LawyerProfile,
        on_delete=models.CASCADE,
        related_name="appointments",
    )
    service = models.ForeignKey(
        LawyerService,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="appointments",
    )
    service_name = models.CharField(max_length=160)
    appointment_date = models.DateField()
    appointment_time = models.TimeField()
    consultation_type = models.CharField(
        max_length=20, choices=TYPE_CHOICES, default="video"
    )
    matter = models.TextField()
    fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    status = models.CharField(
        max_length=20, choices=STATUS_CHOICES, default="pending"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ("appointment_date", "appointment_time")

    def __str__(self):
        return f"{self.service_name} with {self.lawyer.display_name}"


class Payment(models.Model):
    STATUS_CHOICES = (
        ("pending", "Pending"),
        ("paid", "Paid"),
        ("failed", "Failed"),
        ("refunded", "Refunded"),
    )
    appointment = models.OneToOneField(
        Appointment, on_delete=models.CASCADE, related_name="payment"
    )
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(
        max_length=20, choices=STATUS_CHOICES, default="pending"
    )
    transaction_id = models.CharField(max_length=80, blank=True)
    paid_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.appointment_id} — {self.status}"


class Message(models.Model):
    appointment = models.ForeignKey(
        Appointment, on_delete=models.CASCADE, related_name="messages"
    )
    sender = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="sent_legal_messages",
    )
    body = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ("created_at",)


class SiteContent(models.Model):
    """Editable copy used by the public profile page."""

    key = models.CharField(max_length=80, unique=True)
    profile_heading = models.CharField(
        max_length=200, default="Meet your legal advocate"
    )
    profile_subheading = models.TextField(
        default="Compare verified experience, services, and transparent fees before you book."
    )
    profile_notice = models.TextField(
        default="All lawyer profiles are reviewed by the LegalConnect admin team."
    )
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.key