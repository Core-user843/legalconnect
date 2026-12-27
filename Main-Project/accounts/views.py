from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.contrib import messages
from django.db import IntegrityError

from .models import UserProfile
from .form import RegisterForm
from Web.models import ClientProfile, LawyerProfile


def login_view(request):

    if request.method == 'POST':

        email = request.POST.get('email', '').strip()
        password = request.POST.get('password', '')

        user_obj = User.objects.filter(email__iexact=email).first()
        if not user_obj:
            messages.error(request, 'Invalid email or password.')
            return redirect('accounts:login')

        user = authenticate(
            request,
            username=user_obj.username,
            password=password
        )

        if user is None:
            messages.error(request, 'Invalid email or password.')
            return redirect('accounts:login')

        if user_obj.is_staff and not hasattr(user_obj, "profile"):
            login(request, user_obj)
            return redirect("admin_panel:home")

        profile, _ = UserProfile.objects.get_or_create(
            user=user_obj,
            defaults={"role": "client", "is_verified": True},
        )

        if profile.role == "lawyer":
            lawyer = LawyerProfile.objects.filter(user=user).first()
            if not lawyer or not lawyer.is_approved:
                if lawyer and lawyer.is_rejected:
                    messages.error(request, "Your lawyer application was rejected. Please update your details or contact the admin.")
                else:
                    messages.warning(request, "Your lawyer application is awaiting admin approval.")
                return redirect("accounts:login")

        login(request, user)

        if profile.role == 'client':
            ClientProfile.objects.get_or_create(user=user)
            return redirect('client:dashboard')

        if profile.role == 'lawyer':
            return redirect('lawyer:dashboard')

        logout(request)
        messages.error(request, 'Invalid user role.')
        return redirect('accounts:login')

    return render(
        request,
        'accounts/login.html'
    )


def register_view(request):

    if request.method == 'POST':

        form = RegisterForm(request.POST)

        if form.is_valid():

            full_name = form.cleaned_data['full_name']
            email = form.cleaned_data['email']
            password = form.cleaned_data['password']
            role = form.cleaned_data['role']
            bar_number = form.cleaned_data.get('bar_council_number')

            username = email

            try:
                user = User.objects.create_user(
                    username=username,
                    email=email,
                    password=password,
                    first_name=full_name,
                )
                UserProfile.objects.create(
                    user=user,
                    role=role,
                    bar_council_number=bar_number if role == 'lawyer' else None,
                    is_verified=role == 'client',
                    phone=form.cleaned_data.get("phone", ""),
                    city=form.cleaned_data.get("city", ""),
                )

                if role == "client":
                    ClientProfile.objects.create(
                        user=user,
                        phone=form.cleaned_data.get("phone", ""),
                        city=form.cleaned_data.get("city", ""),
                    )
                    login(request, user)
                    return redirect('client:dashboard')

                LawyerProfile.objects.create(
                    user=user,
                    specialization=form.cleaned_data["specialization"],
                    city=form.cleaned_data.get("city", ""),
                    phone=form.cleaned_data.get("phone", ""),
                    bar_council_number=bar_number,
                    experience_years=form.cleaned_data.get("experience_years") or 0,
                    bio=form.cleaned_data.get("bio", ""),
                )
                messages.success(
                    request,
                    "Application submitted. An admin must approve your lawyer profile before you can log in.",
                )
                return redirect("accounts:login")
            except IntegrityError:
                form.add_error("email", "An account with this email already exists.")

    else:
        form = RegisterForm()

    return render(
        request,
        'accounts/register.html',
        {
            'form': form
        }
    )


def logout_view(request):

    logout(request)

    return redirect('web:home')