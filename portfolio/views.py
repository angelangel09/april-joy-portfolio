from django.contrib import messages
from django.http import JsonResponse
from django.shortcuts import redirect, render
from django.urls import reverse

from .forms import ContactForm


def get_portfolio_context():
    """Structured portfolio metadata for April Joy R. Coming."""
    return {
        "owner": {
            "name": "April Joy R. Coming",
            "short_name": "April Joy",
            "headline": "UI/UX DESIGN ENTHUSIAST",
            "interests_line": "Baking · Photography · Journaling",
            "address": "Punta Baja, Rizal, Palawan",
            "program": "Bachelor of Science in Computer Science",
            "school": "Palawan State University - Rizal Campus",
            "focus": "UI Design",
            "phone": "09517370384",
            "email": "comingapriljoy97@gmail.com",
            "intro": (
                "Hi, I’m April Joy R. Coming. I am a student at Palawan State University - "
                "Rizal Campus, and I am passionate about Baking, Photography, and Journaling. "
                "I enjoy exploring new things, especially in the field of UI Design. "
                "My goal is to become a skilled UI/UX designer."
            ),
            "about_student": (
                "I am a student who is focused on learning, improving, and reaching my goals. "
                "School helps me gain knowledge, develop my skills, and prepare for my future."
            ),
            "project_title": "April Joy — Personal Portfolio Experience",
            "project_description": (
                "Build a responsive portfolio website for April Joy R. Coming. This website "
                "will showcase my skills, projects, and interests in Baking, Photography, "
                "and Journaling, with a modern and user-friendly design."
            ),
        },
        "design_tools": [
            {
                "id": "figma",
                "name": "Figma",
                "role": "Interface & Prototyping",
                "tag": "Primary UI Tool",
            },
            {
                "id": "photoshop",
                "name": "Adobe Photoshop",
                "role": "Photo Editing & Visuals",
                "tag": "Raster Craft",
            },
            {
                "id": "illustrator",
                "name": "Adobe Illustrator",
                "role": "Vector Art & Iconography",
                "tag": "Vector Design",
            },
            {
                "id": "canva",
                "name": "Canva",
                "role": "Editorial & Social Layouts",
                "tag": "Visual Content",
            },
        ],
        "dev_tools": [
            {
                "id": "vscode",
                "name": "Visual Studio Code",
                "role": "Code Editor & Workflow",
                "tag": "Workspace",
            },
            {
                "id": "html5",
                "name": "HTML5",
                "role": "Semantic Web Structure",
                "tag": "Markup",
            },
            {
                "id": "css3",
                "name": "CSS3",
                "role": "Liquid Glass & Responsive Layout",
                "tag": "Styling",
            },
            {
                "id": "javascript",
                "name": "JavaScript",
                "role": "Fluid Motion & Interactivity",
                "tag": "Logic",
            },
        ],
    }


def home(request):
    """Render the main portfolio page and process contact form submissions."""
    is_ajax = request.headers.get("X-Requested-With") == "XMLHttpRequest"

    if request.method == "POST":
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            success_msg = (
                "Thank you for reaching out! Your message has been sent to April Joy."
            )
            if is_ajax:
                return JsonResponse({"success": True, "message": success_msg})
            messages.success(request, success_msg)
            return redirect(f"{reverse('home')}#contact")
        else:
            error_msg = "Please review the highlighted fields and try again."
            if is_ajax:
                return JsonResponse(
                    {
                        "success": False,
                        "message": error_msg,
                        "errors": form.errors,
                    },
                    status=400,
                )
            messages.error(request, error_msg)
    else:
        form = ContactForm()

    context = get_portfolio_context()
    context["form"] = form
    return render(request, "portfolio/index.html", context)
