import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from supabase import create_client, Client

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

URL = "https://umtiwqcykzkwguqxtccl.supabase.co"
KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVtdGl3cWN5a3prd2d1cXh0Y2NsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2OTI3OTA5MiwiZXhwIjoyMDg0ODU1MDkyfQ.Anvvpjl1TVSenJX26cxsUa54UoYIVUMXciPkjY3V4G4"  
supabase: Client = create_client(URL, KEY)

@app.post("/register")
async def register_patient(patient_name: str, ramq: str, age: int, reason: str):
    data = {
        "patient_name": patient_name, 
        "ramq_number": ramq,
        "age": age,
        "reason_for_visit": reason,
        "priority": "Routine",
        "temperature": "N/A",
        "blood_pressure": "N/A",
        "heart_rate": "N/A",
        "medical_report": ""
    }
    try:
        response = supabase.table("encounters").insert(data).execute()
        return {"status": "success", "data": response.data}
    except Exception as e:
        print(f"Registration Error: {e}")
        raise HTTPException(status_code=400, detail=str(e))

@app.put("/triage/{patient_id}")
async def update_triage(patient_id: str, temp: str, bp: str, hr: str, reason: str):
    data = {
        "temperature": temp,
        "blood_pressure": bp,
        "heart_rate": hr,
        "reason_for_visit": reason
    }
    try:
        response = supabase.table("encounters").update(data).eq("id", patient_id).execute()
        if not response.data:
            raise HTTPException(status_code=404, detail="Patient ID not found")
        return {"status": "success", "message": "Vitals updated"}
    except Exception as e:
        print(f"Triage Error: {e}")
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/patients")
async def get_patients():
    try:
        response = supabase.table("encounters").select("*").order("created_at", desc=True).execute()
        return response.data
    except Exception as e:
        print(f"Fetch Error: {e}")
        return []

@app.delete("/discharge/{patient_id}")
async def discharge_patient(patient_id: str):
    try:
        supabase.table("encounters").delete().eq("id", patient_id).execute()
        return {"message": "Patient removed"}
    except Exception as e:
        print(f"Discharge Error: {e}")
        raise HTTPException(status_code=400, detail=str(e))
