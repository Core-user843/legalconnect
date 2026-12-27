from django.contrib.auth import get_user_model
from django.db import migrations


LAWYERS = [
    ("Arvind Deshmukh", "Corporate Law", "Mumbai", 14, "4.9", "2500", "Video, In person"),
    ("Radhika Kulkarni", "Family Law", "Pune", 9, "4.8", "1200", "Chat, Video"),
    ("Sana Patel", "Cyber Law", "Remote / Online", 6, "4.9", "1800", "Video, Audio"),
    ("Vikram Joshi", "Criminal Law", "Delhi", 21, "4.7", "3000", "In person"),
    ("Meenal Naik", "Property Law", "Bengaluru", 11, "4.8", "2000", "Video, Chat"),
    ("Rahul Shetty", "Tax Law", "Mumbai", 8, "4.6", "1600", "Audio, Chat"),
    ("Pooja Kapoor", "Consumer Law", "Delhi", 5, "4.7", "900", "Chat"),
    ("Imran Hussain", "Immigration Law", "Remote / Online", 13, "4.9", "2800", "Video, In person"),
]


def seed_original_lawyers(apps, schema_editor):
    User = get_user_model()
    UserProfile = apps.get_model("accounts", "UserProfile")
    LawyerProfile = apps.get_model("Web", "LawyerProfile")
    LawyerService = apps.get_model("Web", "LawyerService")

    for name, specialization, city, experience, rating, fee, consultation_types in LAWYERS:
        email = name.lower().replace(" ", ".") + "@legalconnect.example"
        username = email.split("@")[0].replace(".", "_")
        user, _ = User.objects.get_or_create(
            email=email,
            defaults={"username": username, "first_name": name},
        )
        if not user.has_usable_password():
            pass
        else:
            user.set_unusable_password()
            user.save(update_fields=["password"])
        profile, _ = UserProfile.objects.get_or_create(
            user_id=user.id,
            defaults={
                "role": "lawyer",
                "is_verified": True,
                "city": city,
            },
        )
        if profile.role != "lawyer":
            continue
        lawyer, _ = LawyerProfile.objects.get_or_create(
            user_id=user.id,
            defaults={
                "specialization": specialization,
                "city": city,
                "experience_years": experience,
                "rating": rating,
                "fee_from": fee,
                "consultation_types": consultation_types,
                "bio": f"{name} is an approved LegalConnect advocate available for {specialization.lower()} consultations.",
                "is_approved": True,
            },
        )
        LawyerService.objects.get_or_create(
            lawyer_id=lawyer.id,
            name="Initial legal consultation",
            defaults={
                "description": f"A focused first conversation about your {specialization.lower()} matter.",
                "fee": fee,
                "duration_minutes": 45,
            },
        )


class Migration(migrations.Migration):
    dependencies = [("Web", "0003_migrate_legacy_profiles")]
    operations = [migrations.RunPython(seed_original_lawyers, migrations.RunPython.noop)]