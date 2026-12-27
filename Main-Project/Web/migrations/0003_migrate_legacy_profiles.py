from django.db import migrations


def copy_legacy_profiles(apps, schema_editor):
    UserProfile = apps.get_model("accounts", "UserProfile")
    LawyerProfile = apps.get_model("Web", "LawyerProfile")
    ClientProfile = apps.get_model("Web", "ClientProfile")
    for profile in UserProfile.objects.select_related("user").all():
        if profile.role == "lawyer":
            LawyerProfile.objects.get_or_create(
                user_id=profile.user_id,
                defaults={
                    "specialization": "General legal practice",
                    "city": profile.city or "",
                    "phone": profile.phone or "",
                    "bar_council_number": profile.bar_council_number or "Pending",
                    "is_approved": profile.is_verified,
                },
            )
        elif profile.role == "client":
            ClientProfile.objects.get_or_create(
                user_id=profile.user_id,
                defaults={"city": profile.city or "", "phone": profile.phone or ""},
            )


class Migration(migrations.Migration):
    dependencies = [
        ("Web", "0002_marketplace"),
        ("accounts", "0002_userprofile_contact"),
    ]

    operations = [migrations.RunPython(copy_legacy_profiles, migrations.RunPython.noop)]