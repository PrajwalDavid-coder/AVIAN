from django.shortcuts import render
from rest_framework.decorations import api_view
from rest_framework.response import Response
from rest_framework import status

# Create your views here.

@api_view(['GET'])
def health_check(request):

    return Response(
        {
            "project": "AVIAN",
            "status": "Online",
            "message": "AVIAN backend is running successfully!!",
            "version": "1.0.0"
        },
        status = status.HTTP_200_OK
    )