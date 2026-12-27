from django.db import migrations


def restore_legacy_profile_data(apps, schema_editor):
    User = apps.get_model("auth", "User")
    LawyerProfile = apps.get_model("Web", "LawyerProfile")
    LawyerService = apps.get_model("Web", "LawyerService")

    user = User.objects.filter(username="durga").first()
    if not user:
        return
    if not user.first_name:
        user.first_name = "Mane Durga"
        user.save(update_fields=["first_name"])

    lawyer = LawyerProfile.objects.filter(user_id=user.id).first()
    if not lawyer:
        return
    lawyer.specialization = "Corporate & Business Law"
    lawyer.city = "Mumbai, Maharashtra"
    lawyer.experience_years = 14
    lawyer.bio = (
        "Former corporate litigator with extensive experience helping founders "
        "and businesses make confident legal decisions."
    )
    lawyer.education = "Corporate Law"
    lawyer.languages = "English, Hindi, Marathi"
    lawyer.practice_courts = (
        "Bombay High Court · National Company Law Tribunal, Mumbai"
    )
    lawyer.consultation_types = "Video, Audio, Chat, In person"
    lawyer.fee_from = "2500"
    lawyer.rating = "4.9"
    lawyer.is_approved = True
    lawyer.save()

    services = [
        (
            "Company incorporation review",
            "Document review and guidance for private limited company setup.",
            "2500",
        ),
        (
            "Contract drafting",
            "Commercial agreements, NDAs, vendor and employment contracts.",
            "3500",
        ),
        (
            "Compliance consultation",
            "One-hour session on ROC, GST, and labour law compliance.",
            "2000",
        ),
        (
            "Dispute strategy session",
            "Initial assessment of a commercial dispute and litigation options.",
            "4000",
        ),
    ]
    for name, description, fee in services:
        LawyerService.objects.get_or_create(
            lawyer_id=lawyer.id,
            name=name,
            defaults={"description": description, "fee": fee, "duration_minutes": 60},
        )


class Migration(migrations.Migration):
    dependencies = [("Web", "0004_seed_original_lawyers")]
    operations = [migrations.RunPython(restore_legacy_profile_data, migrations.RunPython.noop)]