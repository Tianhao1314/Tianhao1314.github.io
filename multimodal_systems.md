# What does a model know when it predicts the next state?

A reflection on the [synthetic teleoperation study](https://github.com/Tianhao1314/semg-impedance-prediction) and my interest in world models for embodied AI.

At the setting labeled 100 ms, SINDy starts from the known position and stiffness, then integrates for ten 10 ms steps using supplied muscle signals. The window models have the same target, but their final input row is 110 ms before it.

I computed velocities with centered differences, so the final velocity includes the next position sample. I also generated the muscle signals from stiffness up to 60 ms later. In the separate five-model study, filtered channels used a maximum over each complete trajectory. These offline comparisons cannot establish a real-time prediction lead. See the [timing table](https://github.com/Tianhao1314/semg-impedance-prediction#how-to-read-the-time-labels) and [SINDy implementation](https://github.com/Tianhao1314/semg-impedance-prediction/blob/main/sindy_correct.py).

![Position prediction error across methods and horizons](results.svg)

The plot uses a fixed six-user training split and two simulated test users. Read the change across horizons for each method separately. The input difference prevents a fair ranking of architectures.

## Prediction error and model complexity

In a [sensitivity experiment](https://github.com/Tianhao1314/semg-impedance-prediction#robustness-ablation-may-2026), I changed how the simulator generated muscle activity. SINDy’s position error at 100 ms was 7.0 mm to one decimal place with both generators, but the number of active terms rose from 44 to 83. The second fit was much harder to inspect.

## A question for doctoral research

A robot can choose an action in advance. Measurements of the resulting contact arrive later. I want to study how a compact 3D representation can preserve enough information to predict the consequences of different actions from the same scene. A useful test would vary what the representation retains and measure how errors in object motion accumulate over several steps.

[Read the full note](https://tianhao1314.github.io/notes.html#multimodal)
