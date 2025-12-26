@echo off
echo Creating folders...

mkdir src\app\components
mkdir src\app\components\appointment
mkdir src\app\components\patient
mkdir src\app\components\admin

echo Creating files...

type nul > src\app\components\appointment\appointment.component.ts
type nul > src\app\components\appointment\appointment.component.html
type nul > src\app\components\appointment\appointment.service.ts

type nul > src\app\components\patient\patient.component.ts
type nul > src\app\components\patient\patient.component.html
type nul > src\app\components\patient\patient.service.ts

type nul > src\app\components\admin\admin.component.ts
type nul > src\app\components\admin\admin.component.html
type nul > src\app\components\admin\admin.service.ts

type nul > src\app\app.routes.ts

echo Done!
pause
