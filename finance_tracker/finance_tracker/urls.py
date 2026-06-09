from django.contrib import admin
from django.urls import path, include
from django.http import FileResponse, Http404
from django.conf import settings

FRONTEND_DIR = settings.BASE_DIR.parent


def serve_frontend(request, filename):
    filepath = FRONTEND_DIR / filename
    if not filepath.exists() or not filepath.is_file():
        raise Http404()
    return FileResponse(open(filepath, 'rb'))


urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
    path('', lambda request: serve_frontend(request, 'index.html')),
    path('login.html', lambda request: serve_frontend(request, 'login.html')),
    path('style.css', lambda request: serve_frontend(request, 'style.css')),
    path('script.js', lambda request: serve_frontend(request, 'script.js')),
    path('auth.js', lambda request: serve_frontend(request, 'auth.js')),
    path('firebase-config.js', lambda request: serve_frontend(request, 'firebase-config.js')),
]
