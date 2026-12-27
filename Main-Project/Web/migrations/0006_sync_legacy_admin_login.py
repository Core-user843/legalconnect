from django.contrib.auth.hashers import make_password
from django.db import migrations


def sync_legacy_admin_login(apps, schema_editor):
    User = apps.get_model("auth", "User")
    Login = apps.get_model("Web", "Login")

    staff_user = User.objects.filter(username="durga").first()
    if not staff_user:
        staff_user = User.objects.filter(is_staff=True).order_by("id").first()
    if not staff_user:
        return

    legacy = Login.objects.order_by("id").first()
    if not legacy:
        return
    staff_user.password = make_password(legacy.password)
    staff_user.is_staff = True
    staff_user.is_active = True
    staff_user.save(update_fields=["password", "is_staff", "is_active"])


class Migration(migrations.Migration):
    dependencies = [("Web", "0005_restore_legacy_profile_data")]
    operations = [
        migrations.RunPython(sync_legacy_admin_login, migrations.RunPython.noop)
    ]