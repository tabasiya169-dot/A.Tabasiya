
from django.shortcuts import render,redirect
from django.http import HttpResponse
from .models import Patient

# Create your views here.

def getHomepage(request):
    return render(request,'home.html')


def getloginProcess(request):
    if request.method == "GET":
        uname=request.GET.get("text")
        upassword=request.GET.get("text1")        

        if uname=="tabas" and upassword=="tabas123":
            return redirect("loaddata")
        else:
            return render(request,'home.html')

    return render(request,'home.html')


def getdeleteprocess(request,id):
    if request.method == "GET":
        Patient.objects.get(id=id).delete()

    return redirect("loaddata")


def loaddata(request):
    records=Patient.objects.all().values()
    template={"tabasiyarecords":records}
    return render(request,'page.html',template)


def addrecord(request):
    return render(request,'addrecord.html')


def addrecordprocess(request):
    if request.method == "GET":
        pname=request.GET.get('text1')
        page=request.GET.get('text2')
        pgroup=request.GET.get('text3')
        pstatus=request.GET.get('text4')
        pdate=request.GET.get('text5')
        psymptoms=request.GET.get('text6')
        dname=request.GET.get('text7')
        dcontact=request.GET.get('text8')

        patient1=Patient(
            patient_name=pname,
            age=page,
            blood_group=pgroup,
            status=pstatus,
            appointment_date=pdate,
            symptoms=psymptoms,
            donor_name=dname,
            donor_contact=dcontact
        )

        patient1.save()

        return redirect("loaddata")

    return redirect("addrecord")


def editrecord(request,id):
    record=Patient.objects.get(id=id)
    template={"patient":record}
    return render(request,'editrecord.html',template)


def editrecordprocess(request,id):
    if request.method == "GET":
        pname=request.GET.get('text1')
        page=request.GET.get('text2')
        pgroup=request.GET.get('text3')
        pstatus=request.GET.get('text4')
        pdate=request.GET.get('text5')
        psymptoms=request.GET.get('text6')
        dname=request.GET.get('text7')
        dcontact=request.GET.get('text8')

        Patient.objects.filter(id=id).update(
            patient_name=pname,
            age=page,
            blood_group=pgroup,
            status=pstatus,
            appointment_date=pdate,
            symptoms=psymptoms,
            donor_name=dname,
            donor_contact=dcontact
        )

        return redirect("loaddata")

    return redirect("editrecord",id=id)

