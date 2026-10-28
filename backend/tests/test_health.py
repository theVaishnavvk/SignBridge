import pytest
from app.main import app, read_root, health_check, project_info, get_schema_info

def test_read_root():
    data = read_root()
    assert data["project"] == "SignBridge"
    assert data["status"] == "operational"

def test_health_check():
    data = health_check()
    assert data["status"] == "ok"
    assert "SignBridge" in data["service"]
    assert "Phase 2" in data["phase"]

def test_project_info():
    data = project_info()
    assert data["project"] == "SignBridge"
    assert data["group"] == 7
    assert "Akash VG" in data["team"]
    assert "Vaishnav Kesavan" in data["team"]
    assert "2" in data["phases"]

def test_get_schema_info():
    data = get_schema_info()
    assert data["total_tables"] == 12
    table_names = {t["table_name"] for t in data["tables"]}
    assert "users" in table_names
    assert "interviews" in table_names
    assert "transcripts" in table_names
    assert "predictions" in table_names
    assert "sign_classes" in table_names
