from django import forms
from django.contrib.auth.models import User


class RegisterForm(forms.Form):

    full_name = forms.CharField(
        max_length=150,
        widget=forms.TextInput(attrs={"placeholder": "Your full name"}),
    )

    email = forms.EmailField(
        widget=forms.EmailInput(attrs={"placeholder": "you@example.com"})
    )

    password = forms.CharField(
        min_length=8,
        widget=forms.PasswordInput(attrs={"placeholder": "At least 8 characters"}),
    )

    password_confirm = forms.CharField(
        widget=forms.PasswordInput(attrs={"placeholder": "Repeat your password"})
    )

    role = forms.ChoiceField(
        choices=[
            ('client', 'Client'),
            ('lawyer', 'Lawyer'),
        ]
    )

    bar_council_number = forms.CharField(
        max_length=100,
        required=False
    )
    phone = forms.CharField(max_length=30, required=False)
    city = forms.CharField(max_length=120, required=False)
    specialization = forms.CharField(max_length=120, required=False)
    experience_years = forms.IntegerField(min_value=0, required=False, initial=0)
    bio = forms.CharField(widget=forms.Textarea, required=False)

    def clean_email(self):
        email = self.cleaned_data['email']

        if User.objects.filter(email=email).exists():
            raise forms.ValidationError(
                "An account with this email already exists."
            )

        return email

    def clean(self):
        cleaned = super().clean()
        if cleaned.get("password") != cleaned.get("password_confirm"):
            self.add_error("password_confirm", "Passwords do not match.")
        if cleaned.get("role") == "lawyer":
            if not cleaned.get("bar_council_number"):
                self.add_error(
                    "bar_council_number",
                    "Bar council registration number is required for lawyers.",
                )
            if not cleaned.get("specialization"):
                self.add_error("specialization", "Add at least one specialization.")
        return cleaned