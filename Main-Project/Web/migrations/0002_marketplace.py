from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):
    dependencies = [
        ("Web", "0001_initial"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.CreateModel(
            name="ClientProfile",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("phone", models.CharField(blank=True, max_length=30)),
                ("city", models.CharField(blank=True, max_length=120)),
                ("address", models.TextField(blank=True)),
                ("user", models.OneToOneField(on_delete=django.db.models.deletion.CASCADE, related_name="client_profile", to=settings.AUTH_USER_MODEL)),
            ],
        ),
        migrations.CreateModel(
            name="LawyerProfile",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("specialization", models.CharField(max_length=120)),
                ("city", models.CharField(blank=True, max_length=120)),
                ("phone", models.CharField(blank=True, max_length=30)),
                ("bar_council_number", models.CharField(max_length=120)),
                ("experience_years", models.PositiveIntegerField(default=0)),
                ("bio", models.TextField(blank=True)),
                ("education", models.CharField(blank=True, max_length=255)),
                ("languages", models.CharField(blank=True, max_length=255)),
                ("practice_courts", models.CharField(blank=True, max_length=255)),
                ("consultation_types", models.CharField(default="Video, Audio, Chat, In-person", max_length=255)),
                ("fee_from", models.DecimalField(decimal_places=2, default=0, max_digits=10)),
                ("rating", models.DecimalField(decimal_places=1, default=0, max_digits=3)),
                ("is_approved", models.BooleanField(default=False)),
                ("is_rejected", models.BooleanField(default=False)),
                ("approved_at", models.DateTimeField(blank=True, null=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                ("user", models.OneToOneField(on_delete=django.db.models.deletion.CASCADE, related_name="lawyer_profile", to=settings.AUTH_USER_MODEL)),
            ],
            options={"ordering": ("-is_approved", "-created_at")},
        ),
        migrations.CreateModel(
            name="SiteContent",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("key", models.CharField(max_length=80, unique=True)),
                ("profile_heading", models.CharField(default="Meet your legal advocate", max_length=200)),
                ("profile_subheading", models.TextField(default="Compare verified experience, services, and transparent fees before you book.")),
                ("profile_notice", models.TextField(default="All lawyer profiles are reviewed by the LegalConnect admin team.")),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
        ),
        migrations.CreateModel(
            name="LawyerService",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=160)),
                ("description", models.TextField(blank=True)),
                ("fee", models.DecimalField(decimal_places=2, max_digits=10)),
                ("duration_minutes", models.PositiveIntegerField(default=45)),
                ("is_active", models.BooleanField(default=True)),
                ("lawyer", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="service_list", to="Web.lawyerprofile")),
            ],
        ),
        migrations.CreateModel(
            name="Appointment",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("service_name", models.CharField(max_length=160)),
                ("appointment_date", models.DateField()),
                ("appointment_time", models.TimeField()),
                ("consultation_type", models.CharField(choices=[("video", "Video call"), ("audio", "Audio call"), ("chat", "Chat"), ("in_person", "In person")], default="video", max_length=20)),
                ("matter", models.TextField()),
                ("fee", models.DecimalField(decimal_places=2, default=0, max_digits=10)),
                ("status", models.CharField(choices=[("pending", "Pending"), ("confirmed", "Confirmed"), ("declined", "Declined"), ("cancelled", "Cancelled"), ("completed", "Completed")], default="pending", max_length=20)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                ("client", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="client_appointments", to=settings.AUTH_USER_MODEL)),
                ("lawyer", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="appointments", to="Web.lawyerprofile")),
                ("service", models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.SET_NULL, related_name="appointments", to="Web.lawyerservice")),
            ],
            options={"ordering": ("appointment_date", "appointment_time")},
        ),
        migrations.CreateModel(
            name="Payment",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("amount", models.DecimalField(decimal_places=2, max_digits=10)),
                ("status", models.CharField(choices=[("pending", "Pending"), ("paid", "Paid"), ("failed", "Failed"), ("refunded", "Refunded")], default="pending", max_length=20)),
                ("transaction_id", models.CharField(blank=True, max_length=80)),
                ("paid_at", models.DateTimeField(blank=True, null=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("appointment", models.OneToOneField(on_delete=django.db.models.deletion.CASCADE, related_name="payment", to="Web.appointment")),
            ],
        ),
        migrations.CreateModel(
            name="Message",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("body", models.TextField()),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("is_read", models.BooleanField(default=False)),
                ("appointment", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="messages", to="Web.appointment")),
                ("sender", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="sent_legal_messages", to=settings.AUTH_USER_MODEL)),
            ],
            options={"ordering": ("created_at",)},
        ),
    ]