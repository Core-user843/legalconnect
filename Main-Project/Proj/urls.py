from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static


urlpatterns = [

    # Public website
    path('', include('Web.urls')),

    # Admin panel
    path('admin37/', include('Admin_panel.urls')),

    # Authentication
    path('accounts/', include('accounts.urls')),

    # Client dashboard
    path('client/', include('client.urls')),

    # Lawyer dashboard
    path('lawyer/', include('lawyer.urls')),

    # Django admin
    path('admin/', admin.site.urls),
]


if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )