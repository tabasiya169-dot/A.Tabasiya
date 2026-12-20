from django.urls import path
from .import views

urlpatterns = [
    path('',views.getHomepage,name='gethome'),

    path('loginprocess/',views.getloginProcess,name='getloginprocess'),

    path('deleteprocess/<int:id>/',views.getdeleteprocess,name='getdeleteprocess'),

    path('loaddata/',views.loaddata,name='loaddata'),

    path('addrecord/',views.addrecord,name='addrecord'),

    path('addrecord/addrecordprocess/',views.addrecordprocess,name='addrecordprocess'),

    path('editrecord/<int:id>/',views.editrecord,name='editrecord'),
    
    path('editrecord/editrecordprocess/<int:id>/',views.editrecordprocess,name='editrecordprocess'),
]