"""Discover the Weber-Fechner law using AutoRA's experimentalist/runner/theorist cycle.

Pinned to the synthetic experiments actually shipped in autora==4.2.0 /
autora-synthetic==2.2.0: the equation-based sin(x) example from AutoRA's
top-level README references a module (autora.experiment_runner.synthetic.
abstract.equation) that no longer exists in the current release, so this
uses the built-in Weber-Fechner law experiment instead.
"""

import pandas as pd

from autora.experiment_runner.synthetic.psychophysics.weber_fechner_law import (
    weber_fechner_law,
)
from autora.experimentalist.random import random_pool
from autora.theorist.bms import BMSRegressor

from autora.state import StandardState, on_state, estimator_on_state

experiment = weber_fechner_law()
variables = experiment.variables

conditions = random_pool(variables, num_samples=10, random_state=0)

experimentalist = on_state(random_pool, output=["conditions"])
experiment_runner = on_state(experiment.run, output=["experiment_data"])
theorist = estimator_on_state(BMSRegressor(epochs=100))

data_columns = [v.name for v in variables.independent_variables] + [
    variables.dependent_variables[0].name
]
s = StandardState(
    variables=variables,
    conditions=conditions,
    experiment_data=pd.DataFrame(columns=data_columns),
)

print("Pre-Defined State:")
print(f"Number of datapoints collected: {len(s.experiment_data)}")
print(f"Derived models: {s.models}")
print()

for i in range(5):
    s = experimentalist(s, num_samples=10, random_state=42)
    s = experiment_runner(s, random_state=42)
    s = theorist(s)
    print(f"\nCycle {i + 1} Results:")
    print(f"Number of datapoints collected: {len(s.experiment_data)}")
    print(f"Derived models: {s.models}")
    print()
