# What does a model know when it predicts the next state?

A reflection on the [synthetic teleoperation study](https://github.com/Tianhao1314/semg-impedance-prediction) and my interest in world models for embodied AI.

Suppose I pause a simulated peg insertion and ask where the peg will be in 100 ms. A window of motion and muscle observations gives a model a history. A state equation supplied with a sequence of muscle inputs throughout that interval gets additional information. These are distinct prediction problems.

I implemented both. The sequence predictors use a past window. The [SINDy implementation](https://github.com/Tianhao1314/semg-impedance-prediction/blob/main/sindy_correct.py) integrates six state variables from a known initial position and stiffness using the simulated muscle sequence. The signal generator encodes stiffness with a 60 ms lead, so access to that sequence matters.

![Position prediction error across methods and horizons](results.svg)

The plot uses a fixed six-user training split and two simulated test users. Read the change across horizons for each method separately. The input difference prevents a fair ranking of architectures.

## Prediction error and model complexity

In a [sensitivity experiment](https://github.com/Tianhao1314/semg-impedance-prediction#robustness-ablation-may-2026), I changed how the simulator generated muscle activity. SINDy’s position error at 100 ms was 7.0 mm to one decimal place with both generators, but the number of active terms rose from 44 to 83. The second fit was much harder to inspect.

## A question for doctoral research

A robot can choose an action in advance. Measurements of the resulting contact arrive later. I want to study how a compact 3D representation can preserve enough information to predict the consequences of different actions from the same scene. A useful test would vary what the representation retains and measure how errors in object motion accumulate over several steps.

[Read the full note](https://tianhao1314.github.io/notes.html#multimodal)
