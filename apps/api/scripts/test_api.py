"""FastAPI in-process tests for the What Are The Odds API."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from fastapi.testclient import TestClient  # noqa: E402

from main import app  # noqa: E402

client = TestClient(app)


def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_list_scenarios():
    response = client.get("/api/scenarios")
    assert response.status_code == 200
    data = response.json()
    assert len(data["scenarios"]) == 3


def test_get_single_scenario():
    response = client.get("/api/scenarios/lakers-warriors")
    assert response.status_code == 200
    assert response.json()["id"] == "lakers-warriors"
    assert len(response.json()["legs"]) == 4


def test_scenario_not_found():
    response = client.get("/api/scenarios/does-not-exist")
    assert response.status_code == 404


def test_compute_parlay_math_success():
    response = client.post(
        "/api/scenarios/lakers-warriors/math",
        json={"leg_ids": ["lal-lal-james-pts", "gsw-curry-3pt"], "wager": 25.0},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["scenario_id"] == "lakers-warriors"
    assert data["leg_count"] == 2
    assert len(data["selected_leg_ids"]) == 2
    assert data["expected_value"] < 0  # sportsbook edge


def test_compute_parlay_math_scenario_not_found():
    response = client.post(
        "/api/scenarios/does-not-exist/math",
        json={"leg_ids": ["lal-lal-james-pts"]},
    )
    assert response.status_code == 404


def test_compute_parlay_math_no_valid_legs():
    response = client.post(
        "/api/scenarios/lakers-warriors/math",
        json={"leg_ids": ["not-a-real-leg"], "wager": 25.0},
    )
    assert response.status_code == 400


if __name__ == "__main__":
    test_health_check()
    test_list_scenarios()
    test_get_single_scenario()
    test_scenario_not_found()
    test_compute_parlay_math_success()
    test_compute_parlay_math_scenario_not_found()
    test_compute_parlay_math_no_valid_legs()
    print("ALL TESTS PASSED")
