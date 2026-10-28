import pytest
from app.main import app, read_root, health_check, project_info

def test_read_root():
    data = read_root()
    assert data["project"] == "SignBridge"
    assert data["status"] == "operational"

def test_health_check():
    data = health_check()
    assert data["status"] == "ok"
    assert "SignBridge" in data["service"]
    assert "Phase 1" in data["phase"]

def test_project_info():
    data = project_info()
    assert data["project"] == "SignBridge"
    assert data["group"] == 7
    assert "Akash VG" in data["team"]
    assert "Vaishnav Kesavan" in data["team"]
    assert "1" in data["phases"]
