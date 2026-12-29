"""Export histograms and 3D illustration samples for the public synthetic example."""
import json
import sys
from pathlib import Path
import numpy as np
from pcc_corpus_probe.pcio import read_ply


def export(report_path, surfaces_dir, scanlines_dir):
    report = json.loads(Path(report_path).read_text(encoding="utf-8"))
    data = {"hist": [], "distance": report["shift"]["wasserstein"], "xyz": []}
    for key, folder, kind in (("a", surfaces_dir, "sphere"), ("b", scanlines_dir, "lidar")):
        group = report[key]
        if (group["n_points"], group["n_clouds"], group["depth"]) != (800000, 4, 7):
            raise ValueError("Use the four-cloud, depth-7 synthetic example in the README.")
        hist = group["child_hist"]
        assert [sum(level) for level in hist] == group["occupied"][:-1]
        data["hist"].append(hist)
        points = read_ply(Path(folder) / f"{kind}_000.ply")
        idx = np.random.default_rng(42).choice(len(points), 2400, replace=False)
        data["xyz"].append(np.rint(points[idx] * 100).astype(int).ravel().tolist())
    print("const sample = " + json.dumps(data, allow_nan=False, separators=(",", ":")) + ";")


if __name__ == "__main__":
    export(*sys.argv[1:])
