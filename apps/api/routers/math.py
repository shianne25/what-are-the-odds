from typing import List

from fastapi import APIRouter, HTTPException

from routers.scenarios import _get_scenarios
from schemas.pydantic_models import ParlayMathRequest, ParlayMathResponse
from utils.bet_math import (
    american_to_decimal,
    compound_true_probability,
    expected_value,
    house_hold,
)

router = APIRouter(
    prefix="/api",
    tags=["math"],
)


@router.post("/scenarios/{scenario_id}/math", response_model=ParlayMathResponse)
def compute_parlay_math(scenario_id: str, request: ParlayMathRequest) -> ParlayMathResponse:
    """Compute parlay math for a selected set of legs in a scenario."""
    scenarios_response = _get_scenarios()

    scenario = None
    for s in scenarios_response.scenarios:
        if s.id == scenario_id:
            scenario = s
            break

    if scenario is None:
        raise HTTPException(status_code=404, detail=f"Scenario '{scenario_id}' not found")

    legs_by_id = {leg.id: leg for leg in scenario.legs}
    selected_legs = []
    for leg_id in request.leg_ids:
        if leg_id in legs_by_id:
            selected_legs.append(legs_by_id[leg_id])

    if not selected_legs:
        raise HTTPException(status_code=400, detail="No valid legs selected")

    combined_decimal = 1.0
    for leg in selected_legs:
        combined_decimal *= american_to_decimal(leg.odds)

    implied = (1.0 / combined_decimal) if combined_decimal > 0 else 0.0
    true_p = compound_true_probability([leg.true_prob for leg in selected_legs])
    true_decimal = (1.0 / true_p) if true_p > 0 else 0.0
    hold = house_hold(implied, true_p)
    ev = expected_value(true_p, combined_decimal, request.wager)

    return ParlayMathResponse(
        scenario_id=scenario_id,
        selected_leg_ids=[leg.id for leg in selected_legs],
        leg_count=len(selected_legs),
        combined_decimal_odds=combined_decimal,
        true_probability=true_p,
        true_decimal_odds=true_decimal,
        house_hold=hold,
        expected_value=ev,
    )
